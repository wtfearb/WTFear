/**
 * True when a request comes from a page on this same site. Browsers send
 * `Sec-Fetch-Site` and `Origin` on POSTs, including `fetch` and `sendBeacon`,
 * so a form or script on another site can't pass as this one.
 */
export function isSameSiteRequest(headers: Headers, requestHost: string): boolean {
  const fetchSite = headers.get('sec-fetch-site');
  if (fetchSite) return fetchSite === 'same-origin';

  const origin = headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host.toLowerCase() === requestHost.toLowerCase();
  } catch {
    return false;
  }
}
