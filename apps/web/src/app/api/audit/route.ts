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
    const body = await req.json();
    const rawEmail = (body.workEmail || body.email || '') as string;
    const rawBottleneck = (body.bottleneckDescription || body.systemBottleneck || '') as string;
    const rawTimeline = (body.targetTimeline || 'immediate') as
      | 'immediate'
      | 'month'
      | 'within_month'
      | 'exploring';
    const rawDomain = (body.companyDomain || body.organization || '') as string;
    const rawFocusArea = (
      body.focusArea ||
      body.engagementTrack ||
      body.metadata?.engagementTrack ||
      'Full-Stack Audit'
    ) as string;
    const rawSystemStage = (body.systemStage || 'Architecture Audit') as string;
    const rawSource = (body.source || (body.metadata ? 'contact' : 'modal')) as
      | 'modal'
      | 'contact';
    const rawSourcePage = (
      body.sourcePage ||
      body.metadata?.sourcePage ||
      (rawSource === 'modal' ? '/' : '/contact')
    ) as string;
    const rawName = (body.name || body.metadata?.name || undefined) as string | undefined;
    const trimmedName = rawName?.trim() || undefined;

    const incomingSessionId = (
      body.sessionId ||
      req.headers.get('x-session-id') ||
      undefined
    ) as string | undefined;
    const sessionToken = incomingSessionId
      ? incomingSessionId.slice(0, 64)
      : `sid_${crypto.randomUUID().replace(/-/g, '').slice(0, 24)}`;

    const calculatorSnapshotJson = (body.calculatorSnapshotJson ||
      (body.calculatorScope ? { scope: body.calculatorScope } : undefined)) as
      | Record<string, unknown>
      | undefined;

    // 1. Validation Invariants
    if (!rawEmail || !rawEmail.includes('@')) {
      return NextResponse.json(
        { ok: false, error: 'INVALID_EMAIL', message: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    if (!rawBottleneck || rawBottleneck.trim().length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: 'BOTTLENECK_TOO_SHORT',
          message: 'Please provide a brief note (at least 10 characters) describing what you need reviewed.',
        },
        { status: 400 }
      );
    }

    const emailNormalized = rawEmail.trim().toLowerCase();
    const domainFromEmail = emailNormalized.split('@')[1];
    const resolvedDomain = rawDomain?.trim().toLowerCase() || domainFromEmail;

    // 2. Deterministic Lead Scoring & Tier Assignment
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

    const lowerBottleneck = rawBottleneck.toLowerCase();
    let keywordHits = 0;
    for (const kw of TECHNICAL_KEYWORDS) {
      if (lowerBottleneck.includes(kw)) keywordHits += 1;
    }
    const depthScore = Math.min(30, keywordHits * 10 + (rawBottleneck.length > 50 ? 10 : 5));
    leadScore += depthScore;

    const leadTier: LeadTier = leadScore >= 70 ? 'TIER_1_FAST_TRACK' : 'TIER_2_NURTURE';
    const leadId = crypto.randomUUID();
    const refSuffix = crypto.randomUUID().slice(0, 4).toUpperCase();
    const referenceId = `WTFB-${new Date().getFullYear()}-${refSuffix}`;

    // 3. Ensure canonical Visitor Session exists & capture edge metadata
    const rawCountry =
      safeDecode(req.headers.get('x-vercel-ip-country')) ||
      safeDecode(req.headers.get('cf-ipcountry'));
    const rawCity = safeDecode(req.headers.get('x-vercel-ip-city'));
    const rawRegion = safeDecode(req.headers.get('x-vercel-ip-country-region'));
    const formattedCity = rawCity
      ? `${rawCity}${rawRegion && rawRegion !== rawCity ? `, ${rawRegion}` : ''}`.slice(0, 64)
      : rawRegion?.slice(0, 64);

    const rawIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('cf-connecting-ip') ||
      '127.0.0.1';
    const userAgent = req.headers.get('user-agent') || undefined;
    const ipHash = await sha256Hash(rawIp);

    const resolvedSession = await upsertVisitorSession(
      {
        id: sessionToken,
        sessionToken,
        ipHash,
        country: rawCountry?.slice(0, 64),
        city: formattedCity,
        deviceType: parseDeviceSummary(userAgent, 'desktop'),
        userAgent,
        entryPath: rawSourcePage,
        lastPath: rawSourcePage,
        pageViewsCount: 0,
        startedAt: new Date(),
        lastSeenAt: new Date(),
      },
      false
    );

    // 4. Persist Audit Lead linked to canonical session.id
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
      bottleneckDescription: rawBottleneck.trim(),
      calculatorSnapshotJson: enrichedSnapshot,
      leadScore,
      qualificationTier: leadTier,
      status: 'NEW',
      adminNotes: `[Ref: ${referenceId}] ${trimmedName ? `Name: ${trimmedName} | ` : ''}Focus: ${rawFocusArea} | Lead score: ${leadScore}`,
      createdAt: new Date(),
    });

    // 5. Record linked 'audit_submit' event in activity_events for full Visitor Journey timeline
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

    // 6. Dual Transactional Email Routing (Resend -> SMTP fallback)
    const emailDispatch = await sendAuditEmails({
      referenceId,
      email: emailNormalized,
      name: trimmedName,
      organization: resolvedDomain,
      focusArea: rawFocusArea,
      systemStage: rawSystemStage,
      bottleneckDescription: rawBottleneck.trim(),
      source: rawSource,
      sourcePage: rawSourcePage,
      sessionId: resolvedSession.id,
      isSupport: rawFocusArea.toLowerCase().includes('support'),
    });

    const bookingUrl =
      leadTier === 'TIER_1_FAST_TRACK'
        ? `https://cal.com/wtfear/architecture-audit?email=${encodeURIComponent(
            emailNormalized
          )}&notes=${encodeURIComponent(rawBottleneck.slice(0, 150))}`
        : 'https://cal.com/wtfear/architecture-audit';

    const responsePayload = {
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
    };

    return NextResponse.json(responsePayload, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'X-Lead-Tier': leadTier,
        'X-Trace-Id': traceId,
      },
    });
  } catch (error: unknown) {
    console.error('[API /audit] Processing error:', error);
    return NextResponse.json(
      {
        ok: false,
        error: 'INGRESS_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Internal error processing audit intake.',
      },
      { status: 500 }
    );
  }
}
