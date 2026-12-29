import { describe, expect, it } from 'vitest';
import { nextConfig } from '../../next.config';
import { SITE_URL, STUDIO_EMAIL } from '../lib/site-config';

describe('move to wtfearb.com', () => {
  it('uses www.wtfearb.com as the site address and keeps the .tech emails', () => {
    if (!process.env.NEXT_PUBLIC_SITE_URL) expect(SITE_URL).toBe('https://www.wtfearb.com');
    expect(STUDIO_EMAIL).toBe('hello@wtfearb.com');
  });

  it('sends every old host permanently to the same path on www.wtfearb.com', async () => {
    const rules = (await nextConfig.redirects?.()) ?? [];
    for (const host of ['wtfearb.tech', 'www.wtfearb.tech', 'wtfearb.com']) {
      const rule = rules.find((r) => r.has?.some((h) => h.type === 'host' && h.value === host));
      expect(rule?.destination).toBe('https://www.wtfearb.com/:path*');
      expect(rule?.permanent).toBe(true);
    }
    expect(rules.some((r) => r.has?.some((h) => h.value === 'www.wtfearb.com'))).toBe(false);
  });
});
