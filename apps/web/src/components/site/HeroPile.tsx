'use client';

import { HERO_QUESTIONS } from '@/lib/content/home';
import Link from 'next/link';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

const STEP_MS = 8000;
const FIRST_MS = 1200;
const N = HERO_QUESTIONS.length;

/** Where card `i` sits when `top` is the card on top of the pile. */
type Pos = 'top' | 'under-1' | 'under-2' | 'gone' | 'waiting';

/**
 * Where a card sits, counted back from the newest. Like a toast stack: the newest question is
 * in front, the two before it sit behind, the one before those fades out at the back, and the
 * rest wait, unseen, above the pile until it is their turn to drop onto the front.
 */
function posOf(i: number, top: number): Pos {
  const d = (top - i + N) % N;
  if (d === 0) return 'top';
  if (d === 1) return 'under-1';
  if (d === 2) return 'under-2';
  if (d === 3) return 'gone';
  return 'waiting';
}

/**
 * Hero, right side: the questions owners bring us fall one by one onto a pile, each with its
 * answer. Every card shares one spot, so six questions take the height of one card and nothing
 * shifts. It moves on by itself every few seconds while on screen; Pause (or touching, hovering
 * or focusing the pile) stops it so the visitor can read, and Next steps by hand. With reduced
 * motion it starts paused and cards change without moving.
 */
export function HeroPile(): React.ReactElement {
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const steps = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver((e) => setSeen(e.some((x) => x.isIntersecting)), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: `top` restarts the timer after each step.
  useEffect(() => {
    if (paused || held || !seen) return;
    const t = window.setTimeout(
      () => {
        steps.current += 1;
        setTop((v) => (v + 1) % N);
      },
      steps.current === 0 ? FIRST_MS : STEP_MS
    );
    return () => window.clearTimeout(t);
  }, [paused, held, seen, top]);

  return (
    <div
      ref={ref}
      className="pile"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      <ol className="pile-list" aria-label="Questions owners bring us">
        {HERO_QUESTIONS.map((q, i) => {
          const pos = posOf(i, top);
          const hidden = pos !== 'top';
          return (
            <li
              key={q.question}
              className="pile-slot"
              data-pos={pos}
              aria-hidden={hidden || undefined}
              inert={hidden || undefined}
              style={{ '--i': i } as React.CSSProperties}
              onPointerDown={(e) => {
                if (e.pointerType !== 'mouse') setPaused(true);
              }}
            >
              <div className="pile-card">
                <small>{q.who}</small>
                <p className="pile-q">
                  {q.question}
                  <span className="q">?</span>
                </p>
                <p className="pile-a">
                  {q.answer}{' '}
                  <Link href={q.href}>
                    {q.linkLabel}
                    <span className="visually-hidden">: {q.question}?</span>
                  </Link>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="pile-ctrl">
        <button type="button" className="pile-btn" onClick={() => setPaused((p) => !p)}>
          {paused ? 'Play' : 'Pause'}
        </button>
        <span className="pile-count" aria-live={paused ? 'polite' : 'off'}>
          {top + 1} / {N}
        </span>
        <button
          type="button"
          className="pile-btn"
          onClick={() => {
            setPaused(true);
            setTop((v) => (v + 1) % N);
          }}
        >
          Next question
        </button>
      </div>
      <noscript>
        <style>
          {
            '.pile-slot{grid-area:auto!important;opacity:1!important;visibility:visible!important;transform:none!important}.pile-list{gap:12px}.pile-ctrl{display:none}.pile-card>*{visibility:visible!important}'
          }
        </style>
      </noscript>
    </div>
  );
}
