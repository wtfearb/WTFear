import { STUDIO_EMAIL, WHATSAPP_BASE_URL } from '@/lib/site-config';

/** Fired by links that already know the visitor's problem; the closing card listens. */
export const COMPOSE_EVENT = 'wtfearb:compose';

export interface ComposeDetail {
  readonly goal: string;
  readonly blocker: string;
}

/** The sentence a visitor builds in the closing card. */
export function composeSentence(goal: string, who: string, blocker: string): string {
  return `We want to ${goal} for our ${who}, and right now ${blocker} is holding us back.`;
}

const message = (sentence: string, note: string) =>
  ['Hi WTFearB.', sentence, note.trim()].filter(Boolean).join('\n\n');

export function whatsAppUrl(sentence: string, note = ''): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message(sentence, note))}`;
}

export function emailUrl(sentence: string, note = ''): string {
  const subject = encodeURIComponent('Our what if');
  return `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${encodeURIComponent(message(sentence, note))}`;
}
