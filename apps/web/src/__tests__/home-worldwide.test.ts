import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BRAND_REACH } from '@/lib/brand';
import { HERO, HOME_FAQ } from '@/lib/content/home';
import * as live from '@/lib/content/live';
import { OG_ALLOWLIST } from '@/lib/og/og-registry';
import { describe, expect, it } from 'vitest';

const read = (p: string) => readFileSync(join(__dirname, '..', p), 'utf8');

/** falcon, 2026-12-29: "in the home page remove hyderabad we work globally". */
describe('Home speaks to businesses worldwide', () => {
  it('never names the city in anything Home shows or sends to Google', () => {
    const home = OG_ALLOWLIST.home;
    const shown = JSON.stringify([HERO, HOME_FAQ, live, home, BRAND_REACH]);
    const files = [
      'app/page.tsx',
      'app/layout.tsx',
      'components/layout/Footer.tsx',
      'components/layout/Header.tsx',
    ].map(read);
    expect(shown + files.join()).not.toMatch(/hyderabad|\bHYD\b|BRAND_LOCATION/i);
  });

  it('says worldwide in the footer and the facts', () => {
    expect(BRAND_REACH).toBe('Working with businesses worldwide');
    expect(read('components/layout/Footer.tsx')).toContain('{BRAND_REACH}');
    expect(JSON.stringify(live.GLANCE.facts)).toContain('Businesses worldwide');
  });
});
