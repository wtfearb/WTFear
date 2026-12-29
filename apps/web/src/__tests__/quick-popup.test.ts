import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { buildWhatsAppMessage, readReply } from '@/lib/content/discuss';
import { sendAuditEmails } from '@/lib/email/mailer';
import { afterEach, describe, expect, it, vi } from 'vitest';

const src = join(__dirname, '..');
const read = (f: string) => readFileSync(join(src, f), 'utf8');
const pages = (readdirSync(src, { recursive: true }) as string[])
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.tsx'));

describe('one box takes a WhatsApp number or an email', () => {
  it('reads emails', () => {
    expect(readReply('  Me@Acme.io ')).toEqual({ email: 'me@acme.io' });
  });
  it('reads Indian numbers however they are typed', () => {
    for (const n of ['98765 43210', '098765-43210', '+91 98765 43210', '919876543210'])
      expect(readReply(n), n).toEqual({ phone: '+919876543210' });
  });
  it('reads numbers from other countries when they carry their code', () => {
    expect(readReply('+1 (415) 555-0132')).toEqual({ phone: '+14155550132' });
    expect(readReply('0044 20 7946 0958')).toEqual({ phone: '+442079460958' });
  });
  it('turns down what nobody could reply to', () => {
    for (const n of [
      '',
      'hello',
      '12345',
      '415 555 0132',
      'a@b',
      '+1234567890123456',
      '98765x43210',
    ])
      expect(readReply(n), n).toBeNull();
  });
});

describe('the WhatsApp message is ready without typing anything', () => {
  it('makes sense on its own', () => {
    const text = buildWhatsAppMessage([], '', '');
    expect(text).toMatch(/what if/);
    expect(text).not.toMatch(/About:|Reply to:|undefined|\n$/);
  });
  it('is one tap: nothing has to be filled in first', () => {
    const form = read('components/site/DiscussForm.tsx');
    const fn = form.slice(
      form.indexOf('function sendWhatsApp'),
      form.indexOf('async function send(')
    );
    expect(fn).not.toMatch(/setError|return;/);
  });
});

describe('"Discuss your what if" opens the popup, on every page', () => {
  it('never only jumps to another part of the page', () => {
    for (const f of pages) {
      const code = read(f);
      for (const m of code.matchAll(/<a\b[^>]*href="#start"[^>]*>([\s\S]*?)<\/a>/g))
        expect(m[1], f).not.toMatch(/Discuss your what if/);
    }
  });
  it('is used by the header, the phone menu, the bottom bar and Home', () => {
    expect(read('components/layout/Header.tsx').match(/<DiscussLink/g)).toHaveLength(2);
    expect(read('components/layout/Footer.tsx')).toContain('<DiscussLink');
    expect(read('app/page.tsx')).toContain('<DiscussLink');
  });
  it('sends from inside the popup', () => {
    const form = read('components/site/DiscussForm.tsx');
    const fn = form.slice(form.indexOf('async function send('), form.indexOf("status === 'sent'"));
    expect(fn).toContain("fetch('/api/audit'");
    expect(fn).not.toMatch(/window\.open|location/);
  });
});

describe('a phone lead reaches the studio', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });
  it('sends one alert with a WhatsApp link, and no email to a phone number', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('SMTP_HOST', '');
    const sent: Record<string, unknown>[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_u: string, init: RequestInit) => {
        sent.push(JSON.parse(String(init.body)));
        return new Response('{}', { status: 200 });
      })
    );
    const r = await sendAuditEmails({
      referenceId: 'WTFB-T',
      phone: '+919876543210',
      focusArea: 'Website',
      bottleneckDescription: '',
      source: 'modal',
      leadSaved: true,
    });
    expect(sent).toHaveLength(1);
    expect(sent[0]?.reply_to).toBeUndefined();
    expect(String(sent[0]?.subject)).toContain('+919876543210');
    expect(String(sent[0]?.text)).toContain('https://wa.me/919876543210');
    expect(String(sent[0]?.html)).toContain('https://wa.me/919876543210');
    expect(r.studioEmailSent).toBe(true);
    expect(r.errors).toHaveLength(0);
  });
});
