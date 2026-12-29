import { readFileSync } from 'node:fs';
import path from 'node:path';
import { shareImage } from '@/lib/og/og-registry';
import { generateHomePageJsonLd } from '@/lib/schema/json-ld';
import { SITE_URL } from '@/lib/site-config';
import { describe, expect, it } from 'vitest';

/** Google picked a product photo as the Home thumbnail; tell it which image stands for the page. */
const read = (f: string) => readFileSync(path.resolve(__dirname, '..', f), 'utf8');

describe('Home tells search engines its main image', () => {
  const data = generateHomePageJsonLd();

  it('is a WebPage linked to the site and the organisation', () => {
    expect(data['@context']).toBe('https://schema.org');
    expect(data['@type']).toBe('WebPage');
    expect(data['@id']).toBe(`${SITE_URL}/#webpage`);
    expect(data.url).toBe(`${SITE_URL}/`);
    expect(data.isPartOf).toEqual({ '@id': `${SITE_URL}/#website` });
    expect(data.publisher).toEqual({ '@id': `${SITE_URL}/#organization` });
  });

  it('names the share image as the main image, at its real size', () => {
    expect(data.primaryImageOfPage).toEqual({
      '@type': 'ImageObject',
      url: `${SITE_URL}${shareImage('home')}`,
      width: 1200,
      height: 630,
    });
  });

  it('is printed on the Home page', () => {
    expect(read('app/page.tsx')).toContain('generateHomePageJsonLd()');
  });
});
