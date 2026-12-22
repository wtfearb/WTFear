'use client';

import { HERO_QUESTIONS } from '@/lib/content/home';
import Link from 'next/link';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

/**
 * Hero, right side: the questions owners bring us drop in and pile up, then the pile lifts
 * into answers. CSS runs the whole sequence once; any tap, key press or focus inside the
 * pile skips straight to the answers. The markup is the final layout, so visitors without
 * JavaScript or with reduced motion simply read the answers.
 */
export function HeroPile(): React.ReactElement {
  const [state, setState] = useState<'drop' | 'lifted'>('drop');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const lift = (): void => setState('lifted');
    el.addEventListener('pointerdown', lift);
    el.addEventListener('keydown', lift);
    el.addEventListener('focusin', lift);
    return () => {
      el.removeEventListener('pointerdown', lift);
      el.removeEventListener('keydown', lift);
      el.removeEventListener('focusin', lift);
    };
  }, []);

  return (
    <div ref={ref} className="pile" data-state={state}>
      <ol className="pile-list">
        {HERO_QUESTIONS.map((q, i) => (
          <li key={q.question} className="pile-slot" style={{ '--i': i } as React.CSSProperties}>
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
        ))}
      </ol>
    </div>
  );
}
