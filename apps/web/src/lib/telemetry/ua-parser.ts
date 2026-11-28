/**
 * @file Lightweight User-Agent, Bot/Datacenter & Telemetry Classification Utilities
 */

export const CLICK_EVENT_TYPES = [
  'cta_click',
  'nav_click',
  'element_click',
  'project_click',
  'blueprint_inspect',
  'modal_open',
  'email_copy',
] as const;

export const ALL_ACTIVITY_EVENT_TYPES = [
  'page_view',
  'cta_click',
  'nav_click',
  'element_click',
  'project_click',
  'blueprint_inspect',
  'sandbox_change',
  'calculator_change',
  'modal_open',
  'email_copy',
  'scroll_depth',
  'page_exit',
  'audit_submit',
] as const;

export type ActivityEventType = (typeof ALL_ACTIVITY_EVENT_TYPES)[number];

export function isClickEventType(type: string): boolean {
  return (CLICK_EVENT_TYPES as readonly string[]).includes(type);
}

const BOT_UA_REGEX =
  /bot|crawler|spider|slurp|bingpreview|duckduckbot|baiduspider|yandex|ahrefs|semrush|mj12bot|dotbot|petalbot|bytespider|gptbot|oai-searchbot|chatgpt-user|claudebot|anthropic-ai|perplexitybot|ccbot|google-inspectiontool|googleother|applebot|facebookexternalhit|twitterbot|linkedinbot|slackbot|whatsapp|discordbot|telegrambot|chrome-lighthouse|lighthouse|headlesschrome|playwright|puppeteer|selenium|phantomjs|curl\/|wget\/|python-requests|python-urllib|httpx|aiohttp|go-http-client|node-fetch|undici/i;

const KNOWN_DATACENTER_ASNS = new Set([
  '16509', // Amazon AWS
  '14618', // Amazon AWS
  '15169', // Google Cloud
  '396982', // Google Cloud
  '8075', // Microsoft Azure
  '14061', // DigitalOcean
  '24940', // Hetzner
  '16276', // OVHcloud
  '63949', // Akamai / Linode
  '20473', // Vultr / Constant
  '31898', // Oracle Cloud
  '13335', // Cloudflare
]);

const DATACENTER_ORG_REGEX =
  /amazon|aws|google cloud|google llc|microsoft corporation|azure|digitalocean|hetzner|ovh|linode|vultr|oracle cloud|vercel/i;

export function isBotUserAgent(userAgent?: string | null): boolean {
  if (!userAgent || !userAgent.trim()) return false;
  return BOT_UA_REGEX.test(userAgent);
}

export function isDatacenterNetwork(
  asn?: string | null,
  networkOrg?: string | null
): boolean {
  if (asn && KNOWN_DATACENTER_ASNS.has(asn.replace(/^AS/i, '').trim())) {
    return true;
  }
  if (networkOrg && DATACENTER_ORG_REGEX.test(networkOrg)) {
    return true;
  }
  return false;
}

export function classifyVisitorTraffic(params: {
  userAgent?: string | null;
  asn?: string | null;
  networkOrg?: string | null;
  acceptLanguage?: string | null;
}): { isBot: boolean; isDatacenter: boolean } {
  const uaBot = isBotUserAgent(params.userAgent);
  const missingUaOrLang =
    !params.userAgent?.trim() ||
    (!params.acceptLanguage?.trim() && Boolean(params.userAgent && !/Mozilla\//i.test(params.userAgent)));
  const isDatacenter = isDatacenterNetwork(params.asn, params.networkOrg);

  return {
    isBot: uaBot || missingUaOrLang,
    isDatacenter,
  };
}

/**
 * Parses User-Agent + optional deviceHint into a concise "Browser · OS · Device" summary <= 32 chars.
 */
export function parseDeviceSummary(
  userAgent?: string | null,
  deviceHint?: string | null
): string {
  const ua = userAgent || '';

  // Already a formatted summary
  if (!ua && deviceHint && deviceHint.includes('·')) {
    return deviceHint.slice(0, 32);
  }

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/HeadlessChrome/i.test(ua)) browser = 'Headless';
  else if (/Chrome\/|CriOS\//i.test(ua)) browser = 'Chrome';
  else if (/Firefox\/|FxiOS\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua)) browser = 'Safari';
  else if (isBotUserAgent(ua)) browser = 'Bot';

  let os = 'Web';
  if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Macintosh|Mac OS X/i.test(ua)) os = 'macOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let device = 'Desktop';
  if (/iPhone|Android.*Mobile|Mobi/i.test(ua)) {
    device = 'Mobile';
  } else if (/iPad|Tablet/i.test(ua)) {
    device = 'Tablet';
  } else if (deviceHint) {
    const lower = deviceHint.toLowerCase();
    if (lower === 'mobile') device = 'Mobile';
    else if (lower === 'tablet') device = 'Tablet';
  }

  const summary = `${browser} · ${os} · ${device}`;
  return summary.slice(0, 32);
}
