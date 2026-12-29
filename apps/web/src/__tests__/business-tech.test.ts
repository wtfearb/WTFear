import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import * as live from '@/lib/content/live';
import { GROUP_LABEL } from '@/lib/content/ownership';
import { BUILT_COUNT, STORY_PROJECTS, WORK_PROJECTS } from '@/lib/content/work';
import { OG_ALLOWLIST } from '@/lib/og/og-registry';
import { describe, expect, it } from 'vitest';

const src = join(__dirname, '..');
const read = (p: string) => readFileSync(join(src, p), 'utf8');
const files = (dir: string): string[] =>
  readdirSync(join(src, dir), { withFileTypes: true }).flatMap((f) =>
    f.isDirectory() ? files(`${dir}/${f.name}`) : /\.tsx?$/.test(f.name) ? [`${dir}/${f.name}`] : []
  );

describe('Business and Tech (falcon, 2026-12-29)', () => {
  it('lists the three client projects first, in the agreed order', () => {
    const three = ['crm-funnel', 'foodleads', 'bangaru-vakili'];
    const client = WORK_PROJECTS.filter((p) => p.ownership === 'client').map((p) => p.slug);
    expect(client).toEqual(three);
    expect(WORK_PROJECTS.slice(0, 3).map((p) => p.slug)).toEqual(three);
    expect(live.SHOWCASE.map((c) => c.name)).toEqual(['CRM Funnel', 'FoodLeads', 'Bangaru Vakili']);
    for (const c of live.SHOWCASE) expect(c.kind).toMatch(/^Client work/);
  });

  it('calls the groups Business and Tech, on the phone cards and in the list', () => {
    expect(GROUP_LABEL).toEqual({ client: 'Business', own: 'Tech' });
    for (const f of ['components/live/Deck.tsx', 'components/site/WorkFilter.tsx'])
      expect(read(f), f).toContain('GROUP_LABEL');
  });

  it('shows only the best of our own on Home, and counts everything that is listed', () => {
    expect(live.LIBRARY).toHaveLength(6);
    const own = WORK_PROJECTS.filter((p) => p.ownership === 'own').map((p) => p.name);
    for (const p of live.LIBRARY) expect(own).toContain(p.name);
    expect(BUILT_COUNT).toBe(WORK_PROJECTS.length);
    expect(live.COUNTS[0]?.value).toBe(BUILT_COUNT);
  });

  it('keeps the phone cards in order when a group has more than three', () => {
    expect(read('app/live.css')).toMatch(/lv-hand-card:not\([^)]*\)[^{]*\{[^}]*visibility: hidden/);
    // The card takes its background from --deep, so Tech cards need one too.
    expect(read('components/live/Deck.tsx')).toContain("'--deep'");
  });

  it('has no project stages left anywhere', () => {
    for (const f of [...files('app'), ...files('components'), ...files('lib')]) {
      if (f.includes('admin') || f.includes('seed-data')) continue;
      expect(read(f), f).not.toMatch(
        /\b(in design|idea stage|not built|WTFearB CRM|wtfearb-crm|dm-growth-funnel)\b/i
      );
    }
  });

  it('keeps private clients private, and marks the screens as samples', () => {
    for (const slug of ['crm-funnel', 'foodleads']) {
      const p = STORY_PROJECTS.find((x) => x.slug === slug);
      expect(p?.status).toBe('Live for a client');
      expect(p?.links).toEqual({});
      expect(p?.result.join(' ')).toMatch(/not named/);
      for (const i of p?.images ?? []) expect(i.caption).toMatch(/sample data/i);
      expect(live.SHOWCASE.find((c) => c.href === `/work/${slug}`)?.note).toMatch(/sample data/i);
      expect(OG_ALLOWLIST[slug]?.badge).toContain('Client work');
    }
  });

  it('sends the old addresses to the new ones', () => {
    const config = readFileSync(join(src, '../next.config.ts'), 'utf8');
    expect(config).toContain("source: '/work/wtfearb-crm', destination: '/work/crm-funnel'");
    expect(config).toContain("source: '/work/dm-growth-funnel', destination: '/work'");
    expect(existsSync(join(src, '../public/work/photos/crm-funnel.webp'))).toBe(true);
  });
});

describe('who you work with', () => {
  it('is the three names and one sentence, no cards', () => {
    const people = read('components/home/People.tsx');
    expect(people).toContain('lv-names');
    expect(people).not.toMatch(/lv-three|f\.role|Founder</);
    expect(people).toMatch(/understand your problem/);
    expect(people).toMatch(/grow/);
    expect(people).toMatch(/scale/);
  });
});
