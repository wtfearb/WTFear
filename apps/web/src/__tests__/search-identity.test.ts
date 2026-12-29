import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { nextConfig } from '../../next.config';
import { BRAND_ALTERNATE_NAMES, BRAND_LOCATION } from '../lib/brand';
import { SERVICE_PAGES_BY_SLUG } from '../lib/content/service-pages';
import { SERVICE_GROUPS } from '../lib/content/services-catalog';

const source = (path: string) => readFileSync(join(__dirname, '..', path), 'utf8');

describe('one name and one location, so Google can recognise the business', () => {
  it('has the full name as the only alternate name', () => {
    expect(BRAND_ALTERNATE_NAMES).toEqual(['What The Fear Brains']);
  });

  it('says where WTFearB is based', () => {
    expect(BRAND_LOCATION).toBe('Based in Hyderabad, working with businesses everywhere');
  });

  for (const path of [
    'components/layout/Footer.tsx',
    'app/about/page.tsx',
    'app/contact/page.tsx',
  ]) {
    it(`${path} uses the shared location line`, () => {
      expect(source(path)).toContain('{BRAND_LOCATION}');
      expect(source(path)).not.toContain('Serves Hyderabad');
    });
  }

  it('share images say based in, not serves', () => {
    expect(source('app/api/og/route.tsx')).not.toContain('Serves Hyderabad');
  });
});

describe('search landing pages', () => {
  it('sends the old agentic AI address to the AI agents page', async () => {
    const rules = (await nextConfig.redirects?.()) ?? [];
    const rule = rules.find((r) => r.source === '/services/agentic-ai');
    expect(rule?.destination).toBe('/services/ai-agents');
    expect(rule?.permanent).toBe(true);
  });

  it('names Hyderabad in the titles of the pages meant for local searches', () => {
    for (const slug of [
      'mvp-development',
      'ai-automation',
      'whatsapp-automation',
      'website-development',
    ]) {
      expect(SERVICE_PAGES_BY_SLUG[slug]?.title, slug).toContain('Hyderabad');
    }
  });

  it('has a WhatsApp automation page with its real client example', () => {
    const page = SERVICE_PAGES_BY_SLUG['whatsapp-automation'];
    expect(page?.h1).toMatch(/whatsapp automation/i);
    expect(page?.clientExample?.href).toBe('/work/bangaru-vakili');
  });

  it('lists WhatsApp automation on the Services page', () => {
    const pages = SERVICE_GROUPS.flatMap((g) => g.services.map((s) => s.page));
    expect(pages).toContain('/services/whatsapp-automation');
  });
});
