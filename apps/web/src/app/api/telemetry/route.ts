/**
 * @file Telemetry Ingestion API Route
 * @description Ingests visitor session telemetry, geolocational metadata from Vercel headers, and full visitor journey activity events.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { upsertVisitorSession, recordActivityEvent } from '@/lib/db';
import {
  ALL_ACTIVITY_EVENT_TYPES,
  parseDeviceSummary,
  type ActivityEventType,
} from '@/lib/telemetry/ua-parser';

export interface TelemetryRequestBody {
  sessionId?: string;
  sessionToken?: string;
  entryPath?: string;
  currentPath: string;
  referrer?: string;
  utmSource?: string;
  deviceType?: string;
  event?: {
    eventType: ActivityEventType;
    targetLabel?: string;
    payloadJson?: Record<string, unknown>;
  };
}

async function sha256Hash(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

function safeDecodeHeader(val: string | null): string | undefined {
  if (!val) return undefined;
  try {
    return decodeURIComponent(val).trim() || undefined;
  } catch {
    return val.trim() || undefined;
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = (await req.json()) as TelemetryRequestBody;
    const rawToken = body.sessionToken || body.sessionId;
    const currentPath = body.currentPath;

    if (!rawToken || !currentPath) {
      return NextResponse.json(
        { error: 'BAD_REQUEST', message: 'sessionToken and currentPath are required.' },
        { status: 400 }
      );
    }

    // Never record admin routes in public visitor telemetry
    if (currentPath.startsWith('/admin')) {
      return NextResponse.json({ success: true, ignored: true }, { status: 200 });
    }

    const sessionToken = rawToken.slice(0, 64);

    // Extract Vercel / Cloudflare edge metadata headers
    const rawCountry =
      safeDecodeHeader(req.headers.get('x-vercel-ip-country')) ||
      safeDecodeHeader(req.headers.get('cf-ipcountry'));
    const rawCity = safeDecodeHeader(req.headers.get('x-vercel-ip-city'));
    const rawRegion = safeDecodeHeader(req.headers.get('x-vercel-ip-country-region'));
    const formattedCity = rawCity
      ? `${rawCity}${rawRegion && rawRegion !== rawCity ? `, ${rawRegion}` : ''}`.slice(0, 64)
      : rawRegion?.slice(0, 64);

    const rawIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('cf-connecting-ip') ||
      '127.0.0.1';
    const userAgent = req.headers.get('user-agent') || undefined;
    const deviceSummary = parseDeviceSummary(userAgent, body.deviceType);

    // Cryptographically hash IP for GDPR/privacy compliance
    const ipHash = await sha256Hash(rawIp);

    const eventType = body.event?.eventType;
    const isValidEvent =
      Boolean(eventType) &&
      (ALL_ACTIVITY_EVENT_TYPES as readonly string[]).includes(String(eventType));
    const isPageView = eventType === 'page_view';

    // 1. Upsert Visitor Session (only increment pageViewsCount for true page_view events)
    const session = await upsertVisitorSession(
      {
        id: sessionToken,
        sessionToken,
        ipHash,
        country: rawCountry?.slice(0, 64),
        city: formattedCity,
        deviceType: deviceSummary,
        userAgent,
        referrer: body.referrer || null,
        utmSource: body.utmSource?.slice(0, 64) || null,
        entryPath: body.entryPath || currentPath,
        lastPath: currentPath,
        pageViewsCount: isPageView ? 1 : 0,
        startedAt: new Date(),
        lastSeenAt: new Date(),
      },
      isPageView
    );

    // 2. Record Activity Event
    let recordedEvent = null;
    if (isValidEvent && eventType) {
      const payload = {
        ...(body.event?.payloadJson || {}),
        ...(rawRegion ? { region: rawRegion } : {}),
      };

      recordedEvent = await recordActivityEvent({
        id: crypto.randomUUID(),
        sessionId: session.id,
        eventType,
        path: currentPath,
        targetLabel: body.event?.targetLabel || null,
        payloadJson: Object.keys(payload).length > 0 ? payload : null,
        createdAt: new Date(),
      });
    }

    return NextResponse.json(
      {
        success: true,
        sessionId: session.id,
        eventId: recordedEvent?.id,
      },
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error: unknown) {
    console.error('[API /telemetry] Ingestion error:', error);
    return NextResponse.json(
      {
        error: 'INGRESS_ERROR',
        message: error instanceof Error ? error.message : 'Internal telemetry ingestion failure.',
      },
      { status: 500 }
    );
  }
}
