'use client';

import { HERO_QUESTIONS } from '@/lib/content/home';
import Link from 'next/link';
import type React from 'react';
import { useState } from 'react';

const START = Math.max(
  0,
  HERO_QUESTIONS.findIndex((q) => q.highlight)
);

/**
 * "Questions we hear": the visitor picks the question closest to theirs and sees, right
 * below, what we would build for it. The cards arrive once on load; everything after that
 * moves only when the visitor picks a question.
 */
export function HeroQuestions(): React.ReactElement {
  const [active, setActive] = useState(START);
  const current = HERO_QUESTIONS[active] ?? HERO_QUESTIONS[0];

  return (
    <div className="qpanel">
      <p className="qpanel-top">
        <span>Questions we hear</span>
        <span>Pick the one that&rsquo;s yours</span>
      </p>
      <ul className="qgrid">
        {HERO_QUESTIONS.map((q, i) => (
          <li key={q.question} style={{ '--i': i } as React.CSSProperties}>
            <button
              type="button"
              className={`qcard${i === active ? ' on' : ''}`}
              aria-pressed={i === active}
              aria-controls="qanswer"
              onClick={() => setActive(i)}
            >
              <small>{q.who}</small>
              <span className="qtext">
                {q.question}
                <span className="q">?</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div id="qanswer" className="qanswer" aria-live="polite">
        <div key={active} className="qanswer-body">
          <p className="qanswer-label">How we&rsquo;d make it work</p>
          <p className="qanswer-text">{current?.answer}</p>
          {current ? (
            <Link href={current.href} className="mono-link">
              {current.linkLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
