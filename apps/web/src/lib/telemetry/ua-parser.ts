/**
 * @file Lightweight User-Agent & Telemetry Classification Utilities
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
  else if (/Chrome\/|CriOS\//i.test(ua)) browser = 'Chrome';
  else if (/Firefox\/|FxiOS\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua)) browser = 'Safari';
  else if (/bot|crawler|spider|curl|wget/i.test(ua)) browser = 'Bot';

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
