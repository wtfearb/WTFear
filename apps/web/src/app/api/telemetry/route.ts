/**
 * @file Telemetry Ingestion API Route
 * @description Hardened endpoint ingesting visitor session telemetry, geolocational metadata, and activity events.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { upsertVisitorSession, recordActivityEvent } from '@/lib/db';
import {
  ALL_ACTIVITY_EVENT_TYPES,
  parseDeviceSummary,
  type ActivityEventType,
} from '@/lib/telemetry/ua-parser';
import {
  checkRateLimit,
  getClientIp,
  parseJsonBodyWithLimit,
  rateLimitExceededResponse,
} from '@/lib/security/rate-limit';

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
    // 1. Per-IP Rate Limiting: max 120 events per minute
    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(`telemetry:${clientIp}`, 120, 60 * 1000);
    if (!rateCheck.allowed) {
      return rateLimitExceededResponse(rateCheck.retryAfterSec);
    }

    // 2. Bounded JSON Payload Size Check (16KB)
    const parsedBody = await parseJsonBodyWithLimit(req, 16 * 1024);
    if (!parsedBody.ok) return parsedBody.response;

    const body = parsedBody.data;
    const rawToken =
      typeof body.sessionToken === 'string'
        ? body.sessionToken
        : typeof body.sessionId === 'string'
        ? body.sessionId
        : '';
    const currentPath = typeof body.currentPath === 'string' ? body.currentPath.trim() : '';

    if (!rawToken || !currentPath) {
      return NextResponse.json(
        { error: 'sessionToken and currentPath are required.' },
        { status: 400 }
      );
    }

    if (currentPath.length > 300) {
      return NextResponse.json(
        { error: 'currentPath exceeds maximum length of 300 characters.' },
        { status: 400 }
      );
    }

    // Never record admin routes in public visitor telemetry
    if (currentPath.startsWith('/admin')) {
      return NextResponse.json({ success: true, ignored: true }, { status: 200 });
    }

    const sessionToken = rawToken.trim().slice(0, 64);
    const entryPath =
      typeof body.entryPath === 'string' && body.entryPath.trim()
        ? body.entryPath.trim().slice(0, 300)
        : currentPath;
    const referrer =
      typeof body.referrer === 'string' && body.referrer.trim()
        ? body.referrer.trim().slice(0, 500)
        : null;
    const utmSource =
      typeof body.utmSource === 'string' && body.utmSource.trim()
        ? body.utmSource.trim().slice(0, 64)
        : null;
    const deviceTypeInput =
      typeof body.deviceType === 'string' ? body.deviceType.trim().slice(0, 32) : undefined;

    // 3. Explicit EventType Allowlist & PayloadJson 2048-Byte Cap
    const rawEvent =
      body.event && typeof body.event === 'object' && !Array.isArray(body.event)
        ? (body.event as Record<string, unknown>)
        : null;

    let validatedEventType: ActivityEventType | undefined;
    let validatedTargetLabel: string | null = null;
    let validatedPayload: Record<string, unknown> | null = null;

    if (rawEvent) {
      const candidateType = rawEvent.eventType;
      if (
        typeof candidateType !== 'string' ||
        !(ALL_ACTIVITY_EVENT_TYPES as readonly string[]).includes(candidateType)
      ) {
        return NextResponse.json({ error: 'Invalid eventType.' }, { status: 400 });
      }
      validatedEventType = candidateType as ActivityEventType;

      if (typeof rawEvent.targetLabel === 'string') {
        validatedTargetLabel = rawEvent.targetLabel.trim().slice(0, 200) || null;
      }

      if (rawEvent.payloadJson !== undefined && rawEvent.payloadJson !== null) {
        if (typeof rawEvent.payloadJson !== 'object' || Array.isArray(rawEvent.payloadJson)) {
          return NextResponse.json({ error: 'Invalid event payloadJson.' }, { status: 400 });
        }
        const serializedPayload = JSON.stringify(rawEvent.payloadJson);
        const payloadBytes = new TextEncoder().encode(serializedPayload).byteLength;
        if (payloadBytes > 2048) {
          return NextResponse.json(
            { error: 'Event payload exceeds maximum size of 2048 bytes.' },
            { status: 400 }
          );
        }
        validatedPayload = rawEvent.payloadJson as Record<string, unknown>;
      }
    }

    // 4. Extract Edge Geo/Device Headers & Salted IP Hash
    const rawCountry =
      safeDecodeHeader(req.headers.get('x-vercel-ip-country')) ||
      safeDecodeHeader(req.headers.get('cf-ipcountry'));
    const rawCity = safeDecodeHeader(req.headers.get('x-vercel-ip-city'));
    const rawRegion = safeDecodeHeader(req.headers.get('x-vercel-ip-country-region'));
    const formattedCity = rawCity
      ? `${rawCity}${rawRegion && rawRegion !== rawCity ? `, ${rawRegion}` : ''}`.slice(0, 64)
      : rawRegion?.slice(0, 64);

    const userAgent = req.headers.get('user-agent') || undefined;
    const deviceSummary = parseDeviceSummary(userAgent, deviceTypeInput);

    const ipSalt =
      process.env.IP_HASH_SALT ||
      process.env.ADMIN_SESSION_SECRET ||
      'local-dev-salt';
    const ipHash = await sha256Hash(`${ipSalt}:${clientIp}`);

    const isPageView = validatedEventType === 'page_view';

    // 5. Upsert Visitor Session
    const session = await upsertVisitorSession(
      {
        id: sessionToken,
        sessionToken,
        ipHash,
        country: rawCountry?.slice(0, 64),
        city: formattedCity,
        deviceType: deviceSummary,
        userAgent,
        referrer,
        utmSource,
        entryPath,
        lastPath: currentPath,
        pageViewsCount: isPageView ? 1 : 0,
        startedAt: new Date(),
        lastSeenAt: new Date(),
      },
      isPageView
    );

    // 6. Record Validated Activity Event
    let recordedEvent = null;
    if (validatedEventType) {
      const mergedPayload =
        rawRegion && validatedPayload
          ? { ...validatedPayload, region: rawRegion }
          : rawRegion
          ? { region: rawRegion }
          : validatedPayload;

      // Ensure final merged payload also respects 2048-byte limit
      const finalPayload =
        mergedPayload && new TextEncoder().encode(JSON.stringify(mergedPayload)).byteLength <= 2048
          ? mergedPayload
          : validatedPayload;

      recordedEvent = await recordActivityEvent({
        id: crypto.randomUUID(),
        sessionId: session.id,
        eventType: validatedEventType,
        path: currentPath,
        targetLabel: validatedTargetLabel,
        payloadJson: finalPayload,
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
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
