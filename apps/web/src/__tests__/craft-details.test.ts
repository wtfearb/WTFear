import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { PILLARS } from '@/lib/content/home';
import { describe, expect, it } from 'vitest';

const root = path.resolve(__dirname, '..');
const pages = (readdirSync(root, { recursive: true }) as string[])
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => [f, readFileSync(path.join(root, f), 'utf8')] as const);

describe('craft details (falcon, 2026-12-28)', () => {
  it('puts the footer straight after <main> on every page, so the curtain can lift', () => {
    const withFooter = pages.filter(([, s]) => s.includes('<Footer />'));
    expect(withFooter.length).toBeGreaterThan(10);
    for (const [file, s] of withFooter) {
      expect(s, file).toMatch(/<\/main>\s*(\{\/\*.*?\*\/\}\s*)?<Footer \/>/s);
    }
  });

  it('keeps each proof card to a label, a title, a short outcome and one place to go', () => {
    for (const p of PILLARS) {
      expect(Object.keys(p).sort()).toEqual(['href', 'id', 'label', 'name', 'outcome']);
      expect(p.outcome.length).toBeLessThanOrEqual(76); // two lines in a third of the page
    }
  });
});
