/**
 * Content for the "Discuss your what if" popup (docs/REQUIREMENTS.md section 5).
 * Domain ids are stable: service sections and pages pass one to pre-select it.
 */

export interface DiscussDomain {
  readonly id: DiscussDomainId;
  readonly label: string;
}

export type DiscussDomainId =
  | 'ai-automation'
  | 'ai-agents'
  | 'website'
  | 'app'
  | 'mvp'
  | 'internal-tool'
  | 'saas'
  | 'visibility'
  | 'support'
  | 'other';

export const DISCUSS_DOMAINS: readonly DiscussDomain[] = [
  { id: 'ai-automation', label: 'AI automation' },
  { id: 'ai-agents', label: 'AI agents and chatbots' },
  { id: 'website', label: 'Website' },
  { id: 'app', label: 'Web or mobile app' },
  { id: 'mvp', label: 'MVP or prototype' },
  { id: 'internal-tool', label: 'Management system or internal tool' },
  { id: 'saas', label: 'Custom SaaS or white-label product' },
  { id: 'visibility', label: 'Digital, search and media visibility' },
  { id: 'support', label: 'Technical support and maintenance' },
  { id: 'other', label: 'Something else' },
];

export const DISCUSS_LABEL = 'Discuss your what if';

/** Reply time falcon confirmed on 22 December 2026 (REQUIREMENTS Q7, plan B7). */
export const DISCUSS_REPLY_TIME = '10 to 20 minutes';

export const DISCUSS_NOTE_MAX = 300;

export function domainLabels(ids: readonly string[]): string[] {
  return DISCUSS_DOMAINS.filter((d) => ids.includes(d.id)).map((d) => d.label);
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type Reply =
  | { readonly email: string; readonly phone?: undefined }
  | { readonly phone: string; readonly email?: undefined };

/**
 * One box takes an email or a phone number. Ten digits starting with 6 to 9 are an Indian mobile;
 * any other number needs its country code, so we never write to a stranger.
 */
export function readReply(typed: string): Reply | null {
  const text = typed.trim();
  if (EMAIL.test(text) && text.length <= 254) return { email: text.toLowerCase() };
  if (!/^\+?[\d\s().-]+$/.test(text)) return null;
  const digits = text.replace(/\D/g, '');
  const mobile = /^(?:0|91|0091)?([6-9]\d{9})$/.exec(digits)?.[1];
  if (mobile && (!text.startsWith('+') || digits.startsWith('91')))
    return { phone: `+91${mobile}` };
  const abroad = text.startsWith('+') ? digits : /^00(.+)$/.exec(digits)?.[1];
  return abroad && /^[1-9]\d{7,14}$/.test(abroad) ? { phone: `+${abroad}` } : null;
}

/** The WhatsApp message. It makes sense with nothing filled in. */
export function buildWhatsAppMessage(
  domains: readonly string[],
  reply: string,
  note: string
): string {
  const lines = ['Hi WTFearB, I want to discuss my what if.'];
  if (domains.length) lines.push(`About: ${domainLabels(domains).join(', ')}`);
  if (reply) lines.push(`Reply to: ${reply}`);
  if (note.trim()) lines.push(`In a sentence: ${note.trim()}`);
  return lines.join('\n');
}
