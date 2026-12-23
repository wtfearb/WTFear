import { readFileSync } from 'node:fs';
import path from 'node:path';
import { FearName } from '@/components/site/FearName';
import { HeroPile } from '@/components/site/HeroPile';
import { ProblemRows } from '@/components/site/ProblemRows';
import { BRAND_FULL_NAME } from '@/lib/brand';
import { HERO_QUESTIONS, PROBLEMS, TURN } from '@/lib/content/home';
import { iconSvg } from '@/lib/illus';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

const css = readFileSync(path.resolve(__dirname, '../app/site.css'), 'utf8').replace(/\r\n/g, '\n');

/** The @media block that contains position `at`, braces balanced. */
function blockAfter(at: number, src: string): string {
  expect(at).toBeGreaterThan(-1);
  const start = src.lastIndexOf('@media', at);
  let depth = 0;
  for (let k = src.indexOf('{', start); k < src.length; k++) {
    if (src[k] === '{') depth++;
    if (src[k] === '}' && --depth === 0) return src.slice(start, k + 1);
  }
  return src.slice(start);
}

describe('HeroPile', () => {
  const html = renderToStaticMarkup(createElement(HeroPile));

  it('server-renders all six questions, answers and links', () => {
    expect(HERO_QUESTIONS).toHaveLength(6);
    for (const q of HERO_QUESTIONS) {
      expect(html).toContain(q.question);
      expect(html).toContain(q.answer.replace(/'/g, '&#x27;'));
      expect(html).toContain(`href="${q.href}"`);
    }
    expect(html.match(/class="pile-card"/g)).toHaveLength(6);
  });

  it('starts with one card on top of the pile and a pause control', () => {
    expect(html.match(/data-pos="top"/g)).toHaveLength(1);
    expect(html).toMatch(/<button[^>]*>Pause<\/button>/);
    expect(html).toContain('Next question');
  });

  it('only the restaurant answer claims a finished result', () => {
    const done = HERO_QUESTIONS.filter((q) => q.answer.startsWith('Done for'));
    expect(done.map((q) => q.href)).toEqual(['/work/bangaru-vakili']);
  });

  it('stacks every card in one spot, so six questions take one card of height', () => {
    expect(css).toMatch(/\.pile-slot\s*\{[^}]*grid-area: 1 \/ 1/);
    const reduced = blockAfter(css.indexOf('.pile-slot {\n    transition: none'), css);
    expect(reduced).toMatch(/prefers-reduced-motion/);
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

  it('reads as the brand name to crawlers and screen readers', () => {
    const h2 = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? '';
    const spoken = h2
      .replace(/<span class="fear-list" aria-hidden="true">[\s\S]*?<\/span>/, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    expect(spoken).toBe(`${BRAND_FULL_NAME}.`);
  });

  it('never re-hides seen content on a timer', () => {
    expect(css).not.toMatch(/play-settle 0s 3s/);
  });
});

describe('ProblemRows', () => {
  const html = renderToStaticMarkup(createElement(ProblemRows));

  it('renders all six problems with their solutions and links', () => {
    expect(PROBLEMS.tiles).toHaveLength(6);
    expect(html.match(/class="prow"/g)).toHaveLength(6);
    expect(html.match(/<h3/g)).toHaveLength(6);
    for (const t of PROBLEMS.tiles) {
      expect(html).toContain(t.solution.replace(/'/g, '&#x27;'));
      expect(html).toContain(`href="${t.href}"`);
    }
  });

  it('ships in its end state without JavaScript', () => {
    expect(html).not.toContain('data-play');
  });
});

describe('Process stage icons', () => {
  it('tag the part of each drawing that moves', () => {
    expect(iconSvg('discover')).toContain('class="m-lens"');
    expect(iconSvg('scope')).toContain('class="m-write"');
    expect(iconSvg('build')).toContain('class="m-left"');
    expect(iconSvg('launch')).toContain('class="m-rise"');
    expect(iconSvg('maintain')).toContain('class="m-turn"');
  });

  it('play in relay, one stage after another, and stop for reduced motion', () => {
    expect(css).toMatch(/\.stage:nth-child\(5\)\s*\{[^}]*--relay: 4/);
    const reduced = blockAfter(css.lastIndexOf('.m-rise, .m-turn)'), css);
    expect(reduced).toMatch(/prefers-reduced-motion/);
    expect(reduced).toMatch(/animation: none/);
  });
});
