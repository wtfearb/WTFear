import { describe, expect, it, vi } from 'vitest';

vi.mock('next/font/google', () => {
  const font = () => ({ className: 'font', variable: '--font', style: {} });
  return { Inter_Tight: font, Instrument_Serif: font, JetBrains_Mono: font };
});

describe('search engine verification', () => {
  it('puts the Google Search Console token in the page metadata', async () => {
    const { GOOGLE_SITE_VERIFICATION } = await import('@/lib/site-config');
    const { metadata } = await import('@/app/layout');
    expect(GOOGLE_SITE_VERIFICATION).toMatch(/^[\w-]{40,}$/);
    expect(metadata.verification?.google).toBe(GOOGLE_SITE_VERIFICATION);
  });

  it('puts the Bing Webmaster Tools token in the page metadata', async () => {
    const { BING_SITE_VERIFICATION } = await import('@/lib/site-config');
    const { metadata } = await import('@/app/layout');
    expect(BING_SITE_VERIFICATION).toMatch(/^[0-9A-F]{32}$/);
    expect(metadata.verification?.other?.['msvalidate.01']).toBe(BING_SITE_VERIFICATION);
  });
});
