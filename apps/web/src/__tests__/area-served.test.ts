import { organizationNode } from '@/lib/schema/json-ld';
import { describe, expect, it } from 'vitest';

describe('organization schema', () => {
  it('names Hyderabad first and then the whole world', () => {
    const org = organizationNode() as { areaServed: { name: string }[] };
    expect(org.areaServed[0]?.name).toBe('Hyderabad');
    expect(org.areaServed.at(-1)?.name).toBe('Worldwide');
  });

  it('gives the city, state and country, and never a street address or PIN code', () => {
    const org = organizationNode() as { address?: unknown };
    expect(org.address).toEqual({
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    });
  });
});
