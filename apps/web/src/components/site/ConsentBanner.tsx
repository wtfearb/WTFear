'use client';

import Link from '@/components/site/Link';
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
 * tracker runs only after "Allow".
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
    <section aria-label="Cookie choices" className="consent">
      <p>
        May we count which pages help visitors? Only if you allow it.{' '}
        <Link href="/cookies" prefetch={false} className="link-underline">
          Cookie Policy
        </Link>
      </p>
      <div>
        <button type="button" className="pill pill-sm pill-ink" onClick={() => choose('all')}>
          Allow
        </button>
        <button
          type="button"
          className="pill pill-sm pill-soft"
          onClick={() => choose('necessary')}
        >
          No thanks
        </button>
      </div>
    </section>
  );
}
