import { readFileSync } from 'node:fs';
import path from 'node:path';
import { GET as llmsFull } from '@/app/llms-full.txt/route';
import { GET as llms } from '@/app/llms.txt/route';
import sitemap from '@/app/sitemap';
import { BRAND_NAME_FAQ } from '@/lib/brand';
import { GROUP_LABEL } from '@/lib/content/ownership';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { STORY_PROJECTS } from '@/lib/content/work';
import { OG_ALLOWLIST, shareImage } from '@/lib/og/og-registry';
import { generateBlueprintJsonLd, generateFaqJsonLd } from '@/lib/schema/json-ld';
import { SITE_URL } from '@/lib/site-config';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import { describe, expect, it } from 'vitest';

/** The SEO check of 2026-12-29. */
const read = (f: string) => readFileSync(path.resolve(__dirname, '..', f), 'utf8');
const pages = sitemap();
const known = new Set(pages.map((p) => p.url.replace(/\/$/, '')));
const linksIn = (text: string) =>
  [...text.matchAll(/https:\/\/www\.wtfearb\.com[^\s)\]"`,]*/g)].map((m) =>
    m[0].split('#')[0].replace(/[./]+$/, '')
  );

describe('what search engines and AI tools read', () => {
  it('the sitemap does not call the redesigned pages old', () => {
    for (const p of pages)
      expect(new Date(p.lastModified as Date) >= new Date('2026-12-29'), p.url).toBe(true);
  });

  it('every address in the llms files opens', async () => {
    const files = [`${SITE_URL}/llms.txt`, `${SITE_URL}/llms-full.txt`];
    for (const get of [llms, llmsFull]) {
      const text = await (await get()).text();
      for (const link of linksIn(text))
        expect(known.has(link) || files.includes(link), link).toBe(true);
      expect(text).toContain(`${SITE_URL}/about`);
      expect(text).not.toMatch(/\(`\//);
      for (const bp of BLUEPRINT_CATALOG)
        if (get === llmsFull) expect(text).toContain(`${SITE_URL}/blueprints/${bp.id}`);
    }
  });

  it('the full file describes our products in the same plain words as the site', async () => {
    const text = (await (await llmsFull()).text()).split('## 4b.')[1].split('## 5.')[0];
    expect(text).toContain('Checks a website');
    expect(text).not.toMatch(/Autonomous|Cognitive|Decision Fabric|Omnichannel/);
  });

  it('a question is only given to Google when the page shows it', () => {
    const asked = JSON.stringify(generateFaqJsonLd([{ question: 'Q?', answer: 'A.' }]));
    expect(asked).not.toContain(BRAND_NAME_FAQ.question);
    expect(read('app/services/page.tsx')).toContain(
      'generateFaqJsonLd([BRAND_NAME_FAQ, ...SERVICES_FAQ])'
    );
  });

  it('blueprints carry a date and a picture, and show the date', () => {
    for (const bp of BLUEPRINT_CATALOG) {
      const data = generateBlueprintJsonLd(bp);
      expect(data.datePublished).toMatch(/^\d{4}-\d\d-\d\d$/);
      expect(data.dateModified).toBe(bp.updated);
      expect(data.image).toBe(`${SITE_URL}${shareImage(bp.id)}`);
    }
    expect(read('app/blueprints/[slug]/page.tsx')).toContain('dateTime={blueprint.updated}');
  });

  it('project photos say what they show', () => {
    expect(read('components/site/WorkRow.tsx')).toContain('alt={photo.alt}');
    expect(read('app/page.tsx')).toContain('alt={altOf(p.image)}');
  });

  it('the Home description fits in a search result', () => {
    const text = read('app/layout.tsx').match(/SITE_DESCRIPTION =\s*'([^']+)'/)?.[1] ?? '';
    expect(text).toContain('worldwide');
    expect(text.length).toBeGreaterThan(110);
    expect(text.length).toBeLessThanOrEqual(155);
  });
});

describe('share images', () => {
  it('every solution and every story has its own', () => {
    for (const s of SERVICE_PAGES) expect(OG_ALLOWLIST[s.slug]?.title).toBe(s.h1);
    for (const p of STORY_PROJECTS) {
      expect(OG_ALLOWLIST[p.slug]?.title).toBe(p.name);
      expect(OG_ALLOWLIST[p.slug]?.photo).toBe(`/work/photos/${p.slug}.webp`);
    }
    expect(read('app/services/[slug]/page.tsx')).toContain('shareImage(slug)');
    expect(read('app/work/[slug]/page.tsx')).toContain('ogSlug: project.slug');
  });

  it('say which group the project is in', () => {
    for (const p of STORY_PROJECTS)
      expect(OG_ALLOWLIST[p.slug]?.badge).toBe(`${GROUP_LABEL[p.ownership]} project`);
  });

  it('show the real logo, never the name typed as one', () => {
    const card = read('lib/og/ShareCard.tsx');
    expect(card).toContain('LOGO_GLYPHS');
    expect(card).not.toContain('>WTFearB<');
    expect(card).toContain('Sample screen');
  });

  it('old share addresses lead to the new pictures', () => {
    expect(read('app/api/og/route.tsx')).toContain('shareImage(');
    expect(shareImage('work')).toBe('/og/work.jpg');
  });
});
