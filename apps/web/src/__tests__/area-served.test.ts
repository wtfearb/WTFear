import { organizationNode } from '@/lib/schema/json-ld';
import { describe, expect, it } from 'vitest';

describe('organization schema', () => {
  it('names Hyderabad first as the area served, with no street address', () => {
    const org = organizationNode() as { areaServed: { name: string }[]; address?: unknown };
    expect(org.areaServed[0]?.name).toBe('Hyderabad');
    expect(JSON.stringify(org.areaServed)).not.toContain('Worldwide');
    expect(org.address).toBeUndefined();
  });
});
