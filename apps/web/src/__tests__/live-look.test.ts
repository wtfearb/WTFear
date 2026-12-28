import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { KIND_WORDS, LIBRARY, SHOWCASE, showSamples, visibleKindWords } from '@/lib/content/live';
import { WORK_PROJECTS } from '@/lib/content/work';
import { describe, expect, it } from 'vitest';

const src = join(__dirname, '..');
const read = (p: string) => readFileSync(join(src, p), 'utf8');

describe('sample content', () => {
  it('never reaches the public site', () => {
    expect(showSamples('production')).toBe(false);
    expect(visibleKindWords('production').some((k) => k.sample)).toBe(false);
  });
  it('is marked as a sample wherever it is shown', () => {
    expect(visibleKindWords('preview').length).toBeGreaterThan(0);
    for (const k of KIND_WORDS) if (k.sample) expect(k.name).toBe('Client name');
    expect(read('app/page.tsx')).toContain('Sample, to replace');
    expect(read('components/live/Report.tsx')).toMatch(/example data/i);
  });
});

describe('work shown on Home', () => {
  it('says who each project belongs to', () => {
    for (const c of SHOWCASE) expect(c.kind).toMatch(/^(Client work|Our product|Built in-house)/);
  });
  it('lists only products that exist on the Work page', () => {
    const known = WORK_PROJECTS.map((p) => p.name);
    for (const p of LIBRARY) expect(known).toContain(p.name);
  });
});

describe('movement', () => {
  const motion = read('components/live/Motion.tsx');
  it('stands down when the visitor asks for less of it', () => {
    expect(motion).toContain('prefers-reduced-motion');
    expect(read('app/live.css')).toContain('prefers-reduced-motion: reduce');
  });
  it('uses no animation library', () => {
    for (const f of readdirSync(join(src, 'components/live')))
      expect(read(`components/live/${f}`)).not.toMatch(
        /from '(gsap|three|framer-motion|motion|lenis)/
      );
  });
});
