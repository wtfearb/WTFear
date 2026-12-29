import { BRAND_TAGLINE } from '@/lib/brand';
import {
  BOOKING_LABEL,
  MAIL_FROM_ADDRESS,
  SITE_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  bookingUrlFor,
} from '@/lib/site-config';
import nodemailer from 'nodemailer';

export interface AuditEmailPayload {
  readonly referenceId: string;
  /** One of the two: where the visitor wants the reply. */
  readonly email?: string;
  readonly phone?: string;
  readonly name?: string;
  readonly organization?: string;
  readonly focusArea: string;
  readonly systemStage?: string;
  readonly bottleneckDescription: string;
  readonly source: 'modal' | 'contact';
  readonly sourcePage?: string;
  readonly sessionId?: string;
  readonly isSupport?: boolean;
  readonly timestamp?: string;
  /** How the visitor chose to send it. WhatsApp leads get no email receipt; we reply there. */
  readonly channel?: 'email' | 'whatsapp';
  /** True when the lead is safely stored. Without it, the visitor's receipt waits on the studio email. */
  readonly leadSaved?: boolean;
}

interface SingleEmailParams {
  readonly to: string;
  readonly cc?: string;
  readonly subject: string;
  readonly html: string;
  readonly text: string;
  readonly replyTo?: string;
}

interface EmailDispatchResult {
  readonly success: boolean;
  readonly provider: 'resend' | 'smtp' | 'none';
  readonly error?: string;
}

export interface AuditEmailResult {
  readonly studioEmailSent: boolean;
  readonly visitorEmailSent: boolean;
  readonly emailDispatched: boolean;
  readonly errors: readonly string[];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendSingleEmail(params: SingleEmailParams): Promise<EmailDispatchResult> {
  const { to, cc, subject, html, text, replyTo } = params;
  const providerErrors: string[] = [];

  // Provider 1: Resend API (with automatic fallthrough to SMTP on failure)
  if (process.env.RESEND_API_KEY) {
    try {
      const from = process.env.RESEND_FROM || `WTFearB <${MAIL_FROM_ADDRESS}>`;
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from,
          to: [to],
          cc: cc ? [cc] : undefined,
          reply_to: replyTo,
          subject,
          html,
          text,
        }),
      });

      if (res.ok) {
        return { success: true, provider: 'resend' };
      }

      const errorBody = await res.text();
      console.error('[Mailer Resend Error]', res.status, errorBody);
      providerErrors.push(`Resend (${res.status}): ${errorBody}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[Mailer Resend Exception]', msg);
      providerErrors.push(`Resend Exception: ${msg}`);
    }
  }

  // Provider 2: Custom Domain SMTP or Mailer SMTP via Nodemailer
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim() || MAIL_FROM_ADDRESS;
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost || smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || 587);
      const secure = process.env.SMTP_SECURE === 'true' || port === 465;
      const from = process.env.SMTP_FROM || `"WTFearB" <${smtpUser}>`;

      const transporter = smtpHost
        ? nodemailer.createTransport({
            host: smtpHost,
            port,
            secure,
            auth: smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
          })
        : nodemailer.createTransport({
            service: 'gmail',
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
          });

      await transporter.sendMail({
        from,
        to,
        cc,
        replyTo,
        subject,
        html,
        text,
      });

      return { success: true, provider: 'smtp' };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[Mailer SMTP Exception]', msg);
      providerErrors.push(`SMTP Exception: ${msg}`);
    }
  }

  if (providerErrors.length === 0) {
    console.warn(
      '[Mailer] Neither RESEND_API_KEY nor SMTP_HOST/SMTP_PASS is configured. Skipping email dispatch.'
    );
    providerErrors.push('No email provider credentials configured (RESEND_API_KEY / SMTP_HOST)');
  }

  return {
    success: false,
    provider: 'none',
    error: providerErrors.join(' | '),
  };
}

export async function sendAuditEmails(payload: AuditEmailPayload): Promise<AuditEmailResult> {
  const timestamp = payload.timestamp || new Date().toISOString();
  const studioInbox = process.env.STUDIO_INBOX_EMAIL || MAIL_FROM_ADDRESS;
  const supportInbox = process.env.SUPPORT_INBOX_EMAIL || SUPPORT_EMAIL;

  const focusArea = payload.focusArea || 'Not chosen';
  const contact = payload.email ?? payload.phone ?? '';
  const visitorLabel = payload.name || contact;
  const contactLabel = payload.email ? 'Email' : 'WhatsApp / phone';
  const contactUrl = payload.email
    ? `mailto:${payload.email}`
    : `https://wa.me/${contact.replace(/\D/g, '')}`;
  const sourcePage = payload.sourcePage || (payload.source === 'modal' ? '/' : '/contact');
  const sessionIdLabel = payload.sessionId || 'Direct Session';
  const bookingUrl = bookingUrlFor({ email: payload.email, name: payload.name });
  const adminUrl = `${SITE_URL}/about/admin`;

  // 1. Studio / Team Notification Email
  const viaWhatsApp = payload.channel === 'whatsapp';
  const studioSubject = `[WTFearB] New what if${viaWhatsApp ? ' (WhatsApp)' : ''}: ${focusArea} (${visitorLabel})`;
  const studioText = `WTFearB: a new "Discuss your what if" message

Reference ID: ${payload.referenceId}
Timestamp: ${timestamp}
Sent from: ${payload.source === 'modal' ? 'Discuss your what if popup' : '/contact form'}
Sent by: ${viaWhatsApp ? 'WhatsApp (opened WhatsApp; check it, and write to them if no message arrives)' : 'The website'}
Source Page: ${sourcePage}
Session ID: ${sessionIdLabel}

VISITOR DETAILS:
${payload.name ? `- Visitor Name: ${payload.name}` : '- Visitor Name: (Not provided)'}
- Visitor ${contactLabel}: ${contact}${payload.email ? '' : `\n- Reply on WhatsApp: ${contactUrl}`}
${payload.organization ? `- Domain / Org: ${payload.organization}` : ''}

WHAT IT IS ABOUT:
- Topics: ${focusArea}
- In a sentence:
${payload.bottleneckDescription}

Review full visitor journey in Command Center:
${adminUrl}
`;

  const studioHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(studioSubject)}</title>
