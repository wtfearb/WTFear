import { readFileSync } from 'node:fs';
import path from 'node:path';
import { HeroPile } from '@/components/site/HeroPile';
import { HERO_QUESTIONS } from '@/lib/content/home';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

const css = readFileSync(path.resolve(__dirname, '../app/site.css'), 'utf8');

describe('HeroPile', () => {
  it('server-renders every question, answer and link', () => {
    const html = renderToStaticMarkup(createElement(HeroPile));
    for (const q of HERO_QUESTIONS) {
      expect(html).toContain(q.question);
      expect(html).toContain(q.answer.replace(/'/g, '&#x27;'));
      expect(html).toContain(`href="${q.href}"`);
    }
    expect(html.match(/class="pile-card"/g)).toHaveLength(4);
  });

  it('only the restaurant answer claims a finished result', () => {
    const done = HERO_QUESTIONS.filter((q) => q.answer.startsWith('Done for'));
    expect(done.map((q) => q.href)).toEqual(['/work/bangaru-vakili']);
  });

  it('shows the end state for reduced motion and hides the 4th card on phones', () => {
    expect(css).toMatch(
      /prefers-reduced-motion: reduce\)[\s\S]*?\.pile[^{]*\{[^}]*animation: none/
    );
    expect(css).toMatch(
      /max-width: 767px\)[\s\S]*?\.pile-slot:nth-child\(4\)\s*\{[^}]*display: none/
    );
  });
});
