import { readFileSync } from 'node:fs';
import path from 'node:path';
import { HeroPile } from '@/components/site/HeroPile';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

const css = readFileSync(path.resolve(__dirname, '../app/site.css'), 'utf8');
const pile = css.slice(css.indexOf('.pile-list {'), css.indexOf('.pile-card small'));
const rule = (sel: string): string => {
  const at = pile.indexOf(`${sel} {`);
  return at < 0 ? '' : pile.slice(at, pile.indexOf('}', at));
};

describe('Hero pile, stacked like a toast stack', () => {
  const html = renderToStaticMarkup(createElement(HeroPile));
  const count = (pos: string): number => html.split(`data-pos="${pos}"`).length - 1;

  it('has a front card, two behind, one leaving at the back and the rest waiting above', () => {
    expect([count('top'), count('under-1'), count('under-2')]).toEqual([1, 1, 1]);
    expect(count('gone')).toBe(1);
    expect(count('waiting')).toBe(2);
    expect(count('out')).toBe(0);
  });

  it('gives every card a soft shadow so the stack has depth, with square corners like the site', () => {
    expect(rule('.pile-card')).toContain('box-shadow: 0 10px 24px -16px rgba(10, 10, 12, 0.22)');
    expect(rule('.pile-card')).not.toContain('border-radius');
  });

  it('steps the cards behind 14px down and 5% smaller each, from the bottom edge, untilted', () => {
    expect(rule('.pile-slot')).toContain('transform-origin: 50% 100%');
    expect(rule('.pile-slot[data-pos="under-1"]')).toContain('translateY(14px) scale(0.95)');
    expect(rule('.pile-slot[data-pos="under-2"]')).toContain('translateY(28px) scale(0.9)');
    expect(pile).not.toContain('rotate(');
  });

  it('drops a new question from above onto the front, and fades the oldest out behind', () => {
    expect(rule('.pile-slot[data-pos="waiting"]')).toMatch(
      /translateY\(-20px\)[\s\S]*transition: none/
    );
    expect(rule('.pile-slot[data-pos="gone"]')).toMatch(/z-index: 0[\s\S]*opacity: 0/);
  });

  it('moves in 400ms with a plain ease, no bounce', () => {
    expect(rule('.pile-slot')).toContain('transition: transform 400ms ease, opacity 400ms ease');
    expect(pile).not.toContain('1.05)');
  });
});
