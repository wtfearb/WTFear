import { afterEach, describe, expect, it, vi } from 'vitest';
import { isSameSiteRequest } from '../lib/security/same-origin';

const h = (init: Record<string, string>) => new Headers(init);

describe('isSameSiteRequest', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('accepts real https requests from the site, on either host', () => {
    for (const origin of [
      'https://www.wtfearb.com',
      'https://wtfearb.com',
      'https://www.wtfearb.tech',
      'https://wtfearb.tech',
    ]) {
      expect(isSameSiteRequest(h({ 'sec-fetch-site': 'same-origin', origin }))).toBe(true);
      expect(isSameSiteRequest(h({ origin }))).toBe(true);
    }
  });

  it('falls back to the Referer when Origin is missing', () => {
    expect(isSameSiteRequest(h({ referer: 'https://www.wtfearb.tech/services?x=1' }))).toBe(true);
    expect(isSameSiteRequest(h({ referer: 'http://www.wtfearb.tech/services' }))).toBe(false);
    expect(isSameSiteRequest(h({ referer: 'https://wtfearb.tech.evil.com/' }))).toBe(false);
  });

  it('refuses plain http, even for the right host', () => {
    expect(isSameSiteRequest(h({ origin: 'http://www.wtfearb.tech' }))).toBe(false);
    expect(isSameSiteRequest(h({ origin: 'http://wtfearb.tech' }))).toBe(false);
    expect(
      isSameSiteRequest(h({ 'sec-fetch-site': 'same-origin', origin: 'http://www.wtfearb.tech' }))
    ).toBe(false);
  });

  it('refuses look-alike hosts and other sites', () => {
    for (const origin of [
      'https://wtfearb.tech.evil.com',
      'https://evil-wtfearb.tech',
      'https://evil.wtfearb.tech',
      'https://www.wtfearb.tech.evil.com',
      'https://wtfearb.techx',
      'https://www.wtfearb.tech:8443',
      'https://attacker.example',
      'https://other-project.vercel.app',
    ]) {
      expect(isSameSiteRequest(h({ origin })), origin).toBe(false);
    }
  });

  it('refuses requests the browser marks as cross-site or same-site', () => {
    expect(
      isSameSiteRequest(h({ 'sec-fetch-site': 'cross-site', origin: 'https://www.wtfearb.tech' }))
    ).toBe(false);
    expect(
      isSameSiteRequest(h({ 'sec-fetch-site': 'same-site', origin: 'https://www.wtfearb.tech' }))
    ).toBe(false);
  });

  it('refuses requests with no usable origin information', () => {
    expect(isSameSiteRequest(h({}))).toBe(false);
    expect(isSameSiteRequest(h({ 'sec-fetch-site': 'same-origin' }))).toBe(false);
    expect(isSameSiteRequest(h({ origin: 'null' }))).toBe(false);
    expect(isSameSiteRequest(h({ origin: 'not a url' }))).toBe(false);
  });

  it("allows this deployment's own Vercel preview URL, over https only", () => {
    vi.stubEnv('VERCEL_URL', 'wt-fear-abc123-wtfearb.vercel.app');
    vi.stubEnv('VERCEL_BRANCH_URL', 'wt-fear-git-fix-wtfearb.vercel.app');
    expect(isSameSiteRequest(h({ origin: 'https://wt-fear-abc123-wtfearb.vercel.app' }))).toBe(
      true
    );
    expect(isSameSiteRequest(h({ origin: 'https://wt-fear-git-fix-wtfearb.vercel.app' }))).toBe(
      true
    );
    expect(isSameSiteRequest(h({ origin: 'http://wt-fear-abc123-wtfearb.vercel.app' }))).toBe(
      false
    );
    expect(isSameSiteRequest(h({ origin: 'https://someone-else.vercel.app' }))).toBe(false);
  });

  it('allows http://localhost in development only', () => {
    expect(isSameSiteRequest(h({ origin: 'http://localhost:3000' }))).toBe(false);
    vi.stubEnv('NODE_ENV', 'development');
    expect(isSameSiteRequest(h({ origin: 'http://localhost:3000' }))).toBe(true);
    expect(isSameSiteRequest(h({ origin: 'http://127.0.0.1:3000' }))).toBe(true);
    expect(isSameSiteRequest(h({ origin: 'http://localhost.evil.com' }))).toBe(false);
    expect(isSameSiteRequest(h({ origin: 'http://www.wtfearb.tech' }))).toBe(false);
  });
});
