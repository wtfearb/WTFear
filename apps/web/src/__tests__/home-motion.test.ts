import { readFileSync } from 'node:fs';
import path from 'node:path';
import { FearName } from '@/components/site/FearName';
import { HeroPile } from '@/components/site/HeroPile';
import { ProblemRows } from '@/components/site/ProblemRows';
import { HERO_QUESTIONS, PROBLEMS, TURN } from '@/lib/content/home';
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

describe('FearName', () => {
  const html = renderToStaticMarkup(createElement(FearName));

  it('renders the name and the three fears, struck', () => {
    for (const w of ['What', 'The', 'Fear', 'Brains.']) expect(html).toContain(w);
    expect(TURN.fears).toEqual(['too technical', 'too expensive', 'too risky']);
    expect(html.match(/<s class="fear-x"/g)).toHaveLength(3);
  });

  it('never strikes the word Fear', () => {
    expect(html).not.toMatch(/<s(\s[^>]*)?>Fear</);
  });

  it('ships in its end state without JavaScript', () => {
    expect(html).not.toContain('data-play');
  });
});

describe('ProblemRows', () => {
  const html = renderToStaticMarkup(createElement(ProblemRows));

  it('renders all six problems with their solutions and links', () => {
    expect(PROBLEMS.tiles).toHaveLength(6);
    expect(html.match(/class="prow"/g)).toHaveLength(6);
    for (const t of PROBLEMS.tiles) {
      expect(html).toContain(t.solution.replace(/'/g, '&#x27;'));
      expect(html).toContain(`href="${t.href}"`);
    }
  });

  it('ships in its end state without JavaScript', () => {
    expect(html).not.toContain('data-play');
  });
});
