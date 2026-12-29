import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { BRAND_TAGLINE } from '@/lib/brand';
import { isName } from '@/lib/cased';
import { HOME_FAQ, PROCESS } from '@/lib/content/home';
import * as live from '@/lib/content/live';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { WORK_PROJECTS } from '@/lib/content/work';
import { OG_ALLOWLIST } from '@/lib/og/og-registry';
import { describe, expect, it } from 'vitest';

const SRC = resolve(__dirname, '..');
const read = (p: string) => readFileSync(join(SRC, p), 'utf8');
const files = (dir: string): string[] =>
  readdirSync(join(SRC, dir), { withFileTypes: true }).flatMap((f) =>
    f.isDirectory() ? files(`${dir}/${f.name}`) : [`${dir}/${f.name}`]
  );
const PAGES = [...files('app'), ...files('components')].filter(
  (f) => f.endsWith('.tsx') && !f.includes('/admin/')
);
const css = () => read('app/live.css') + read('app/site.css') + read('app/world.css');

/** The rest of the site check of 2026-12-29 (audit report codes in the names). */
describe('layout', () => {
  it('B4: with a phone held sideways the bar waits for the first scroll', () => {
    expect(read('components/layout/Footer.tsx')).toContain('data-wait');
    expect(read('components/live/Motion.tsx')).toContain("'data-wait'");
    expect(read('app/live.css')).toMatch(/\.lv-js \.lv-dock\[data-wait\]/);
  });

  it('B5: the client story uses pictures without scrollbars', () => {
    const story = WORK_PROJECTS.find((p) => p.slug === 'bangaru-vakili');
    expect(story?.images).toHaveLength(3);
    for (const i of story?.images ?? []) {
      expect(i.src).not.toContain('menu-');
      expect(existsSync(join(SRC, '../public', i.src))).toBe(true);
    }
  });

  it('B6: every card on the shelf opens its own row', () => {
    const slugs = WORK_PROJECTS.map((p) => p.slug);
    for (const p of live.LIBRARY) expect(slugs).toContain(p.slug);
    expect(read('app/page.tsx')).toContain('href={`/work#${p.slug}`}');
  });

  it('B8: a page closes once', () => {
    expect(read('components/layout/Footer.tsx')).not.toContain('lv-last');
  });

  it('B9: every line of the code window fits a small phone', () => {
    for (const l of live.TERMINAL) expect(l.length, l).toBeLessThanOrEqual(32);
  });

  it('M3: dark sections are rounded sheets on every inner page', () => {
    for (const f of ['app/process/page.tsx', 'app/about/page.tsx', 'components/home/People.tsx']) {
      expect(read(f), f).not.toMatch(/className="lv-(hot|dark) lv-sec/);
    }
    expect(read('app/live.css')).toMatch(/main:not\(\.home\) > \.lv-side/);
  });

  it('M10: no text under 12 pixels', () => {
    const small = [
      ...css().matchAll(/font(?:-size)?:[^;{}]*?(?<![\d.])0?\.([0-6]\d*|7(?:[0-4]\d*)?)rem/g),
    ];
    expect(small.map((m) => m[0])).toEqual([]);
    for (const m of css().matchAll(/font(?:-size)?:[^;{}]*?(?<![\d.])(\d+(?:\.\d+)?)px/g)) {
      expect(Number(m[1]), m[0]).toBeGreaterThanOrEqual(12);
    }
  });
});

describe('one system', () => {
  it('M2: every button comes from the same set', () => {
    const button = read('components/site/DiscussButton.tsx');
    expect(button).toContain('lv-btn-hot');
    expect(button).not.toMatch(/`btn |'btn/);
    expect(read('components/layout/Header.tsx')).not.toContain('lv-btn lv-btn-ink');
  });

  it('M9: the diagonal arrow only marks links that leave the site', () => {
    for (const f of PAGES) {
      const text = read(f);
      for (const m of text.matchAll(/↗/g)) {
        const before = text.slice(0, m.index);
        const open = Math.max(before.lastIndexOf('<a'), before.lastIndexOf('<Link'));
        const tag = text.slice(open, m.index);
        expect(tag, `${f}: ${tag.slice(0, 90)}`).toMatch(/^<a[\s\S]*(_blank|c\.external)/);
      }
    }
  });

  it('M5: people read "Solutions" everywhere', () => {
    expect(read('app/services/page.tsx')).not.toMatch(
      /Service details|title: 'Services|Each service/
    );
    expect(read('app/page.tsx')).not.toMatch(/Services at a glance|What we do/);
    expect(read('components/live/Explorer.tsx')).not.toContain('What we do');
  });

  it('M6: names keep their own capitals inside headings', () => {
    for (const w of ['WTFearB', 'CastorChat', 'MVPs', 'SaaS']) expect(isName(w), w).toBe(true);
    for (const w of ['Work', 'CRM', 'business', 'AI']) expect(isName(w), w).toBe(false);
    expect(read('components/live/Lines.tsx')).toContain('cased(');
    const shown = JSON.stringify([WORK_PROJECTS, SERVICE_PAGES, live, OG_ALLOWLIST]);
    expect(shown).not.toMatch(/INSTAAUTO|Saas\b/);
  });

  it('M7: one line about us', () => {
    expect(BRAND_TAGLINE).toBe('Make your what if work.');
    expect(OG_ALLOWLIST.home?.title).toBe('Make your what if work');
    expect(read('lib/email/mailer.ts')).not.toContain('What If');
  });
});

describe('words', () => {
  const home = read('app/page.tsx') + read('lib/content/live.ts');
  const process = JSON.stringify(PROCESS);

  it('W4, W5, W6: the numbers add up', () => {
    expect(live.DIRECT.title).toBe('screens, one system. No middleman.');
    expect(home).toContain('The biggest single loss is before the first reply');
    expect(home).not.toMatch(/Ten systems/);
    expect(home).toContain('in design.');
  });

  it('W8: a live link every week, never just "demos"', () => {
    expect(JSON.stringify(SERVICE_PAGES)).not.toMatch(/working demos|regular demos/);
  });

  it('W9: solution pages speak to owners', () => {
    expect(JSON.stringify(SERVICE_PAGES)).not.toMatch(
      /[Rr]epository|run notes|confidence|grounding|CTOs|role-based|end-to-end tests/
    );
  });

  it('W10: says the client is a restaurant', () => {
    expect(home + JSON.stringify(HOME_FAQ)).not.toContain('family business in Nalgonda');
  });

  it('W11: the Google title says what we make and for whom', () => {
    const title = read('app/layout.tsx').match(/SITE_TITLE = '([^']+)'/)?.[1] ?? '';
    expect(title).toMatch(/^WTFearB: .*AI Automation for Business$/);
    expect(title.length).toBeLessThanOrEqual(60);
  });

  it('W12, W13: Process is easy to read and promises things in the right order', () => {
    expect(process).not.toContain('deliver faster');
    expect(PROCESS.stages[1]?.gets).toBe('A written plan and price');
    expect(PROCESS.stages[2]?.gets).toBe('Visible progress');
  });

  it('W14: blueprints do not claim to be built', () => {
    const all = [...PAGES, ...files('lib'), ...files('app').filter((f) => f.endsWith('.ts'))];
    for (const f of all) expect(read(f), f).not.toMatch(/designs[^.]*built and tested in-house/);
  });
});

describe('Home is shorter', () => {
  const home = read('app/page.tsx');
  it('R1 to R4, R6: nothing is told twice, and sections have no numbers', () => {
    expect(home).not.toMatch(/lv-also|lv-trio|StackGrid|How do you start|GLANCE\.start/);
    expect(home).not.toMatch(/\(0\d\)|\(1\d\)/);
  });
  it('R5: the price sentence is said once on Process and on comparisons', () => {
    expect(read('lib/content/home.ts').match(/priced (by|on) its/g)).toHaveLength(1);
    expect(read('app/compare/[slug]/page.tsx')).not.toContain('priced by its scope');
  });
  it('comparisons can be found from every page', () => {
    expect(read('components/layout/Footer.tsx')).toContain("'/compare'");
  });
});
