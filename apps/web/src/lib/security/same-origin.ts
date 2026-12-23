/**
 * Decides whether a request comes from a page on this site.
 *
 * Allowed origins, compared exactly on scheme, host and port after parsing:
 * - https://wtfearb.com and https://www.wtfearb.com, plus the old wtfearb.tech hosts
 * - this deployment's own Vercel URLs (VERCEL_URL, VERCEL_BRANCH_URL), over https,
 *   so preview deployments keep working
 * - http://localhost and http://127.0.0.1 on any port, in development only
 *
 * Browsers send `Origin` on POSTs, including `fetch` and `sendBeacon`; `Referer`
 * is the fallback when `Origin` is missing. If the browser also sends
 * `Sec-Fetch-Site`, it must say `same-origin`.
 */

const PRODUCTION_ORIGINS = [
  'https://wtfearb.com',
  'https://www.wtfearb.com',
  'https://wtfearb.tech',
  'https://www.wtfearb.tech',
] as const;

function vercelOrigins(): string[] {
  return [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]
    .map((h) => h?.trim().toLowerCase())
    .filter((h): h is string => Boolean(h) && /^[a-z0-9.-]+\.vercel\.app$/.test(h as string))
    .map((h) => `https://${h}`);
}

function parseOrigin(value: string | null): URL | null {
  if (!value || value === 'null') return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

/** True when `url` is exactly one of the allowed origins (scheme, host and port). */
export function isAllowedOrigin(url: URL): boolean {
  if (url.username || url.password) return false;

  if (process.env.NODE_ENV === 'development' && url.protocol === 'http:') {
    return url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  }

  if (url.protocol !== 'https:') return false;
  const origin = `${url.protocol}//${url.host}`.toLowerCase();
  return (
    (PRODUCTION_ORIGINS as readonly string[]).includes(origin) || vercelOrigins().includes(origin)
  );
}

export function isSameSiteRequest(headers: Headers): boolean {
  const fetchSite = headers.get('sec-fetch-site');
  if (fetchSite && fetchSite !== 'same-origin') return false;

  const source = parseOrigin(headers.get('origin')) ?? parseOrigin(headers.get('referer'));
  if (!source) return false;
  return isAllowedOrigin(source);
}
