'use client';

import type React from 'react';
import { useEffect, useState } from 'react';

function QuestionText({ text }: { text: string }): React.ReactElement {
  const body = text.endsWith('?') ? text.slice(0, -1) : text;
  return (
    <>
      {body}
      <span className="q-mark">?</span>
    </>
  );
}

/**
 * The questions businesses, startups and people ask about tech, one at a time
 * (REQUIREMENTS 6.1). With reduced motion, four show at once and nothing moves.
 * The box has a fixed height so the cycle never shifts the layout.
 */
export function HeroQuestions({ questions }: { questions: readonly string[] }): React.ReactElement {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);
  // Set by the visible button, so keyboard users can stop the cycle too.
  const [stopped, setStopped] = useState(false);
  const paused = hovered || stopped;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % questions.length), 3600);
    return () => window.clearInterval(id);
  }, [reduced, paused, questions.length]);

  if (reduced) {
    return (
      <ul className="m-0 flex list-none flex-col gap-3 p-0" aria-label="Questions we hear">
        {questions.slice(0, 4).map((q) => (
          <li key={q} className="text-[clamp(1.25rem,2vw,1.625rem)] font-bold leading-tight">
            <QuestionText text={q} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div
      className="flex h-[11rem] flex-col justify-end sm:h-[12.5rem]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mb-1 flex items-center justify-between gap-4">
        <p className="eyebrow m-0">Questions we hear every week</p>
        <button
          type="button"
          onClick={() => setStopped((v) => !v)}
          aria-pressed={stopped}
          className="ring-brand inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-[0.875rem] font-semibold underline underline-offset-4"
        >
          {stopped ? 'Play' : 'Pause'}
          <span className="sr-only"> the changing questions</span>
        </button>
      </div>
      <p
        key={index}
        className="hero-q-item m-0 text-[clamp(1.625rem,3vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
        aria-live="off"
      >
        <QuestionText text={questions[index] ?? ''} />
      </p>
      <span className="sr-only">Questions people bring us: {questions.join(' ')}</span>
    </div>
  );
}
