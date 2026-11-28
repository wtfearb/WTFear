/**
 * @file Telemetry Ingestion API Route
 * @description Hardened endpoint ingesting visitor session telemetry, geolocational/ASN metadata, and activity events.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { upsertVisitorSession, recordActivityEvent } from '@/lib/db';
import {
  ALL_ACTIVITY_EVENT_TYPES,
  classifyVisitorTraffic,
  parseDeviceSummary,
  type ActivityEventType,
} from '@/lib/telemetry/ua-parser';
import {
  checkRateLimit,
  getClientIp,
  parseJsonBodyWithLimit,
  rateLimitExceededResponse,
} from '@/lib/security/rate-limit';

const IPINFO_CACHE_MAX = 1000;
const IPINFO_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const ipOrgCache = new Map<string, { org: string | null; expiresAt: number }>();

function isPrivateOrLocalIp(ip: string): boolean {
  return (
    !ip ||
    ip === 'unknown' ||
    ip === '127.0.0.1' ||
    ip === '::1' ||
    ip.startsWith('10.') ||
    ip.startsWith('192.168.') ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ||
    ip.startsWith('fc') ||
    ip.startsWith('fd')
  );
}

async function resolveNetworkOrg(
  clientIp: string,
  vercelAsn: string | undefined
): Promise<string | null> {
  const token = process.env.IPINFO_TOKEN?.trim();
  const fallbackAsn = vercelAsn ? `ASN ${vercelAsn}` : null;

  if (!token || isPrivateOrLocalIp(clientIp)) {
    return fallbackAsn;
  }

  const now = Date.now();
  const cached = ipOrgCache.get(clientIp);
  if (cached && cached.expiresAt > now) {
    return cached.org || fallbackAsn;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(
      `https://ipinfo.io/${encodeURIComponent(clientIp)}?token=${encodeURIComponent(token)}`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      }
    );
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as { org?: unknown };
      const org =
        typeof data.org === 'string' && data.org.trim()
          ? data.org.trim().slice(0, 96)
          : null;
      if (ipOrgCache.size >= IPINFO_CACHE_MAX) {
        const oldestKey = ipOrgCache.keys().next().value;
        if (oldestKey) ipOrgCache.delete(oldestKey);
      }
      ipOrgCache.set(clientIp, { org, expiresAt: now + IPINFO_CACHE_TTL_MS });
      return org || fallbackAsn;
    }
  } catch {
    // Fail open to Vercel ASN header on timeout or upstream error
  }

  return fallbackAsn;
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

    const rawAttribution =
      body.attribution && typeof body.attribution === 'object' && !Array.isArray(body.attribution)
        ? (body.attribution as Record<string, unknown>)
        : null;
    const normalizedAttribution = rawAttribution
      ? {
          ...(typeof rawAttribution.lead === 'string' && rawAttribution.lead.trim()
            ? { lead: rawAttribution.lead.trim().slice(0, 56) }
            : {}),
          ...(typeof rawAttribution.ref === 'string' && rawAttribution.ref.trim()
            ? { ref: rawAttribution.ref.trim().slice(0, 64) }
            : {}),
          ...(typeof rawAttribution.utmSource === 'string' && rawAttribution.utmSource.trim()
            ? { utmSource: rawAttribution.utmSource.trim().slice(0, 64) }
            : {}),
          ...(typeof rawAttribution.utmMedium === 'string' && rawAttribution.utmMedium.trim()
            ? { utmMedium: rawAttribution.utmMedium.trim().slice(0, 64) }
            : {}),
          ...(typeof rawAttribution.utmCampaign === 'string' && rawAttribution.utmCampaign.trim()
            ? { utmCampaign: rawAttribution.utmCampaign.trim().slice(0, 64) }
            : {}),
        }
      : null;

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

    // 4. Extract Edge Geo/ASN Headers, Network Org & Bot Classification
    const rawCountry =
      safeDecodeHeader(req.headers.get('x-vercel-ip-country')) ||
      safeDecodeHeader(req.headers.get('cf-ipcountry'));
    const rawCity = safeDecodeHeader(req.headers.get('x-vercel-ip-city'));
    const rawRegion = safeDecodeHeader(req.headers.get('x-vercel-ip-country-region'));
    const formattedCity = rawCity
      ? `${rawCity}${rawRegion && rawRegion !== rawCity ? `, ${rawRegion}` : ''}`.slice(0, 64)
      : rawRegion?.slice(0, 64);

    const vercelAsn = safeDecodeHeader(req.headers.get('x-vercel-ip-as-number'));
    const acceptLanguage = req.headers.get('accept-language');
    const userAgent = req.headers.get('user-agent') || undefined;
    const deviceSummary = parseDeviceSummary(userAgent, deviceTypeInput);
    const networkOrg = await resolveNetworkOrg(clientIp, vercelAsn);
    const trafficClass = classifyVisitorTraffic({
      userAgent,
      asn: vercelAsn,
      networkOrg,
      acceptLanguage,
    });

    const ipSalt =
      process.env.IP_HASH_SALT ||
      process.env.ADMIN_SESSION_SECRET ||
      'local-dev-salt';
    const ipHash = await sha256Hash(`${ipSalt}:${clientIp}`);

    const isPageView = validatedEventType === 'page_view';

    const effectiveUtmSource =
      utmSource ||
      (normalizedAttribution?.lead
        ? `lead:${normalizedAttribution.lead}`.slice(0, 64)
        : normalizedAttribution?.utmSource) ||
      (normalizedAttribution?.ref ? `ref:${normalizedAttribution.ref}`.slice(0, 64) : null);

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
        utmSource: effectiveUtmSource,
        entryPath,
        lastPath: currentPath,
        pageViewsCount: isPageView ? 1 : 0,
        startedAt: new Date(),
        lastSeenAt: new Date(),
      },
      isPageView
    );

    // 6. Record Validated Activity Event (with intelligence metadata on page_view or enriched payloads)
    let recordedEvent = null;
    if (validatedEventType) {
      const intelligenceMeta: Record<string, unknown> = {
        ...(rawRegion ? { region: rawRegion } : {}),
        ...(vercelAsn ? { asn: vercelAsn } : {}),
        ...(networkOrg ? { networkOrg } : {}),
        ...(trafficClass.isBot ? { isBot: true } : {}),
        ...(trafficClass.isDatacenter ? { isDatacenter: true } : {}),
        ...(normalizedAttribution && Object.keys(normalizedAttribution).length > 0
          ? { attribution: normalizedAttribution }
          : {}),
      };

      const mergedPayload =
        Object.keys(intelligenceMeta).length > 0 || validatedPayload
          ? { ...(validatedPayload || {}), ...intelligenceMeta }
          : null;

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
