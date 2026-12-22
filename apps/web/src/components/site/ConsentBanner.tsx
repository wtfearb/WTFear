'use client';

import Link from 'next/link';
import type React from 'react';
import { useEffect, useState } from 'react';

export const CONSENT_KEY = 'wtfearb_consent';
export type ConsentChoice = 'all' | 'necessary';
export const CONSENT_EVENT = 'wtfearb:consent';

export function readConsent(): ConsentChoice | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === 'all' || v === 'necessary' ? v : null;
  } catch {
    return null;
  }
}

/**
 * Asks once before any optional tracking runs (plan Phase 1, item 3).
 * Vercel Web Analytics is cookie-free and runs regardless; the site's own visitor
 * tracker runs only after "Allow analytics".
 */
export function ConsentBanner(): React.ReactElement | null {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(readConsent() === null);
  }, []);

  function choose(choice: ConsentChoice): void {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      /* storage blocked: treat as this visit only */
    }
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
    setShow(false);
  }

  if (!show) return null;

  return (
    <section
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-[84px] z-50 mx-auto max-w-[560px] border border-[var(--color-rule-strong)] bg-white p-5 shadow-[0_12px_40px_rgba(20,20,20,0.18)] sm:bottom-4"
    >
      <p className="m-0 text-[1rem] leading-relaxed">
        We use a small first-party tracker to see which pages help visitors. It runs only if you
        allow it.{' '}
        <Link href="/cookies" className="link-underline ring-brand">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn btn-ink ring-brand" onClick={() => choose('all')}>
          Allow analytics
        </button>
        <button
          type="button"
          className="btn btn-outline ring-brand"
          onClick={() => choose('necessary')}
        >
          Only necessary
        </button>
      </div>
    </section>
  );
}
