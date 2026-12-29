import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { GET as llmsFull } from '@/app/llms-full.txt/route';
import { GET as llms } from '@/app/llms.txt/route';
import * as live from '@/lib/content/live';
import { GROUP_LABEL } from '@/lib/content/ownership';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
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
  });

  it('has three groups: Business, Tech and Open source', () => {
    expect(GROUP_LABEL).toEqual({ client: 'Business', own: 'Tech', open: 'Open source' });
    for (const f of ['components/live/Deck.tsx', 'components/site/WorkFilter.tsx'])
      expect(read(f), f).toContain('GROUP_LABEL');
  });

  it('shows our own four on Home, agents first, each with a story to open', () => {
    const four = ['infragenie', 'career-guide', 'dm-growth-funnel', 'instaauto'];
    expect(live.LIBRARY.map((p) => p.slug)).toEqual(four);
    const own = WORK_PROJECTS.filter((p) => p.ownership === 'own').map((p) => p.slug);
    expect(own).toEqual(four);
    const stories = STORY_PROJECTS.map((p) => p.slug);
    for (const s of four) expect(stories).toContain(s);
    expect(read('app/page.tsx')).toContain('href={`/work/${p.slug}`}');
  });

  it('counts what we built, not the open-source tools', () => {
    expect(BUILT_COUNT).toBe(WORK_PROJECTS.filter((p) => p.ownership !== 'open').length);
    expect(live.COUNTS[0]?.value).toBe(BUILT_COUNT);
  });

  it('never says we made the open-source tools', async () => {
    const open = WORK_PROJECTS.filter((p) => p.ownership === 'open');
    expect(open).toHaveLength(8);
    const names = new RegExp(open.map((p) => p.name).join('|'));
    expect(JSON.stringify([live.HERO_SITES, live.LIBRARY, live.SHOWCASE])).not.toMatch(names);
    expect(JSON.stringify(SERVICE_PAGES)).not.toMatch(names);
    for (const p of open) {
      expect(p.metaDescription).not.toMatch(/product by|built by|made by/i);
      expect(OG_ALLOWLIST[p.slug]?.duration).not.toMatch(/made by/i);
    }
    for (const get of [llms, llmsFull]) {
      const text = await (await get()).text();
      expect(text).toContain('Open-source tools');
      const own = text.split(/^## .*Tech projects.*$/m)[1]?.split(/^## /m)[0] ?? '';
      expect(own).not.toMatch(names);
    }
  });

  it('puts no small tags on projects', () => {
    for (const c of live.SHOWCASE) expect(c).not.toHaveProperty('tag');
    for (const p of WORK_PROJECTS) expect(p).not.toHaveProperty('status');
    const shown = ['app/work/[slug]/page.tsx', 'app/services/[slug]/page.tsx'];
    shown.push('components/site/WorkRow.tsx', 'components/live/Deck.tsx');
    for (const f of shown)
      expect(read(f), f).not.toMatch(/OWNERSHIP_LABEL|Our product|lv-tag-hot|OwnershipTag/);
    expect(read('app/page.tsx')).not.toMatch(/\{p\.tag\}|Live client/);
  });

  it('keeps the phone cards in order when a group has more than three', () => {
    expect(read('app/live.css')).toMatch(/lv-hand-card:not\([^)]*\)[^{]*\{[^}]*visibility: hidden/);
    // The card takes its background from --deep, so Tech cards need one too.
    expect(read('components/live/Deck.tsx')).toMatch(/lookStyle\(p\.look\)/);
  });

  it('has no project stages left anywhere', () => {
    for (const f of [...files('app'), ...files('components'), ...files('lib')]) {
      if (f.includes('admin') || f.includes('seed-data')) continue;
      expect(read(f), f).not.toMatch(
        /\b(in design|idea stage|not built|WTFearB CRM|wtfearb-crm|built in-house)\b/i
      );
    }
  });

  it('keeps private clients private, and marks the screens as samples', () => {
    for (const slug of ['crm-funnel', 'foodleads']) {
      const p = STORY_PROJECTS.find((x) => x.slug === slug);
      expect(p?.links).toEqual({});
      expect(p?.result.join(' ')).toMatch(/not named/);
      for (const i of p?.images ?? []) expect(i.caption).toMatch(/sample data/i);
      expect(live.SHOWCASE.find((c) => c.href === `/work/${slug}`)?.note).toMatch(/sample data/i);
    }
  });

  it('sends the old addresses to the new ones', () => {
    const config = readFileSync(join(src, '../next.config.ts'), 'utf8');
    expect(config).toContain("source: '/work/wtfearb-crm', destination: '/work/crm-funnel'");
    expect(config).not.toContain('/work/dm-growth-funnel');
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