</head>
<body style="margin: 0; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F9F9FB; color: #0A0A0C;">
  <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E2E2E8; border-top: 3px solid #C83E1B; padding: 32px;">
    <div style="font-family: monospace; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #C83E1B; margin-bottom: 8px;">
      WTFEARB // NEW WHAT IF
    </div>
    <h2 style="font-size: 22px; font-weight: 800; margin: 0 0 16px 0; color: #0A0A0C;">
      Someone wants to discuss their what if
    </h2>
    <div style="font-family: monospace; font-size: 12px; background: #0C0D10; color: #FFFFFF; padding: 12px 16px; margin-bottom: 24px;">
      <span style="color: #C83E1B;">REF //</span> <strong>${escapeHtml(payload.referenceId)}</strong> &nbsp;|&nbsp; <span>${escapeHtml(timestamp)}</span>
    </div>

    <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 24px;">
      ${
        payload.name
          ? `<tr>
        <td style="padding: 8px 0; color: #717684; font-family: monospace; font-size: 11px; width: 140px;">VISITOR NAME:</td>
        <td style="padding: 8px 0; font-weight: 600; color: #0A0A0C;">${escapeHtml(payload.name)}</td>
      </tr>`
          : ''
      }
      <tr>
        <td style="padding: 8px 0; color: #717684; font-family: monospace; font-size: 11px; width: 140px;">VISITOR ${contactLabel.toUpperCase()}:</td>
        <td style="padding: 8px 0; font-weight: bold; color: #0A0A0C;"><a href="${escapeHtml(contactUrl)}" style="color: #0A0A0C; text-decoration: underline;">${escapeHtml(contact)}</a></td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #717684; font-family: monospace; font-size: 11px;">TOPICS:</td>
        <td style="padding: 8px 0; font-weight: bold; color: #C83E1B;">${escapeHtml(focusArea)}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #717684; font-family: monospace; font-size: 11px;">SOURCE PAGE:</td>
        <td style="padding: 8px 0; font-family: monospace; color: #0A0A0C;">${escapeHtml(sourcePage)}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #717684; font-family: monospace; font-size: 11px;">SESSION ID:</td>
        <td style="padding: 8px 0; font-family: monospace; font-size: 11px; color: #3F414A;">${escapeHtml(sessionIdLabel)}</td>
      </tr>
    </table>

    <div style="font-family: monospace; font-size: 11px; font-weight: bold; text-transform: uppercase; color: #3F414A; margin-bottom: 8px;">
      IN A SENTENCE:
    </div>
    <div style="background: #F9F9FB; border: 1px solid #E2E2E8; padding: 16px; font-size: 13.5px; line-height: 1.6; color: #0A0A0C; white-space: pre-wrap;">${escapeHtml(payload.bottleneckDescription)}</div>

    <div style="margin-top: 24px;">
      <a href="${adminUrl}" style="display: inline-block; background: #0A0A0C; color: #FFFFFF; text-decoration: none; padding: 10px 18px; font-family: monospace; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em;">
        Inspect Visitor Journey in /about/admin &rarr;
      </a>
    </div>

    <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #E2E2E8; font-family: monospace; font-size: 11px; color: #717684;">
      WTFearB Production Engine &bull; Routed to ${STUDIO_EMAIL}
    </div>
  </div>
