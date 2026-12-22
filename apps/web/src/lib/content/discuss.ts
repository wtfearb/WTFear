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

/**
 * Placeholder until falcon confirms a reply time (REQUIREMENTS Q7, plan B7).
 * The plan's default is "within 4 business hours"; it is not shown as a promise
 * until confirmed.
 */
export const DISCUSS_RESPONSE_TIME_PLACEHOLDER = '[to confirm: reply time]';

export const DISCUSS_NOTE_MAX = 300;

export function domainLabels(ids: readonly string[]): string[] {
  return DISCUSS_DOMAINS.filter((d) => ids.includes(d.id)).map((d) => d.label);
}

/** The prefilled WhatsApp message for "Send on WhatsApp". */
export function buildWhatsAppMessage(
  domains: readonly string[],
  email: string,
  note: string
): string {
  const lines = [
    'Hi WTFearB, I want to discuss my what if.',
    `About: ${domainLabels(domains).join(', ')}`,
    `Email: ${email}`,
  ];
  if (note.trim()) lines.push(`In a sentence: ${note.trim()}`);
  return lines.join('\n');
}
