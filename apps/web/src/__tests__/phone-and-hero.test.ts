import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { BAND_BUSINESS, BAND_TECH } from '@/lib/content/live';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(join(__dirname, '..', p), 'utf8');
const css = ['app/live.css', 'app/world.css', 'app/site.css', 'app/globals.css'].map(read);

describe('hero (falcon, 2026-12-28)', () => {
  const home = read('app/page.tsx');
  it('opens on the headline, with no small line above it (falcon, 2026-12-29)', () => {
    expect(home).not.toMatch(/HERO_LABEL|lv-hero-head/);
  });
  it('has no pause button', () => {
    expect(home).not.toContain('StillButton');
    expect(css.join()).not.toContain('lv-still');
  });
  it('crosses one business band with one tech band', () => {
    expect(home).toContain('words={BAND_BUSINESS}');
    expect(home).toContain('words={BAND_TECH}');
    expect(BAND_BUSINESS.filter((w) => BAND_TECH.includes(w))).toEqual([]);
  });
});

describe('section titles stand alone (falcon, 2026-12-29)', () => {
  const files = (dir: string): string[] =>
    readdirSync(join(__dirname, '..', dir), { withFileTypes: true }).flatMap((f) =>
      f.isDirectory() ? files(`${dir}/${f.name}`) : [`${dir}/${f.name}`]
    );
  it('has no small label above a title on any page', () => {
    for (const f of [...files('app'), ...files('components')]) {
      // The three numbered cards keep theirs: they carry "Example data" and "Sample screen".
      if (!f.endsWith('.tsx') || /admin|Insight/.test(f)) continue;
      expect(read(f), f).not.toMatch(
        /className="lv-label"[^>]*>(?:(?!<\/p>)[\s\S])*<\/p>\s*<(Lines|h1|h2|h3|Manifesto)\b/
      );
    }
  });
});

describe('skip link', () => {
  // Next.js focuses the first element of a new page. A link there would pop up after every tap.
  it('is not the first element of a page, and shows for the keyboard only', () => {
    expect(read('components/layout/Header.tsx')).toMatch(
      /<div className="skip-box">\s*<a href="#main-content"/
    );
    expect(css.join()).not.toMatch(/\.skip:focus\s*\{/);
  });
});

describe('on a phone', () => {
  it('fills the screen to its edges and never blocks zoom', () => {
    const layout = read('app/layout.tsx');
    expect(layout).toContain("viewportFit: 'cover'");
    expect(layout).not.toMatch(/userScalable|maximumScale/);
  });
  it('keeps every hover style behind a real pointer', () => {
    for (const sheet of css) {
      let depth = 0;
      let gate = 0;
      for (const line of sheet.split('\n')) {
        if (/@media.*hover: hover/.test(line)) gate = depth + 1;
        else if (/:hover/.test(line) && !gate) throw new Error(`ungated hover: ${line.trim()}`);
        depth += (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length;
        if (depth < gate) gate = 0;
      }
    }
  });
});

describe('bugs found in the 2026-12-28 audit', () => {
  it('keeps the bar readable on dark sections when the visitor asks for less motion', () => {
    const motion = read('components/live/Motion.tsx');
    expect(motion).toContain('follow(quiet)');
    expect(motion).not.toMatch(/if \(quiet\) return \(\) => eye\.disconnect/);
  });
  it('sends unknown blueprints straight to the 404 page', () => {
    expect(read('app/blueprints/[slug]/page.tsx')).toContain('export const dynamicParams = false');
  });
});
