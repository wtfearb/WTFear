import { readFileSync } from 'node:fs';
import path from 'node:path';
import { sendAuditEmails } from '@/lib/email/mailer';
import { WHATSAPP_URL } from '@/lib/site-config';
import { afterEach, describe, expect, it, vi } from 'vitest';

const read = (p: string): string => readFileSync(path.resolve(__dirname, p), 'utf8');

describe('Red team round 3 fixes', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('centres the popup on wide screens (the CSS reset removed dialog auto margins)', () => {
    const css = read('../app/site.css');
    const at = css.indexOf('red team round 3');
    expect(at).toBeGreaterThan(-1);
    expect(css.slice(at)).toMatch(/\.discuss\s*\{[^}]*margin: auto;/);
  });

  it('keeps the contact of a WhatsApp visitor, without holding WhatsApp back', () => {
    const form = read('../components/site/DiscussForm.tsx');
    const fn = form.slice(
      form.indexOf('function sendWhatsApp'),
      form.indexOf('async function send(')
    );
    expect(fn).toContain("leadPayload('whatsapp')");
    expect(fn).toContain('keepalive: true');
    expect(fn).toContain("fetch('/api/audit'");
    expect(fn).not.toMatch(/await|preventDefault/);
  });

  it('passes the channel from the lead API to the alert', () => {
    const route = read('../app/api/audit/route.ts');
    expect(route).toMatch(/channel: rawChannel/);
  });

  it('marks WhatsApp leads in the studio alert and sends no email receipt', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('SMTP_HOST', '');
    const subjects: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_u: string, init: RequestInit) => {
        subjects.push((JSON.parse(String(init.body)) as { subject: string }).subject);
        return new Response('{}', { status: 200 });
      })
    );
    const r = await sendAuditEmails({
      referenceId: 'WTFB-T',
      email: 'v@acme.io',
      focusArea: 'Website',
      bottleneckDescription: '',
      source: 'modal',
      leadSaved: true,
      channel: 'whatsapp',
    });
    expect(subjects).toHaveLength(1);
    expect(subjects[0]).toContain('WhatsApp');
    expect(r.studioEmailSent).toBe(true);
    expect(r.visitorEmailSent).toBe(false);
  });

  it('uses the what-if wording in every WhatsApp link', () => {
    expect(decodeURIComponent(WHATSAPP_URL)).toContain('what if');
    expect(decodeURIComponent(WHATSAPP_URL)).not.toContain('book a demo');
  });
});
