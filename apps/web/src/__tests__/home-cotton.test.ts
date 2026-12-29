import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { BRAND_LOCATION, BRAND_TAGLINE } from '@/lib/brand';
import { composeSentence, emailUrl, whatsAppUrl } from '@/lib/compose';
import {
  BOTTLENECKS,
  COMPOSER,
  FOUNDERS,
  HERO,
  HERO_WORDS,
  PILLARS,
  TRACKS,
} from '@/lib/content/home';
import { SERVICE_GROUPS } from '@/lib/content/services-catalog';
import { organizationNode } from '@/lib/schema/json-ld';
import { describe, expect, it } from 'vitest';
import { nextConfig } from '../../next.config';

const src = (p: string): string => readFileSync(path.resolve(__dirname, '..', p), 'utf8');
const everything = JSON.stringify([HERO, BOTTLENECKS, COMPOSER, FOUNDERS, PILLARS, TRACKS]);

describe('the sentence a visitor sends (Home, section 6)', () => {
  const pick = [COMPOSER.goals[0], COMPOSER.whos[0], COMPOSER.blockers[0]] as const;

  it('reads as one plain sentence from the chosen words', () => {
    expect(composeSentence(...pick)).toBe(
      'We want to fix messy operations for our growing business, and right now manual work & slow tech is holding us back.'
    );
  });

  it('puts the sentence and the note, safely encoded, in the WhatsApp link', () => {
    const url = new URL(whatsAppUrl(composeSentence(...pick), '  We run 3 shops & a van. '));
    expect(url.origin + url.pathname).toBe('https://wa.me/919346316627');
    const text = url.searchParams.get('text') ?? '';
    expect(text).toContain('manual work & slow tech is holding us back.');
    expect(text.endsWith('We run 3 shops & a van.')).toBe(true);
  });

  it('leaves an empty note out and writes the same message by email', () => {
    const sentence = composeSentence(...pick);
    expect(new URL(whatsAppUrl(sentence, '   ')).searchParams.get('text')?.trim()).toMatch(
      /holding us back\.$/
    );
    const mail = emailUrl(sentence, 'Hello');
    expect(mail.startsWith('mailto:hello@wtfearb.com?')).toBe(true);
    expect(decodeURIComponent(mail)).toContain(sentence);
  });

  it('starts every bottleneck link from options the composer really has', () => {
    for (const b of BOTTLENECKS) {
      expect(COMPOSER.goals).toContain(b.goal);
      expect(COMPOSER.blockers).toContain(b.blocker);
    }
  });
});

describe('Home content', () => {
  it('rotates through the five words, business first', () => {
    expect(HERO_WORDS.map((w) => w.word)).toEqual([
      'business',
      'production',
      'operations',
      'product',
      'growth',
    ]);
  });

  it('opens on scattered operations, never on a restaurant', () => {
    expect(BOTTLENECKS.map((b) => b.label)).toEqual([
      'Scattered Operations',
      'Lost Leads & Visibility',
      'Middlemen Taking Margin',
      'Broken Tech Holding You Back',
    ]);
    expect(JSON.stringify([HERO, BOTTLENECKS, COMPOSER, TRACKS])).not.toMatch(/restaurant/i);
  });

  it('labels the three pillars honestly and keeps the INSTAAUTO client anonymous', () => {
    expect(PILLARS.map((p) => p.label)).toEqual([
      'Client work · Direct operations',
      'Our product · Live',
      'Built in-house · Architecture',
    ]);
    // Only tools that are in these builds. LangGraph is not used in any of them.
    expect(everything).not.toMatch(/langgraph/i);
  });

  it('sends each of the five tracks to its own part of the services page', () => {
    expect(TRACKS.map((t) => t.href)).toEqual(SERVICE_GROUPS.map((g) => `/services#${g.id}`));
  });

  it('names the three founders, in the page and in the schema', () => {
    const names = ['Pavan', 'Manjith', 'Tharun'];
    expect(FOUNDERS.map((f) => f.name)).toEqual(names);
    const org = organizationNode() as { founder: { name: string }[]; '@type': string[] };
    expect(org.founder.map((f) => f.name)).toEqual(names);
    expect(org['@type']).toEqual(['Organization', 'ProfessionalService']);
  });

  it('has no old domain, percentages, prices or star ratings in visible copy', () => {
    expect(everything).not.toMatch(/wtfearb\.tech|[₹$€£]\s?\d|★|\d\s?x faster/i);
    expect(BRAND_TAGLINE).toBe('Make your what if work.');
    expect(BRAND_LOCATION).toBe('Based in Hyderabad, working with businesses everywhere');
  });

  it('has exactly one h1, in the hero', () => {
    expect(src('app/page.tsx').match(/<h1/g)).toHaveLength(1);
  });
});

describe('addresses', () => {
  it('keeps the indexed /services pages and sends /solutions to them', async () => {
    const rules = (await nextConfig.redirects?.()) ?? [];
    expect(rules.find((r) => r.source === '/solutions')?.destination).toBe('/services');
    expect(rules.find((r) => r.source === '/solutions/:slug')?.destination).toBe('/services/:slug');
    expect(existsSync(path.resolve(__dirname, '../app/process/page.tsx'))).toBe(true);
    expect(src('app/sitemap.ts')).toContain('/process`');
  });

  it('never links to a removed part of Home', () => {
    for (const f of ['components/layout/Header.tsx', 'components/layout/Footer.tsx']) {
      expect(src(f)).not.toContain('#how-we-work');
    }
  });
});
