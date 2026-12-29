'use client';

import { getVisitorSessionId } from '@/components/TelemetryTracker';
import Link from '@/components/site/Link';
import {
  DISCUSS_DOMAINS,
  DISCUSS_LABEL,
  DISCUSS_NOTE_MAX,
  DISCUSS_REPLY_TIME,
  buildWhatsAppMessage,
  domainLabels,
  readReply,
} from '@/lib/content/discuss';
import {
  BOOKING_LABEL,
  STUDIO_EMAIL,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_E164,
  bookingUrlFor,
} from '@/lib/site-config';
import { track } from '@vercel/analytics';
import type React from 'react';
import { useId, useRef, useState } from 'react';
import { readConsent } from './ConsentBanner';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export interface DiscussFormProps {
  readonly initialDomains?: readonly string[];
  readonly source: string;
  /** Heading level id for the dialog to label itself with. */
  readonly titleId?: string;
  readonly headingLevel?: 'h1' | 'h2' | 'h3';
}

/**
 * The shortest way to reach us (falcon, 2026-12-29): one box and Send, which never leaves the
 * page, or one tap on WhatsApp or Call with nothing to fill in. Topics and a sentence are extras.
 */
export function DiscussForm({
  initialDomains = [],
  source,
  titleId,
  headingLevel = 'h2',
}: DiscussFormProps): React.ReactElement {
  const [domains, setDomains] = useState<string[]>([...initialDomains]);
  const [reply, setReply] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [onWhatsApp, setOnWhatsApp] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const replyRef = useRef<HTMLInputElement>(null);
  const uid = useId();
  const Heading = headingLevel;
  const to = readReply(reply);
  const about = domainLabels(domains).join(', ');

  function toggle(id: string): void {
    if (!domains.includes(id)) track('discuss_domain', { domain: id });
    setDomains((prev) => (prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]));
  }

  /** The lead as the API takes it, for both ways of sending. */
  function leadPayload(channel: 'email' | 'whatsapp'): string {
    // Link the lead to the visitor's earlier pages only if they allowed analytics.
    const sessionId = readConsent() === 'all' ? getVisitorSessionId() : undefined;
    return JSON.stringify({
      ...to,
      domains,
      focusArea: about || 'Not chosen',
      systemStage: DISCUSS_LABEL,
      description: note.trim(),
      source: 'modal',
      sourcePage: window.location.pathname,
      website: honeypotRef.current?.value ?? '',
      sessionId,
      channel,
    });
  }

  /** The link itself opens WhatsApp. If they also left a number or email, we keep it. */
  function sendWhatsApp(): void {
    track('discuss_send_whatsapp', { source, domains: domains.join(',') });
    setOnWhatsApp(true);
    if (to)
      void fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: leadPayload('whatsapp'),
        keepalive: true,
      }).catch(() => {});
  }

  async function send(): Promise<void> {
    if (status === 'sending') return;
    if (!to) {
      setError(true);
      replyRef.current?.focus();
      return;
    }
    setStatus('sending');
    track('discuss_send_email', { source, domains: domains.join(',') });
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: leadPayload('email'),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json().catch(() => ({}))) as { referenceId?: unknown };
      setReference(typeof data.referenceId === 'string' ? data.referenceId : null);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent' && to) {
    return (
      <output className="ask-box">
        <Heading id={titleId}>Got it. We’ll write to you soon.</Heading>
        <p>
          {to.phone ? 'Look for a WhatsApp message or a call on ' : 'Look for an email at '}
          <strong>{to.phone ?? to.email}</strong>, usually within {DISCUSS_REPLY_TIME}.
        </p>
        <p className="ask-small">
          {reference ? `Your reference is ${reference}. ` : ''}Want to pick a time yourself?{' '}
          <a
            href={bookingUrlFor({ email: to.email })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('booking_click', { source: `${source}:after-send` })}
          >
            {BOOKING_LABEL}
          </a>
        </p>
      </output>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void send();
      }}
      className="ask-box"
    >
      <Heading id={titleId}>{DISCUSS_LABEL}</Heading>
      <p>
        Leave a number or email and we’ll write to you, usually within {DISCUSS_REPLY_TIME}.
        {about ? (
          <>
            {' '}
            About: <strong>{about}</strong>.
          </>
        ) : null}
      </p>

      <div>
        <label htmlFor={`${uid}-reply`}>Your WhatsApp number or email</label>
        <div className="ask-send">
          <input
            id={`${uid}-reply`}
            ref={replyRef}
            data-first=""
            type="text"
            name="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            maxLength={254}
            aria-invalid={error || undefined}
            aria-describedby={error ? `${uid}-error` : undefined}
            value={reply}
            onChange={(e) => {
              setReply(e.target.value);
              setError(false);
            }}
            placeholder="Number or email"
          />
          <button type="submit" className="lv-btn lv-btn-hot" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send'}
          </button>
        </div>
        {error ? (
          <p role="alert" id={`${uid}-error`} className="ask-error">
            Please check it: a 10-digit mobile number, a number with its country code, or an email.
          </p>
        ) : null}
        {status === 'error' ? (
          <p role="alert" className="ask-error">
            That didn’t go through. Please use WhatsApp below, or write to {STUDIO_EMAIL}.
          </p>
        ) : null}
      </div>

      <p className="ask-or">or in one tap</p>
      <div className="ask-tap">
        <a
          className="lv-btn ask-wa"
          href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
            buildWhatsAppMessage(domains, reply.trim(), note)
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={sendWhatsApp}
        >
          WhatsApp us
        </a>
        <a
          className="lv-btn lv-btn-line"
          href={`tel:${WHATSAPP_NUMBER_E164}`}
          onClick={() => track('discuss_call', { source })}
        >
          Call us
        </a>
      </div>
      {onWhatsApp ? (
        <output className="ask-small">
          WhatsApp is opening with your message written. Just press send there.
        </output>
      ) : null}

      <details>
        <summary>Add a line about it (optional)</summary>
        <fieldset>
          <legend className="visually-hidden">What is it about?</legend>
          {DISCUSS_DOMAINS.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={domains.includes(d.id)}
              onClick={() => toggle(d.id)}
            >
              {d.label}
            </button>
          ))}
        </fieldset>
        <textarea
          rows={2}
          maxLength={DISCUSS_NOTE_MAX}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-label="Your what if in a sentence (optional)"
          placeholder="What if…"
        />
      </details>

      {/* Honeypot: hidden from people, filled by some bots. */}
      <input
        type="text"
        name="website"
        ref={honeypotRef}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <p className="ask-small">
        Used only to reply to you.{' '}
        <Link href="/privacy" prefetch={false} target="_blank">
          Privacy Policy
        </Link>
      </p>
    </form>
  );
}
