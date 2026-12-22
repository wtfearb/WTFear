import { describe, expect, it } from 'vitest';
import { isSameSiteRequest } from '../lib/security/same-origin';

const host = 'www.wtfearb.tech';
const h = (init: Record<string, string>) => new Headers(init);

describe('isSameSiteRequest', () => {
  it('accepts requests the browser marks as same-origin', () => {
    expect(isSameSiteRequest(h({ 'sec-fetch-site': 'same-origin' }), host)).toBe(true);
  });

  it('refuses cross-site requests, even with a matching-looking origin', () => {
    expect(isSameSiteRequest(h({ 'sec-fetch-site': 'cross-site' }), host)).toBe(false);
    expect(
      isSameSiteRequest(
        h({ 'sec-fetch-site': 'same-site', origin: 'https://evil.wtfearb.tech' }),
        host
      )
    ).toBe(false);
  });

  it('falls back to the Origin header when Sec-Fetch-Site is absent', () => {
    expect(isSameSiteRequest(h({ origin: 'https://www.wtfearb.tech' }), host)).toBe(true);
    expect(isSameSiteRequest(h({ origin: 'https://attacker.example' }), host)).toBe(false);
  });

  it('refuses requests with no origin information', () => {
    expect(isSameSiteRequest(h({}), host)).toBe(false);
  });
});
