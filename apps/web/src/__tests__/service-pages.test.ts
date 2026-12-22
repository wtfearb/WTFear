import { describe, expect, it } from 'vitest';
import { DISCUSS_DOMAINS } from '../lib/content/discuss';
import { SERVICE_PAGES, SERVICE_PAGES_BY_SLUG } from '../lib/content/service-pages';
import { SERVICE_GROUPS } from '../lib/content/services-catalog';

const DOMAIN_IDS = new Set(DISCUSS_DOMAINS.map((d) => d.id));

describe('service pages (docs/REQUIREMENTS.md 8.2, CLAUDE.md section 1)', () => {
  it('has one page per main service from the plan', () => {
    for (const slug of [
      'ai-agents',
      'ai-automation',
      'mvp-development',
      'website-development',
      'management-systems',
      'seo-and-ai-visibility',
      'technical-support-and-maintenance',
      'white-label-development',
    ]) {
      expect(SERVICE_PAGES_BY_SLUG[slug], slug).toBeDefined();
    }
  });

  it('keeps slugs unique and titles short enough for the " | WTFearB" suffix', () => {
    const slugs = SERVICE_PAGES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of SERVICE_PAGES) {
      expect(`${p.title} | WTFearB`.length, p.slug).toBeLessThanOrEqual(60);
      expect(p.metaDescription.length, p.slug).toBeLessThanOrEqual(160);
    }
  });

  it('pre-selects a real popup domain and names the 30-minute first step', () => {
    for (const p of SERVICE_PAGES) {
      expect(DOMAIN_IDS.has(p.domain), p.slug).toBe(true);
      expect(p.lead, p.slug).toContain('30-minute call');
      expect(p.lead.startsWith('WTFearB '), p.slug).toBe(true);
    }
  });

  it('shows no prices, percentages, timelines or guarantees', () => {
    const banned = /[₹$€£]\s?\d|\d+\s?%|\b\d+\s?(?:-|to\s)?\s?\d*\s?(?:days?|weeks?|months?)\b|\bguarantee(?:d|s)?\b(?! a top)/i;
    for (const p of SERVICE_PAGES) {
      const text = [
        p.title,
        p.metaDescription,
        p.lead,
        ...p.goodFit,
        ...p.whatYouGet,
        ...p.faq.flatMap((f) => [f.question, f.answer]),
      ].join('\n');
      expect(text, p.slug).not.toMatch(banned);
    }
  });

  it('links every catalog service with a page to a page that exists', () => {
    for (const group of SERVICE_GROUPS) {
      for (const svc of group.services) {
        if (!svc.page) continue;
        const slug = svc.page.replace(/^\/services\//, '');
        expect(SERVICE_PAGES_BY_SLUG[slug], svc.page).toBeDefined();
      }
    }
  });
});
