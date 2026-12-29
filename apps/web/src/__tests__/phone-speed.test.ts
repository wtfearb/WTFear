import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LOOKS, type LookId, loopOf, phoneLoopOf } from '@/lib/content/looks';
import { OPENING } from '@/lib/opening';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '../..');
const read = (f: string) => readFileSync(join(root, 'src', f), 'utf8');

/** Runs the opening against a tiny stand-in page and a clock we move by hand. */
function play({ start = 0, seen = false, quiet = false, fonts = 'loaded' } = {}) {
  const classes = new Set(['lv-js', ...(seen ? ['lv-seen'] : [])]);
  const part = () => ({ textContent: '', style: {} as Record<string, string> });
  const parts: Record<string, ReturnType<typeof part>> = { b: part(), em: part(), i: part() };
  const sheet = {
    hidden: false,
    dataset: {} as Record<string, string>,
    querySelector: (s: string) => parts[s],
  };
  let next: ((t: number) => void) | null = null;
  const doc = {
    documentElement: {
      classList: { add: (c: string) => classes.add(c), contains: (c: string) => classes.has(c) },
    },
    querySelector: () => sheet,
    fonts: { status: fonts },
  };
  new Function(
    'document',
    'matchMedia',
    'performance',
    'requestAnimationFrame',
    'sessionStorage',
    'setTimeout',
    OPENING
  )(
    doc,
    () => ({ matches: quiet }),
    { now: () => start },
    (f: (t: number) => void) => {
      next = f;
    },
    { setItem: () => {} },
    () => 0
  );
  let took = 0;
  for (let t = start; next && t < start + 5000; t += 10) {
    const f = next as (t: number) => void;
    next = null;
    f(t);
    took = t - start;
  }
  return { took, sheet, parts, ready: classes.has('lv-ready') };
}

describe('the opening does not wait for the page script', () => {
  it('counts to 100, then lets the page show', () => {
    const p = play();
    expect(p.parts.b?.textContent).toBe('100');
    expect(p.ready).toBe(true);
    expect(p.sheet.dataset.out).toBe('');
    expect(p.took).toBeGreaterThanOrEqual(1000);
    expect(p.took).toBeLessThanOrEqual(1150);
  });

  it('is short for someone who has already waited on a slow line', () => {
    expect(play({ start: 3000 }).took).toBeLessThanOrEqual(420);
  });

  it('waits for late fonts, but never longer than the full count', () => {
    const p = play({ start: 3000, fonts: 'loading' });
    expect(p.took).toBeGreaterThan(1000);
    expect(p.took).toBeLessThanOrEqual(1150);
    expect(p.ready).toBe(true);
  });

  it('is skipped when it was seen, or when less motion is asked for', () => {
    for (const p of [play({ seen: true }), play({ quiet: true })]) {
      expect(p.took).toBe(0);
      expect(p.sheet.hidden).toBe(true);
      expect(p.ready).toBe(true);
    }
  });

  it('runs from the HTML, and the page script no longer holds it back', () => {
    const layout = read('app/layout.tsx');
    expect(layout).toContain('<script>{OPENING}</script>');
    expect(layout.indexOf('lv-pre')).toBeLessThan(layout.indexOf('<script>{OPENING}</script>'));
    expect(read('components/live/Motion.tsx')).not.toContain('lv-pre');
  });

  it('still shows everything if the page script never arrives', () => {
    expect(read('app/layout.tsx')).toContain("c.contains('lv-on')||c.remove('lv-js')");
    expect(read('components/live/Motion.tsx')).toContain("classList.add('lv-on')");
  });
});

describe('animations load late, and lighter on phones', () => {
  it('the page starts with the still picture', () => {
    const loop = read('components/live/Loop.tsx');
    expect(loop).toMatch(/src=\{stillOf\(id\)\}/);
    expect(loop).not.toMatch(/\ssrc=\{loopOf\(id\)\}/);
    expect(loop).toContain('data-loop=');
  });

  it('every animation has a phone size that weighs clearly less', () => {
    for (const id of Object.keys(LOOKS) as LookId[]) {
      const small = join(root, 'public', phoneLoopOf(id));
      expect(existsSync(small), small).toBe(true);
      expect(statSync(small).size).toBeLessThan(
        statSync(join(root, 'public', loopOf(id))).size * 0.75
      );
    }
  });
});
