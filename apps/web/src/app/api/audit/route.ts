import { DISCUSS_DOMAINS, domainLabels, readReply } from '@/lib/content/discuss';
import { recordActivityEvent, saveAuditLead, upsertVisitorSession } from '@/lib/db';
import { sendAuditEmails } from '@/lib/email/mailer';
import {
  checkRateLimit,
  getClientIp,
  parseJsonBodyWithLimit,
  rateLimitExceededResponse,
} from '@/lib/security/rate-limit';
import { bookingUrlFor } from '@/lib/site-config';
import { parseDeviceSummary } from '@/lib/telemetry/ua-parser';
import type { LeadTier } from '@wtfear/contracts';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const KNOWN_DOMAIN_IDS = new Set<string>(DISCUSS_DOMAINS.map((d) => d.id));

const RFC_EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

async function sha256Hash(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 32);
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

  // Browsers say when another website is sending the form. That is never a real enquiry.
  if (req.headers.get('sec-fetch-site') === 'cross-site') {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }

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

    const rawEmail =
      typeof body.workEmail === 'string'
        ? body.workEmail
        : typeof body.email === 'string'
          ? body.email
          : '';
    const rawBottleneck =
      typeof body.bottleneckDescription === 'string'
        ? body.bottleneckDescription
        : typeof body.systemBottleneck === 'string'
          ? body.systemBottleneck
          : typeof body.description === 'string'
            ? body.description
            : '';

    const rawTimelineStr =
      typeof body.targetTimeline === 'string' ? body.targetTimeline.trim() : 'immediate';
    const rawTimeline = (
      ['immediate', 'month', 'within_month', 'exploring'].includes(rawTimelineStr)
        ? rawTimelineStr
        : 'immediate'
    ) as 'immediate' | 'month' | 'within_month' | 'exploring';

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

    // Domains chosen in the "Discuss your what if" popup (ids from lib/content/discuss.ts).
    const rawDomains = Array.isArray(body.domains)
      ? (body.domains as unknown[])
          .filter((d): d is string => typeof d === 'string')
          .map((d) => d.trim())
          // Only known ids, each once, so repeats or made-up topics can't pad the lead.
          .filter((d, i, all) => KNOWN_DOMAIN_IDS.has(d) && all.indexOf(d) === i)
      : [];

    // With popup domains, topics come from their labels (all of them, no cut-off);
    // otherwise from the free-text field, capped at 80 characters.
    const domainTopicLabels = domainLabels(rawDomains);
    const rawFocusArea =
      domainTopicLabels.length > 0
        ? domainTopicLabels.join(', ').slice(0, 400)
        : (
            (typeof body.focusArea === 'string' && body.focusArea.trim()) ||
            (typeof body.engagementTrack === 'string' && body.engagementTrack.trim()) ||
            (typeof meta?.engagementTrack === 'string' && meta.engagementTrack.trim()) ||
            'Full-Stack Audit'
          ).slice(0, 80);
    // Only the popup's support topic routes a lead to the support inbox.
    const isSupportRequest = rawDomains.includes('support');

    const rawSystemStage = (
      (typeof body.systemStage === 'string' && body.systemStage.trim()) ||
      'Architecture Audit'
    ).slice(0, 120);

    const rawSource = (
      body.source === 'contact' || (meta && body.source !== 'modal') ? 'contact' : 'modal'
    ) as 'modal' | 'contact';

    const rawChannel: 'email' | 'whatsapp' = body.channel === 'whatsapp' ? 'whatsapp' : 'email';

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
    // The popup takes either an email or a phone number. An email wins when both arrive.
    const emailNormalized = rawEmail.trim().toLowerCase();
    const phone =
      !emailNormalized && typeof body.phone === 'string' && body.phone.length <= 40
        ? readReply(body.phone)?.phone
        : undefined;
    const contact = phone ?? emailNormalized;
    if (!phone && (emailNormalized.length > 254 || !RFC_EMAIL_REGEX.test(emailNormalized))) {
      return NextResponse.json(
        {
          ok: false,
          error: 'INVALID_EMAIL',
          message: 'A valid email address (max 254 chars) or phone number is required.',
        },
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

    const rawProvidedNote = rawBottleneck.trim();
    if (rawProvidedNote.length > 3000) {
      return NextResponse.json(
        {
          ok: false,
          error: 'BOTTLENECK_TOO_LONG',
          message: 'Description cannot exceed 3000 characters.',
        },
        { status: 400 }
      );
    }
    const trimmedBottleneck = rawProvidedNote || 'No additional description provided.';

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

    // 5. Lead scoring on fit only (plan Phase 1 item 4): what they need, how soon,
    // and how much they told us. The email provider plays no part. Kept for the
    // admin view only; never sent back to the browser.
    let leadScore = 40;
    if (rawTimeline === 'immediate') {
      leadScore += 25;
    } else if (rawTimeline === 'within_month' || rawTimeline === 'month') {
      leadScore += 15;
    } else {
      leadScore += 5;
    }
    leadScore += Math.min(15, rawDomains.length * 5);
    if (rawProvidedNote.length > 40) leadScore += 10;
    leadScore = Math.min(100, leadScore);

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
    const ipSalt = process.env.IP_HASH_SALT || process.env.ADMIN_SESSION_SECRET || 'local-dev-salt';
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
      channel: rawChannel,
      ...(trimmedName ? { name: trimmedName } : {}),
      ...(rawDomains.length > 0 ? { domains: rawDomains } : {}),
    };

    const { durable } = await saveAuditLead({
      id: leadId,
      sessionId: resolvedSession.id,
      // A phone lead keeps its number in the same column, so no database change is needed.
      workEmail: contact,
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
      targetLabel: `Audit Booked: ${rawFocusArea} (${trimmedName || contact})`,
      payloadJson: {
        referenceId,
        email: emailNormalized || null,
        phone: phone ?? null,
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
      email: emailNormalized || undefined,
      phone,
      name: trimmedName,
      organization: resolvedDomain,
      focusArea: rawFocusArea,
      systemStage: rawSystemStage,
      bottleneckDescription: trimmedBottleneck,
      source: rawSource,
      sourcePage: rawSourcePage,
      sessionId: resolvedSession.id,
      isSupport: isSupportRequest,
      channel: rawChannel,
      leadSaved: durable,
    });

    // Only confirm to the visitor when the enquiry is safe somewhere a person
    // will see it: saved in Neon, or delivered to the studio inbox.
    if (!durable && !emailDispatch.studioEmailSent) {
      console.error('[API /audit] Lead neither saved durably nor emailed', { referenceId });
      return NextResponse.json(
        {
          ok: false,
          error: 'NOT_DELIVERED',
          message: 'We could not receive your message right now. Please try WhatsApp or email us.',
          traceId,
        },
        { status: 503, headers: { 'X-Trace-Id': traceId } }
      );
    }

    const bookingUrl = bookingUrlFor({
      email: emailNormalized || undefined,
      name: trimmedName,
    });

    return NextResponse.json(
      {
        ok: true,
        success: true,
        referenceId,
        studioEmailSent: emailDispatch.studioEmailSent,
        visitorEmailSent: emailDispatch.visitorEmailSent,
        emailDispatched: emailDispatch.emailDispatched,
        bookingUrl,
        message: `Thanks. We will reply to you at ${contact}.`,
        traceId,
      },
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'X-Trace-Id': traceId,
        },
      }
    );
  } catch (error: unknown) {
    console.error('[API /audit] Processing error:', error);
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 });
  }
}