</body>
</html>
`;

  // 2. Visitor Confirmation Email
  const visitorSubject = 'We got your what if';
  const greetingName = payload.name ? `Hello ${payload.name},` : 'Hello,';
  const visitorText = `WTFearB — ${BRAND_TAGLINE}

${greetingName}

Thanks for telling us your what if. We have it (reference ${payload.referenceId}) and will reply to you at this address.

WHAT YOU SENT:
- About: ${focusArea}
- In a sentence: ${payload.bottleneckDescription}

WHAT HAPPENS NEXT:
We read it and reply from ${STUDIO_EMAIL}. Want to talk sooner? Book a 30-minute call: ${bookingUrl}

Need to update your request or need support? Email ${SUPPORT_EMAIL}.

WTFearB (What The Fear Brains)
${SITE_URL}
`;

  const visitorHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(visitorSubject)}</title>
</head>
<body style="margin: 0; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F9F9FB; color: #0A0A0C;">
  <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E2E2E8; border-top: 3px solid #C83E1B; padding: 32px;">
    <div style="font-family: monospace; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #C83E1B; margin-bottom: 8px;">
      &bull; WE GOT YOUR WHAT IF
    </div>
    <h2 style="font-size: 24px; font-weight: 800; margin: 0 0 12px 0; color: #0A0A0C; letter-spacing: -0.02em;">
      We got your what if
    </h2>
    <p style="font-size: 14px; line-height: 1.6; color: #3F414A; margin: 0 0 20px 0;">
      ${escapeHtml(greetingName)} Thanks for telling us your what if. We will reply from <a href="mailto:${STUDIO_EMAIL}" style="color: #C83E1B; font-weight: 600; text-decoration: none;">${STUDIO_EMAIL}</a>.
    </p>

    <div style="background: #0C0D10; color: #FFFFFF; padding: 12px 16px; font-family: monospace; font-size: 12px; margin-bottom: 24px;">
      <span style="color: #C83E1B;">REFERENCE ID:</span> <strong>${escapeHtml(payload.referenceId)}</strong>
    </div>

    <div style="background: #F9F9FB; border: 1px solid #E2E2E8; padding: 16px 20px; margin-bottom: 24px;">
      <div style="font-family: monospace; font-size: 11px; font-weight: bold; text-transform: uppercase; color: #717684; margin-bottom: 10px;">
        WHAT YOU SENT
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
        <tr>
          <td style="padding: 6px 0; color: #717684; font-family: monospace; font-size: 11px; width: 120px;">ABOUT:</td>
          <td style="padding: 6px 0; font-weight: bold; color: #C83E1B;">${escapeHtml(focusArea)}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #717684; font-family: monospace; font-size: 11px; vertical-align: top;">IN A SENTENCE:</td>
          <td style="padding: 6px 0; color: #0A0A0C; white-space: pre-wrap;">${escapeHtml(payload.bottleneckDescription)}</td>
        </tr>
      </table>
    </div>

    <p style="margin: 0 0 24px 0;">
      <a href="${escapeHtml(bookingUrl)}" style="display: inline-block; background: #141414; color: #FFFFFF; text-decoration: none; padding: 12px 20px; font-size: 14px; font-weight: bold;">${BOOKING_LABEL}</a>
    </p>

    <div style="padding-top: 20px; border-top: 1px solid #E2E2E8; font-size: 12px; line-height: 1.6; color: #717684;">
      <p style="margin: 0 0 8px 0; color: #0A0A0C; font-weight: 600;">
        WTFearB &mdash; ${BRAND_TAGLINE}
      </p>
      <p style="margin: 0 0 6px 0;">
        Need to update your request or need support? Email <a href="mailto:${SUPPORT_EMAIL}" style="color: #C83E1B; text-decoration: none;">${SUPPORT_EMAIL}</a>.
      </p>
      <p style="margin: 0;">
        New projects: <a href="mailto:${STUDIO_EMAIL}" style="color: #0A0A0C; text-decoration: none;">${STUDIO_EMAIL}</a> &bull; <a href="${SITE_URL}" style="color: #0A0A0C;">www.wtfearb.com</a>
      </p>
    </div>
  </div>
</body>
</html>
`;

  // The studio copy goes first. The visitor's "we have it" receipt goes only once
  // the lead is stored or the studio has it, so it never promises what we can't keep.
  const [studioRes] = await Promise.allSettled([
    sendSingleEmail({
      to: studioInbox,
      cc: payload.isSupport ? supportInbox : undefined,
      subject: studioSubject,
      html: studioHtml,
      text: studioText,
      replyTo: payload.email,
    }),
  ]);
  // Only an email address can take a receipt.
  const wantsReceipt = !viaWhatsApp && Boolean(payload.email);
  const studioDelivered = studioRes.status === 'fulfilled' && studioRes.value.success;
  const [visitorRes] =
    wantsReceipt && (payload.leadSaved || studioDelivered)
      ? await Promise.allSettled([
          sendSingleEmail({
            to: contact,
            subject: visitorSubject,
            html: visitorHtml,
            text: visitorText,
            replyTo: studioInbox,
          }),
        ])
      : [undefined];

  const errors: string[] = [];
  let studioEmailSent = false;
  let visitorEmailSent = false;

  if (studioRes.status === 'fulfilled') {
    studioEmailSent = studioRes.value.success;
    if (!studioRes.value.success && studioRes.value.error) {
      errors.push(`Studio email failed: ${studioRes.value.error}`);
    }
  } else {
    errors.push(`Studio email rejected: ${String(studioRes.reason)}`);
  }

  if (!visitorRes) {
    if (wantsReceipt)
      errors.push('Visitor confirmation held back: lead neither saved nor sent to the studio');
  } else if (visitorRes.status === 'fulfilled') {
    visitorEmailSent = visitorRes.value.success;
    if (!visitorRes.value.success && visitorRes.value.error) {
      errors.push(`Visitor confirmation failed: ${visitorRes.value.error}`);
    }
  } else {
    errors.push(`Visitor confirmation rejected: ${String(visitorRes.reason)}`);
  }

  if (errors.length > 0) {
    console.error('[Mailer Dual Dispatch Issues]', {
      referenceId: payload.referenceId,
      studioEmailSent,
      visitorEmailSent,
      errors,
    });
  }

  return {
    studioEmailSent,
    visitorEmailSent,
    emailDispatched: studioEmailSent && visitorEmailSent,
    errors,
  };
}
