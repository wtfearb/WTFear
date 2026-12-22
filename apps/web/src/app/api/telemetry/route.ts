/**
 * @file Telemetry Ingestion API Route
 * @description Hardened endpoint ingesting visitor session telemetry, geolocational/ASN metadata, and activity events.
 */

import { NextResponse, after } from 'next/server';
import type { NextRequest } from 'next/server';
import { purgeOldVisitRecords, recordActivityEvent, upsertVisitorSession } from '@/lib/db';
import { dailyKeyedHash } from '@/lib/security/keyed-hash';
import { isSameSiteRequest } from '@/lib/security/same-origin';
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

interface IpInfoResult {
  readonly org: string | null;
  readonly city: string | null;
  readonly region: string | null;
  readonly country: string | null;
}

const IPINFO_CACHE_MAX = 1000;
const IPINFO_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const ipInfoCache = new Map<string, { data: IpInfoResult; expiresAt: number }>();

function isPrivateOrLocalIp(ip: string): boolean {
  const cleaned = ip.replace(/^::ffff:/i, '');
  return (
    !cleaned ||
    cleaned === 'unknown' ||
    cleaned === '127.0.0.1' ||
    cleaned === '::1' ||
    cleaned.startsWith('10.') ||
    cleaned.startsWith('192.168.') ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(cleaned) ||
    cleaned.startsWith('fc') ||
    cleaned.startsWith('fd')
  );
}

async function resolveIpInfo(
  clientIp: string,
  vercelAsn: string | undefined,
  vercelGeo: { country?: string; region?: string; city?: string }
): Promise<IpInfoResult> {
  const token = process.env.IPINFO_TOKEN?.trim();
  const fallbackOrg = vercelAsn ? `ASN ${vercelAsn}` : null;
  const fallback: IpInfoResult = {
    org: fallbackOrg,
    city: vercelGeo.city || null,
    region: vercelGeo.region || null,
    country: vercelGeo.country || null,
  };

  if (!token || isPrivateOrLocalIp(clientIp)) {
    return fallback;
  }

  const normalizedIp = clientIp.replace(/^::ffff:/i, '');
  const now = Date.now();
  // The cache is keyed by a salted, day-scoped HMAC so raw IP addresses are
  // never kept in memory (an unsalted hash of an IPv4 address can be reversed).
  const cacheKey = dailyKeyedHash(`ipinfo:${normalizedIp}`, now);
  const cached = ipInfoCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return {
      org: cached.data.org || fallbackOrg,
      city: cached.data.city || vercelGeo.city || null,
      region: cached.data.region || vercelGeo.region || null,
      country: cached.data.country || vercelGeo.country || null,
    };
  }

  try {
    const res = await fetch(
      `https://ipinfo.io/${encodeURIComponent(normalizedIp)}/json?token=${encodeURIComponent(token)}`,
      {
        signal: AbortSignal.timeout(2000),
        headers: { Accept: 'application/json' },
      }
    );

    if (res.ok) {
      const json = (await res.json()) as {
        org?: unknown;
        city?: unknown;
        region?: unknown;
        country?: unknown;
      };
      const result: IpInfoResult = {
        org:
          typeof json.org === 'string' && json.org.trim()
            ? json.org.trim().slice(0, 120)
            : fallbackOrg,
        city:
          typeof json.city === 'string' && json.city.trim()
            ? json.city.trim().slice(0, 64)
            : vercelGeo.city || null,
        region:
          typeof json.region === 'string' && json.region.trim()
            ? json.region.trim().slice(0, 64)
            : vercelGeo.region || null,
        country:
          typeof json.country === 'string' && json.country.trim()
            ? json.country.trim().slice(0, 64)
            : vercelGeo.country || null,
      };
      for (const [key, entry] of ipInfoCache) {
        if (entry.expiresAt <= now) ipInfoCache.delete(key);
      }
      if (ipInfoCache.size >= IPINFO_CACHE_MAX) {
        const oldestKey = ipInfoCache.keys().next().value;
        if (oldestKey) ipInfoCache.delete(oldestKey);
      }
      ipInfoCache.set(cacheKey, { data: result, expiresAt: now + IPINFO_CACHE_TTL_MS });
      return result;
    }
  } catch {
    // Fail open to Vercel edge geo & ASN headers on timeout or upstream error
  }

  return fallback;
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
    // 0. Only this site's own pages may send telemetry, so another site can't
    // trigger an IP lookup or record a visit for someone who didn't allow it.
    if (!isSameSiteRequest(req.headers)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Keep the Privacy Policy's 10-day promise: drop older visit records (at
    // most once an hour per instance, after the response is sent). A cleanup
    // problem must never stop a visit from being recorded.
    try {
      after(() => purgeOldVisitRecords());
    } catch {
      void purgeOldVisitRecords();
    }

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
    if (currentPath.startsWith('/about/admin') || currentPath.startsWith('/admin')) {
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

    // 4. Extract Edge Geo/ASN Headers, IPINFO Enrichment & Bot Classification
    const vercelCountry =
      safeDecodeHeader(req.headers.get('x-vercel-ip-country')) ||
      safeDecodeHeader(req.headers.get('cf-ipcountry'));
    const vercelCity = safeDecodeHeader(req.headers.get('x-vercel-ip-city'));
    const vercelRegion = safeDecodeHeader(req.headers.get('x-vercel-ip-country-region'));
    const vercelAsn = safeDecodeHeader(req.headers.get('x-vercel-ip-as-number'));

    const ipInfo = await resolveIpInfo(clientIp, vercelAsn, {
      country: vercelCountry,
      region: vercelRegion,
      city: vercelCity,
    });

    const resolvedCountry = ipInfo.country || vercelCountry;
    const resolvedRegion = ipInfo.region || vercelRegion;
    const resolvedCity = ipInfo.city || vercelCity;
    const formattedCity = resolvedCity
      ? `${resolvedCity}${resolvedRegion && resolvedRegion !== resolvedCity ? `, ${resolvedRegion}` : ''}`.slice(0, 64)
      : resolvedRegion?.slice(0, 64);

    const acceptLanguage = req.headers.get('accept-language');
    const userAgent = req.headers.get('user-agent') || undefined;
    const deviceSummary = parseDeviceSummary(userAgent, deviceTypeInput);
    const networkOrg = ipInfo.org;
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
        country: resolvedCountry?.slice(0, 64),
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

    // 6. Record Validated Activity Event (with intelligence & IPINFO metadata in payloadJson)
    let recordedEvent = null;
    if (validatedEventType) {
      const intelligenceMeta: Record<string, unknown> = {
        ...(resolvedCountry ? { country: resolvedCountry } : {}),
        ...(resolvedRegion ? { region: resolvedRegion } : {}),
        ...(resolvedCity ? { city: resolvedCity } : {}),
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
