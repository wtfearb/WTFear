'use client';

import {
  COMPOSE_EVENT,
  type ComposeDetail,
  composeSentence,
  emailUrl,
  whatsAppUrl,
} from '@/lib/compose';
import { DISCUSS_NOTE_MAX } from '@/lib/content/discuss';
import { COMPOSER } from '@/lib/content/home';
import { BOOKING_URL, STUDIO_EMAIL } from '@/lib/site-config';
import { track } from '@vercel/analytics';
import type React from 'react';
import { useEffect, useState } from 'react';

const { goals, whos, blockers } = COMPOSER;

/** One sentence with three choices in it. The links work before any script has loaded. */
export function Composer({ source }: { source: string }): React.ReactElement {
  const [goal, setGoal] = useState<string>(goals[0]);
  const [who, setWho] = useState<string>(whos[0]);
  const [blocker, setBlocker] = useState<string>(blockers[0]);
  const [note, setNote] = useState('');

  useEffect(() => {
    const start = (e: Event) => {
      const { detail } = e as CustomEvent<ComposeDetail>;
      setGoal(detail.goal);
      setBlocker(detail.blocker);
    };
    addEventListener(COMPOSE_EVENT, start);
    return () => removeEventListener(COMPOSE_EVENT, start);
  }, []);

  const blank = (
    name: string,
    value: string,
    options: readonly string[],
    set: (v: string) => void
  ) => (
    <button
      type="button"
      className="blank"
      aria-label={`${name}: ${value}. Change`}
      onClick={() => set(options[(options.indexOf(value) + 1) % options.length])}
    >
      <span key={value}>{value}</span>
    </button>
  );

  const sentence = composeSentence(goal, who, blocker);
  return (
    <div className="composer">
      <div className="composer-line">
        “We want to {blank('What you want', goal, goals, setGoal)} for our{' '}
        {blank('Who it is for', who, whos, setWho)}, and right now{' '}
        {blank('What is in the way', blocker, blockers, setBlocker)} is holding us back.”
      </div>
      <p className="visually-hidden" aria-live="polite">
        {sentence}
      </p>
      <input
        type="text"
        className="composer-note"
        aria-label="Add one sentence in your own words (optional)"
        placeholder="Or add one sentence in your own words..."
        maxLength={DISCUSS_NOTE_MAX}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <div className="composer-go">
        <a
          className="pill pill-ember"
          href={whatsAppUrl(sentence, note)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('discuss_send_whatsapp', { source })}
        >
          Send this on WhatsApp <span aria-hidden="true">→</span>
        </a>
        <a
          className="pill pill-night"
          href={emailUrl(sentence, note)}
          onClick={() => track('discuss_send_email', { source })}
        >
          Email {STUDIO_EMAIL}
        </a>
      </div>
      <a
        className="composer-call"
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('booking_click', { source })}
      >
        Or book a free 30-minute call <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
