import { describe, expect, it } from 'vitest';
import { getWorkProject } from '@/lib/content/work';

describe('Instaauto live address', () => {
  it('links to the live product site', () => {
    expect(getWorkProject('instaauto')?.links.live).toBe('https://instaauto.wtfearb.com');
  });
});
