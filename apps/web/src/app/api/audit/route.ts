import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import type { LeadTier } from '@wtfear/contracts';
import {
  createAuditLead,
  upsertVisitorSession,
  recordActivityEvent,
} from '@/lib/db';
import { sendAuditEmails } from '@/lib/email/mailer';
import { parseDeviceSummary } from '@/lib/telemetry/ua-parser';
import {
  checkRateLimit,
  getClientIp,
  parseJsonBodyWithLimit,
  rateLimitExceededResponse,
} from '@/lib/security/rate-limit';

const RFC_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const GENERIC_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
  'aol.com',
  'protonmail.com',
  'disposable-mail.org',
]);

const TECHNICAL_KEYWORDS = [
  'rag',
  'pydantic',
  'latency',
  'postgres',
  'pgvector',
  'llm',
  'agent',
  'sprint',
  'hallucination',
  'hmac',
  'scale',
  'fastapi',
  'next.js',
  'kafka',
  'redis',
  'queue',
  'drizzle',
  'neon',
  'distributed',
  'rls',
];

async function sha256Hash(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

function safeDecode(val: string | null): string | undefined {
  if (!val) return undefined;
  try {
    return decodeURIComponent(val).trim() || undefined;
  } catch {
    return val.trim() || undefined;
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const traceId = req.headers.get('traceparent') || crypto.randomUUID();

  try {
    // 1. Per-IP Rate Limiting: max 5 audit bookings per 10 minutes
    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(`audit:${clientIp}`, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return rateLimitExceededResponse(rateCheck.retryAfterSec);
    }

    // 2. Bounded Payload Size Check (16KB)
    const parsedBody = await parseJsonBodyWithLimit(req, 16 * 1024);
    if (!parsedBody.ok) return parsedBody.response;

    const body = parsedBody.data;

    // 3. Honeypot Trap Check
    const honeypotFields = ['website', 'honeypot', '_gotcha', '_hp'];
    for (const field of honeypotFields) {
      const val = body[field];
      if (typeof val === 'string' && val.trim().length > 0) {
        return NextResponse.json(
          { ok: false, error: 'INVALID_REQUEST', message: 'Submission rejected.' },
          { status: 400 }
        );
      }
    }

    const rawEmail = typeof body.workEmail === 'string'
      ? body.workEmail
      : typeof body.email === 'string'
      ? body.email
      : '';
    const rawBottleneck = typeof body.bottleneckDescription === 'string'
      ? body.bottleneckDescription
      : typeof body.systemBottleneck === 'string'
      ? body.systemBottleneck
      : '';

    const rawTimelineStr = typeof body.targetTimeline === 'string' ? body.targetTimeline.trim() : 'immediate';
    const rawTimeline = (['immediate', 'month', 'within_month', 'exploring'].includes(rawTimelineStr)
      ? rawTimelineStr
      : 'immediate') as 'immediate' | 'month' | 'within_month' | 'exploring';

    const meta =
      body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata)
        ? (body.metadata as Record<string, unknown>)
        : null;

    const rawDomain =
      typeof body.companyDomain === 'string'
        ? body.companyDomain
        : typeof body.organization === 'string'
        ? body.organization
        : '';

    const rawFocusArea = (
      (typeof body.focusArea === 'string' && body.focusArea.trim()) ||
      (typeof body.engagementTrack === 'string' && body.engagementTrack.trim()) ||
      (typeof meta?.engagementTrack === 'string' && meta.engagementTrack.trim()) ||
      'Full-Stack Audit'
    ).slice(0, 80);

    const rawSystemStage = (
      (typeof body.systemStage === 'string' && body.systemStage.trim()) ||
      'Architecture Audit'
    ).slice(0, 120);

    const rawSource = (
      body.source === 'contact' || (meta && body.source !== 'modal') ? 'contact' : 'modal'
    ) as 'modal' | 'contact';

    const rawSourcePage = (
      (typeof body.sourcePage === 'string' && body.sourcePage.trim()) ||
      (typeof meta?.sourcePage === 'string' && meta.sourcePage.trim()) ||
      (rawSource === 'modal' ? '/' : '/contact')
    ).slice(0, 300);

    const rawName =
      typeof body.name === 'string'
        ? body.name
        : typeof meta?.name === 'string'
        ? meta.name
        : undefined;
    const trimmedName = rawName?.trim() || undefined;

    // 4. Strict Validation Invariants & Length Caps
    const emailNormalized = rawEmail.trim().toLowerCase();
    if (!emailNormalized || emailNormalized.length > 254 || !RFC_EMAIL_REGEX.test(emailNormalized)) {
      return NextResponse.json(
        { ok: false, error: 'INVALID_EMAIL', message: 'A valid email address (max 254 chars) is required.' },
        { status: 400 }
      );
    }

    if (trimmedName && trimmedName.length > 120) {
      return NextResponse.json(
        { ok: false, error: 'NAME_TOO_LONG', message: 'Name cannot exceed 120 characters.' },
        { status: 400 }
      );
    }

    const trimmedDomainInput = rawDomain.trim().toLowerCase();
    if (trimmedDomainInput.length > 200) {
      return NextResponse.json(
        { ok: false, error: 'ORG_TOO_LONG', message: 'Organization cannot exceed 200 characters.' },
        { status: 400 }
      );
    }

    const trimmedBottleneck = rawBottleneck.trim();
    if (trimmedBottleneck.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: 'BOTTLENECK_TOO_SHORT',
          message: 'Please provide a brief note (at least 10 characters) describing what you need reviewed.',
        },
        { status: 400 }
      );
    }
    if (trimmedBottleneck.length > 3000) {
      return NextResponse.json(
        {
          ok: false,
          error: 'BOTTLENECK_TOO_LONG',
          message: 'Description cannot exceed 3000 characters.',
        },
        { status: 400 }
      );
    }

    const incomingSessionId =
      typeof body.sessionId === 'string'
        ? body.sessionId
        : typeof body.sessionToken === 'string'
        ? body.sessionToken
        : req.headers.get('x-session-id') || undefined;
    const sessionToken = incomingSessionId
      ? incomingSessionId.trim().slice(0, 64)
      : `sid_${crypto.randomUUID().replace(/-/g, '').slice(0, 24)}`;

    const calculatorSnapshotJson =
      body.calculatorSnapshotJson &&
      typeof body.calculatorSnapshotJson === 'object' &&
      !Array.isArray(body.calculatorSnapshotJson)
        ? (body.calculatorSnapshotJson as Record<string, unknown>)
        : typeof body.calculatorScope === 'string'
        ? { scope: body.calculatorScope.slice(0, 200) }
        : undefined;

    const domainFromEmail = emailNormalized.split('@')[1] || '';
    const resolvedDomain = (trimmedDomainInput || domainFromEmail).slice(0, 200);

    // 5. Deterministic Lead Scoring & Tier Assignment
    let leadScore = 0;
    const isCorporate = !GENERIC_EMAIL_DOMAINS.has(resolvedDomain);
    leadScore += isCorporate ? 35 : 10;

    if (rawTimeline === 'immediate') {
      leadScore += 35;
    } else if (rawTimeline === 'within_month' || rawTimeline === 'month') {
      leadScore += 20;
    } else {
      leadScore += 10;
    }

    const lowerBottleneck = trimmedBottleneck.toLowerCase();
    let keywordHits = 0;
    for (const kw of TECHNICAL_KEYWORDS) {
      if (lowerBottleneck.includes(kw)) keywordHits += 1;
    }
    const depthScore = Math.min(30, keywordHits * 10 + (trimmedBottleneck.length > 50 ? 10 : 5));
    leadScore += depthScore;

    const leadTier: LeadTier = leadScore >= 70 ? 'TIER_1_FAST_TRACK' : 'TIER_2_NURTURE';
    const leadId = crypto.randomUUID();
    const refSuffix = crypto.randomUUID().slice(0, 4).toUpperCase();
    const referenceId = `WTFB-${new Date().getFullYear()}-${refSuffix}`;

    // 6. Ensure canonical Visitor Session exists & capture salted IP hash
    const rawCountry =
      safeDecode(req.headers.get('x-vercel-ip-country')) ||
      safeDecode(req.headers.get('cf-ipcountry'));
    const rawCity = safeDecode(req.headers.get('x-vercel-ip-city'));
    const rawRegion = safeDecode(req.headers.get('x-vercel-ip-country-region'));
    const formattedCity = rawCity
      ? `${rawCity}${rawRegion && rawRegion !== rawCity ? `, ${rawRegion}` : ''}`.slice(0, 64)
      : rawRegion?.slice(0, 64);

    const userAgent = req.headers.get('user-agent') || undefined;
    const ipSalt =
      process.env.IP_HASH_SALT ||
      process.env.ADMIN_SESSION_SECRET ||
      'local-dev-salt';
    const ipHash = await sha256Hash(`${ipSalt}:${clientIp}`);

    const resolvedSession = await upsertVisitorSession(
      {
        id: sessionToken,
        sessionToken,
        ipHash,
        country: rawCountry?.slice(0, 64),
        city: formattedCity,
        deviceType: parseDeviceSummary(userAgent),
        userAgent,
        entryPath: rawSourcePage,
        lastPath: rawSourcePage,
        pageViewsCount: 0,
        startedAt: new Date(),
        lastSeenAt: new Date(),
      },
      false
    );

    // 7. Persist Audit Lead linked to canonical session.id (lowercase 'new' status)
    const enrichedSnapshot = {
      ...(calculatorSnapshotJson || {}),
      referenceId,
      focusArea: rawFocusArea,
      systemStage: rawSystemStage,
      source: rawSource,
      sourcePage: rawSourcePage,
      ...(trimmedName ? { name: trimmedName } : {}),
    };

    await createAuditLead({
      id: leadId,
      sessionId: resolvedSession.id,
      workEmail: emailNormalized,
      companyDomain: resolvedDomain,
      targetTimeline: rawTimeline,
      bottleneckDescription: trimmedBottleneck,
      calculatorSnapshotJson: enrichedSnapshot,
      leadScore,
      qualificationTier: leadTier,
      status: 'new',
      adminNotes: `[Ref: ${referenceId}] ${trimmedName ? `Name: ${trimmedName} | ` : ''}Focus: ${rawFocusArea} | Lead score: ${leadScore}`,
      createdAt: new Date(),
    });

    // 8. Record linked 'audit_submit' event in activity_events
    await recordActivityEvent({
      id: crypto.randomUUID(),
      sessionId: resolvedSession.id,
      eventType: 'audit_submit',
      path: rawSourcePage,
      targetLabel: `Audit Booked: ${rawFocusArea} (${trimmedName || emailNormalized})`,
      payloadJson: {
        referenceId,
        email: emailNormalized,
        name: trimmedName || null,
        focusArea: rawFocusArea,
        sourcePage: rawSourcePage,
        source: rawSource,
      },
      createdAt: new Date(),
    });

    // 9. Dual Transactional Email Routing (Resend -> SMTP fallback)
    const emailDispatch = await sendAuditEmails({
      referenceId,
      email: emailNormalized,
      name: trimmedName,
      organization: resolvedDomain,
      focusArea: rawFocusArea,
      systemStage: rawSystemStage,
      bottleneckDescription: trimmedBottleneck,
      source: rawSource,
      sourcePage: rawSourcePage,
      sessionId: resolvedSession.id,
      isSupport: rawFocusArea.toLowerCase().includes('support'),
    });

    const bookingUrl =
      leadTier === 'TIER_1_FAST_TRACK'
        ? `https://cal.com/wtfear/architecture-audit?email=${encodeURIComponent(
            emailNormalized
          )}&notes=${encodeURIComponent(trimmedBottleneck.slice(0, 150))}`
        : 'https://cal.com/wtfear/architecture-audit';

    return NextResponse.json(
      {
        ok: true,
        success: true,
        referenceId,
        studioEmailSent: emailDispatch.studioEmailSent,
        visitorEmailSent: emailDispatch.visitorEmailSent,
        emailDispatched: emailDispatch.emailDispatched,
        leadId,
        sessionId: resolvedSession.id,
        leadTier,
        leadScore,
        bookingUrl,
        message:
          leadTier === 'TIER_1_FAST_TRACK'
            ? 'Priority review approved. A Principal Systems Engineer has received your technical brief.'
            : 'Audit intake recorded. Our principal engineers will review your system scope.',
        traceId,
      },
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'X-Lead-Tier': leadTier,
          'X-Trace-Id': traceId,
        },
      }
    );
  } catch (error: unknown) {
    console.error('[API /audit] Processing error:', error);
    return NextResponse.json(
      { ok: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
