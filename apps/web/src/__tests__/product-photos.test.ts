import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as live from '@/lib/content/live';
import { LOOKS } from '@/lib/content/looks';
import { PHOTOS } from '@/lib/content/photos';
import { WORK_PROJECTS } from '@/lib/content/work';
import { describe, expect, it } from 'vitest';

const pub = (p: string) => join(process.cwd(), 'public', p);
const read = (p: string) => readFileSync(join(process.cwd(), 'src', p), 'utf8');

describe('product photos (falcon, 2026-12-29)', () => {
  it('belong to real projects, exist and stay light', () => {
    const slugs = WORK_PROJECTS.map((p) => p.slug);
    expect(Object.keys(PHOTOS).sort()).toEqual([...slugs].sort());
    for (const [slug, p] of Object.entries(PHOTOS)) {
      if (!p) throw new Error(slug);
      expect(slugs).toContain(slug);
      expect(existsSync(pub(p.src)), p.src).toBe(true);
      expect(statSync(pub(p.src)).size).toBeLessThan(90_000);
      expect(p.alt).toMatch(/sample screen/i);
    }
  });
  it('are used on the cards, the shelf, the list and the stories', () => {
    for (const p of live.LIBRARY) expect(p.image, p.name).toContain('/work/photos/');
    for (const [, , img] of live.ALSO_BUILT) expect(img).toContain('/work/photos/');
    for (const [l, look] of Object.entries(LOOKS))
      expect(look.photo, l).toMatch(/^\/work\/photos\//);
    expect(read('components/live/Deck.tsx')).toContain('LOOKS[c.look].photo');
    expect(read('app/page.tsx')).toContain('LOOKS[front.look].photo');
    expect(read('components/site/WorkRow.tsx')).toContain('PHOTOS[project.slug]');
    expect(read('app/work/[slug]/page.tsx')).toContain('PHOTOS[project.slug]');
  });
  it('say on the page that the screens are samples', () => {
    expect(read('app/work/[slug]/page.tsx')).toMatch(/sample screen/i);
    expect(read('app/page.tsx')).toMatch(/Demo screens show sample/);
    expect(read('app/work/page.tsx')).toMatch(/screens in the photos are samples/i);
  });
  it('no longer show the old demo screens with invented customers', () => {
    const all = JSON.stringify([live.HERO_SITES, live.ALSO_BUILT, live.LIBRARY, live.LEAKS]);
    for (const s of ['castor-chat', 'polaris-erp', 'sirius-iq', 'nexus-audit', 'capella-bi'])
      expect(all).not.toContain(`/work/products/${s}.webp`);
  });
  it('describe SiriusIQ the same way everywhere', () => {
    expect(JSON.stringify([live.ALSO_BUILT, live.LIBRARY])).not.toMatch(/workplace search/i);
  });
  it('keep team notes out of the Work page data', () => {
    expect(read('app/work/page.tsx')).toMatch(/placeholders: _/);
  });
});
