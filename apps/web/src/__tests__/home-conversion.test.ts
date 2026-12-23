import { readFileSync } from 'node:fs';
import path from 'node:path';
import { DISCUSS_REPLY_TIME } from '@/lib/content/discuss';
import { HERO } from '@/lib/content/home';
import { describe, expect, it } from 'vitest';

const read = (p: string): string => readFileSync(path.resolve(__dirname, p), 'utf8');
const page = read('../app/page.tsx');
const css = read('../app/site.css');

describe('Home: red-team round 2 fixes', () => {
  it('says the offer plainly and puts the reply promise by the button', () => {
    expect(HERO.offer).toMatch(/^Digital and tech services that help businesses/);
    expect(HERO.reply).toContain(DISCUSS_REPLY_TIME);
    expect(page).toContain('{HERO.offer}');
  });

  it('shows the restaurant flow as steps, not tabs that do nothing', () => {
    expect(page).not.toMatch(/f === 'Kitchen'/);
    expect(css).toMatch(/\.flowline li:not\(:last-child\)::after\s*\{[^}]*content: "→"/);
  });

  it('lists the six services without the heavy card extras or the repeated box', () => {
    expect(page).toContain('className="cap-list"');
    expect(page).not.toContain('className="scope"');
    expect(page).not.toContain('cap-thumb');
  });

  it('keeps section notes in the reading font, without the boxed code style', () => {
    const last = css.indexOf('.side-note {', css.indexOf('red team round 2'));
    expect(css.slice(last, css.indexOf('}', last))).toMatch(/border: 0/);
    expect(css.slice(last, css.indexOf('}', last))).toMatch(/var\(--sans\)/);
  });

  it('shows the ways to work together as rows', () => {
    expect(page).toContain('className="engage-rows"');
  });
});
