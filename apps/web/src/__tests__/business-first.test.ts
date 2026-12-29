import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FLOWS } from '@/lib/content/flows';
import * as home from '@/lib/content/home';
import * as live from '@/lib/content/live';
import { LOOKS, loopOf, stillOf } from '@/lib/content/looks';
import { STORY_PROJECTS } from '@/lib/content/work';
import { describe, expect, it } from 'vitest';

const src = join(__dirname, '..');
const read = (p: string) => readFileSync(join(src, p), 'utf8');
const pub = (p: string) => existsSync(join(src, '../public', p));

describe('pictures', () => {
  it('has every picture it names', () => {
    for (const s of [
      ...live.HERO_SITES.map((h) => h.src),
      ...live.HERO_BADGES,
      ...live.LEAKS.map((l) => l.screen),
    ])
      expect(pub(s), s).toBe(true);
  });
});

describe('Home is about the business, not food', () => {
  it('shows no dishes or menus', () => {
    expect(read('app/page.tsx')).not.toMatch(/dish|menu/i);
    expect(JSON.stringify([live.HERO_SITES, live.HERO_BADGES, live.SHOWCASE])).not.toMatch(
      /dish|live-en|live-te|phone-en|phone-te/
    );
    expect(live.REPORTS.map((r) => r.keyword)).not.toContain('MENU');
  });
  it('goes from understanding, to the numbers, to the solution', () => {
    expect(read('app/page.tsx')).toContain('<Insight />');
    for (const l of live.LEAKS) {
      expect(l.signs.length).toBeGreaterThan(1);
      expect(l.bars.length).toBeGreaterThan(2);
      expect(l.build).toBeTruthy();
    }
    expect(read('components/live/Insight.tsx')).toMatch(/example data/i);
    expect(home.HERO.offer).toMatch(/numbers/);
  });
});

describe('the real logo', () => {
  it('is drawn from the brand file wherever the name stands alone', () => {
    expect(read('components/layout/Header.tsx')).not.toMatch(/WTFear<b>/);
    expect(read('components/layout/Footer.tsx')).toContain('LOGO_PARTS');
    expect(read('app/layout.tsx')).toContain('<LogoSprite />');
  });
});

describe('every page in the live look', () => {
  it.each([
    'app/contact/page.tsx',
    'app/blueprints/page.tsx',
    'app/blueprints/[slug]/page.tsx',
    'app/insights/page.tsx',
    'app/insights/[slug]/page.tsx',
    'app/compare/page.tsx',
    'app/compare/[slug]/page.tsx',
    'app/services/[slug]/page.tsx',
    'app/work/[slug]/page.tsx',
    'components/site/LegalPage.tsx',
    'app/not-found.tsx',
  ])('%s has no older parts left', (f) => {
    expect(read(f)).toMatch(/className="[^"]*lv-/);
    expect(read(f)).not.toMatch(/display-(xl|lg|md)|page-head|prose-body|max-w-7xl|arcs-behind/);
  });
});

describe('moving diagrams (falcon, 2026-12-28)', () => {
  it('only joins steps that exist, and never backwards', () => {
    for (const [name, f] of Object.entries(FLOWS)) {
      const col = new Map(f.nodes.map((n) => [n.id, n.col]));
      for (const [a, b] of f.links) {
        expect(col.has(a) && col.has(b), `${name}: ${a} to ${b}`).toBe(true);
        expect(col.get(b) ?? 0).toBeGreaterThanOrEqual(col.get(a) ?? 0);
      }
      expect(f.alt.length).toBeGreaterThan(60);
    }
  });
  it('gives every shown project its own moving picture and colours', () => {
    const looks = live.SHOWCASE.map((c) => c.look);
    expect(new Set(looks).size).toBe(looks.length);
    expect(new Set(looks.map((l) => LOOKS[l].main)).size).toBe(looks.length);
    for (const l of looks)
      for (const f of [loopOf(l), stillOf(l)])
        expect(existsSync(join(process.cwd(), 'public', f)), f).toBe(true);
    expect(STORY_PROJECTS.every((p) => p.look)).toBe(true);
    // The still is the default; the script leaves it alone when less motion is asked for.
    expect(read('components/live/Loop.tsx')).toContain('src={stillOf(id)}');
    expect(read('components/live/Motion.tsx')).toContain('if (quiet || saver');
  });
  it('stands still when the visitor asks for less movement', () => {
    const css = read('app/live.css');
    const rule = css.indexOf('animation: lv-node');
    const gate = css.lastIndexOf('@media (prefers-reduced-motion: no-preference)', rule);
    expect(gate).toBeGreaterThan(-1);
    expect(css.slice(gate, rule)).not.toMatch(/\n}/);
  });
});

describe('hero and learning cards (falcon, 2026-12-28)', () => {
  it('puts changing websites at the top and the badges at the bottom right', () => {
    const home = read('app/page.tsx');
    const [sites, title, badges] = ['<HeroSites', '<h1', 'lv-badges'].map((x) => home.indexOf(x));
    expect(sites).toBeGreaterThan(-1);
    expect(badges).toBeGreaterThan(title ?? 0);
    expect(badges).toBeLessThan(home.indexOf('lv-rail'));
    expect(home).not.toMatch(/lv-faces|HeroChip|lv-seal/);
    expect(live.HERO_SITES.length).toBeGreaterThanOrEqual(5);
  });
  it('says what each problem costs, from its own example numbers', () => {
    for (const l of live.LEAKS) {
      const n = l.bars.map(([, v]) => v);
      const [a = 0, b = 0, c = 0] = n;
      expect([100 - a, b + c, a], l.name).toContain(l.gap[0]);
      expect(l.from).toHaveLength(3);
      expect(l.ask).toMatch(/\?$/);
    }
  });
});
