'use client';

import { getVisitorSessionId } from '@/components/TelemetryTracker';
import {
  DISCUSS_DOMAINS,
  DISCUSS_NOTE_MAX,
  DISCUSS_REPLY_TIME,
  buildWhatsAppMessage,
  domainLabels,
} from '@/lib/content/discuss';
import { BOOKING_LABEL, STUDIO_EMAIL, WHATSAPP_BASE_URL, bookingUrlFor } from '@/lib/site-config';
import { track } from '@vercel/analytics';
import Link from 'next/link';
import type React from 'react';
import { useId, useRef, useState } from 'react';
import { readConsent } from './ConsentBanner';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = 'idle' | 'sending' | 'sent' | 'error';

export interface DiscussFormProps {
  readonly initialDomains?: readonly string[];
  readonly source: string;
  /** Heading level id for the dialog to label itself with. */
  readonly titleId?: string;
  readonly headingLevel?: 'h1' | 'h2' | 'h3';
}

export function DiscussForm({
  initialDomains = [],
  source,
  titleId,
  headingLevel = 'h2',
}: DiscussFormProps): React.ReactElement {
  const [domains, setDomains] = useState<string[]>([...initialDomains]);
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [reference, setReference] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const uid = useId();
  const Heading = headingLevel;

  function toggle(id: string): void {
    setDomains((prev) => {
      const next = prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id];
      if (!prev.includes(id)) track('discuss_domain', { domain: id });
      return next;
    });
    setError(null);
  }

  function validate(): boolean {
    if (domains.length === 0) {
      setError('Pick at least one thing your what if is about.');
      return false;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Add an email address we can reply to, like name@company.com.');
      return false;
    }
    setError(null);
    return true;
  }

  /** The lead as the API takes it, for both ways of sending. */
  function leadPayload(channel: 'email' | 'whatsapp'): Record<string, unknown> {
    // Link the lead to the visitor's earlier pages only if they allowed analytics.
    const sessionId = readConsent() === 'all' ? getVisitorSessionId() : undefined;
    const labels = domainLabels(domains);
    return {
      email: email.trim(),
      domains,
      focusArea: labels.join(', '),
      systemStage: 'Discuss your what if',
      description: note.trim(),
      source: 'modal',
      sourcePage: typeof window !== 'undefined' ? window.location.pathname : source,
      website: honeypotRef.current?.value ?? '',
      sessionId,
      channel,
    };
  }

  function sendWhatsApp(): void {
    if (!validate()) return;
    track('discuss_send_whatsapp', { source, domains: domains.join(',') });
    const text = buildWhatsAppMessage(domains, email.trim(), note);
    // Save the lead first so it is never lost if WhatsApp is closed without sending.
    // Fire and forget: keepalive lets it finish after the tab changes.
    void fetch('/api/audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leadPayload('whatsapp')),
      keepalive: true,
    }).catch(() => {});
    window.open(
      `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  async function sendEmail(): Promise<void> {
    if (!validate()) return;
    setStatus('sending');
    track('discuss_send_email', { source, domains: domains.join(',') });
    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload('email')),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json().catch(() => ({}))) as { referenceId?: unknown };
      setReference(typeof data.referenceId === 'string' ? data.referenceId : null);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <output className="flex flex-col gap-5">
        <Heading id={titleId} className="display-md">
          Thanks. We will reply to you at {email.trim()}.
        </Heading>
        {reference ? (
          <p className="prose-body">
            Your reference is <strong>{reference}</strong>. You can quote it if you write to{' '}
            <a href={`mailto:${STUDIO_EMAIL}`} className="link-underline">
              {STUDIO_EMAIL}
            </a>
            .
          </p>
        ) : null}
        <p className="prose-body">
          Want to talk sooner? Pick a time that suits you for a 30-minute call.
        </p>
        <div>
          <a
            href={bookingUrlFor({ email: email.trim() })}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink ring-brand"
            onClick={() => track('booking_click', { source: `${source}:after-send` })}
          >
            {BOOKING_LABEL}
          </a>
        </div>
      </output>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void sendEmail();
      }}
      className="flex flex-col gap-7"
    >
      <Heading id={titleId} className="display-md">
        Discuss your what if
      </Heading>

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-3 text-[1.0625rem] font-bold">What is your what if about?</legend>
        <div className="flex flex-wrap gap-2">
          {DISCUSS_DOMAINS.map((d) => {
            const on = domains.includes(d.id);
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(d.id)}
                className={`ring-brand min-h-[44px] rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors ${
                  on
                    ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                    : 'border-[var(--color-rule-strong)] bg-white text-[var(--color-ink)] hover:border-[var(--color-ink)]'
                }`}
              >
                {on ? '\u2713 ' : ''}
                {d.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-email`} className="text-[1.0625rem] font-bold">
          Your email
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
          className="ring-brand min-h-[48px] w-full rounded-2xl border border-[var(--color-rule-strong)] bg-white px-4 text-[1.0625rem] focus:border-[var(--color-ink)]"
          placeholder="name@company.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-note`} className="text-[1.0625rem] font-bold">
          Tell us in a sentence{' '}
          <span className="font-normal text-[var(--color-body)]">(optional)</span>
        </label>
        <textarea
          id={`${uid}-note`}
          rows={2}
          maxLength={DISCUSS_NOTE_MAX}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="ring-brand w-full resize-y rounded-2xl border border-[var(--color-rule-strong)] bg-white px-4 py-3 text-[1.0625rem] focus:border-[var(--color-ink)]"
          placeholder="What if…"
        />
        <span className="text-[0.875rem] text-[var(--color-body)]" aria-live="polite">
          {note.length}/{DISCUSS_NOTE_MAX}
        </span>
      </div>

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

      {error ? (
        <p
          role="alert"
          className="m-0 rounded-2xl border border-[var(--color-vermilion)] bg-white px-4 py-3 font-semibold"
        >
          {error}
        </p>
      ) : null}
      {status === 'error' ? (
        <p
          role="alert"
          className="m-0 rounded-2xl border border-[var(--color-vermilion)] bg-white px-4 py-3 font-semibold"
        >
          That didn&rsquo;t go through. Try WhatsApp instead, or write to {STUDIO_EMAIL}.
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button type="button" onClick={sendWhatsApp} className="btn btn-lg btn-primary ring-brand">
          Send on WhatsApp
        </button>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn btn-lg btn-ink ring-brand disabled:opacity-70"
        >
          {status === 'sending' ? 'Sending…' : 'Send by email'}
        </button>
      </div>

      <p className="m-0 text-[0.9375rem] leading-relaxed text-[var(--color-body)]">
        We usually reply within {DISCUSS_REPLY_TIME}. Your details are used only to reply to you;
        see our{' '}
        <Link href="/privacy" className="link-underline text-[var(--color-ink)]">
          Privacy Policy
        </Link>
        . Prefer a call?{' '}
        <a
          href={bookingUrlFor()}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-[var(--color-ink)]"
          onClick={() => track('booking_click', { source })}
        >
          {BOOKING_LABEL}
        </a>
        .
      </p>
    </form>
  );
}
