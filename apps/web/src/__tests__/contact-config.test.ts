import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  BOOKING_URL,
  LINKEDIN_URL,
  SITE_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
  WHATSAPP_URL,
  X_URL,
  bookingUrlFor,
} from '@/lib/site-config';

describe('canonical contact & entity configuration (site-config.ts)', () => {
  it('exposes verified email addresses and WhatsApp contact constants', () => {
    expect(STUDIO_EMAIL).toBe('hello@wtfearb.tech');
    expect(SUPPORT_EMAIL).toBe('contactsupport@wtfearb.tech');
    expect(WHATSAPP_NUMBER_DISPLAY).toBe('+91 9346416627');
    expect(WHATSAPP_NUMBER_E164).toBe('+91-9346416627');
    expect(WHATSAPP_URL).toContain('919346416627');
  });

  it('exposes valid HTTPS URLs for WhatsApp, LinkedIn, X, and canonical site URL', () => {
    for (const urlStr of [SITE_URL, WHATSAPP_URL, LINKEDIN_URL, X_URL]) {
      const parsed = new URL(urlStr);
      expect(parsed.protocol).toBe('https:');
    }
    expect(LINKEDIN_URL).toBe('https://www.linkedin.com/company/wtfearb/');
    expect(X_URL).toBe('https://x.com/wtfearb');
  });

  it('contains zero legacy gmail address references in site-config.ts', () => {
    const rawConfig = fs.readFileSync(
      path.resolve(__dirname, '../lib/site-config.ts'),
      'utf8'
    );
    expect(rawConfig.toLowerCase()).not.toContain('wtfearb@gmail.com');
  });

  it('points every booking link at the live Calendly page, not the retired cal.com one', () => {
    expect(BOOKING_URL).toBe('https://calendly.com/wtfearb/30min');
    expect(BOOKING_URL).not.toContain('cal.com/');
    const prefilled = new URL(bookingUrlFor({ email: 'a@b.co', name: 'Ann Lee' }));
    expect(prefilled.origin + prefilled.pathname).toBe(BOOKING_URL);
    expect(prefilled.searchParams.get('email')).toBe('a@b.co');
    expect(prefilled.searchParams.get('name')).toBe('Ann Lee');
  });
});
