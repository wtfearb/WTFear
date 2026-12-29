import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { GET as llmsFull } from '@/app/llms-full.txt/route';
import { GET as llms } from '@/app/llms.txt/route';
import { HOME_FAQ, PROCESS } from '@/lib/content/home';
import { GLANCE, STAGES } from '@/lib/content/live';
import { HOW_WE_WORK, SERVICE_PAGES } from '@/lib/content/service-pages';
import { WORK_METHOD, WORK_PROJECTS } from '@/lib/content/work';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(resolve(__dirname, '..', p), 'utf8');
const STEPS = ['Discover', 'Plan', 'Build', 'Launch', 'Maintain'];

/** The five fixes falcon asked for after the site check of 2026-12-29. */
describe('W1: no link to a demo that shows invented customers', () => {
  it('keeps the product demos off the work list and the solution pages', () => {
    const shown = [
      ...WORK_PROJECTS.map((p) => p.links.live),
      ...SERVICE_PAGES.flatMap((p) => p.ownProducts.map((o) => o.demoUrl)),
    ].filter((u): u is string => Boolean(u));
    expect(shown.filter((u) => u.includes('vercel.app'))).toEqual([]);
    expect(shown).toContain('https://order.bangaruvakili.in');
  });

  it('keeps them out of the files AI tools read', async () => {
    expect(await (await llms()).text()).not.toContain('vercel.app');
    expect(await (await llmsFull()).text()).not.toContain('vercel.app');
  });

  it('does not call a project a live demo when there is no link to try', () => {
    for (const p of WORK_PROJECTS) {
      if (!p.links.live) expect(p.status, p.slug).not.toBe('Live demo');
    }
  });
});

describe('M1: one set of project steps', () => {
  it('uses the same five names, in the same order, everywhere', () => {
    expect(STAGES.map((s) => s.name)).toEqual(STEPS);
    expect(PROCESS.stages.map((s) => s.name)).toEqual(STEPS);
    expect(HOW_WE_WORK.map((s) => s.step)).toEqual(STEPS);
    expect(WORK_METHOD.map((s) => s.title)).toEqual(STEPS);
    expect(GLANCE.start.map(([name]) => name.replace('.', ''))).toEqual(STEPS);
    expect(read('app/services/[slug]/page.tsx')).not.toContain('four steps');
  });

  it('names them the same way for AI tools', async () => {
    const text = await (await llms()).text();
    STEPS.forEach((s, i) => expect(text).toContain(`${i + 1}. ${s}: `));
  });
});

describe('W2: who owns it', () => {
  it('starts with "You do"', () => {
    const answers = [...HOME_FAQ, ...SERVICE_PAGES.flatMap((p) => p.faq)]
      .filter((f) => /^who owns/i.test(f.question))
      .map((f) => f.answer);
    expect(answers.length).toBeGreaterThan(4);
    for (const a of answers) expect(a).toMatch(/^You do\. /);
  });
});

describe('B3: the words around the popup match the popup', () => {
  it('asks for a number, and never tells people to pick a topic first', () => {
    const contact = read('app/contact/page.tsx');
    expect(contact).toContain('Leave a number');
    expect(contact).not.toContain('Start writing');
    const words = [
      read('app/services/page.tsx'),
      ...SERVICE_PAGES.flatMap((p) => p.faq.map((f) => f.answer)),
    ].join(' ');
    expect(words).not.toMatch(/in the popup|and choose technical support/);
  });
});

describe('B1 and B2: the first screen', () => {
  it('opens the phone cards on what is running, and preloads that same card', () => {
    const deck = read('components/live/Deck.tsx');
    expect(deck.indexOf("name: 'Running'")).toBeLessThan(deck.indexOf("name: 'In design'"));
    expect(read('app/page.tsx')).toContain("c.stage === 'running'");
  });

  it('keeps the round buttons inside the page margin on laptops', () => {
    expect(read('app/live.css')).toMatch(/--dock: clamp\(34px, calc\(var\(--gut\) - 2px\), 44px\)/);
  });
});
