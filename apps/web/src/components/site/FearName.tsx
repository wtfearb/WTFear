import { BRAND_FULL_NAME } from '@/lib/brand';
import { TURN } from '@/lib/content/home';
import type React from 'react';
import { PlayOnView } from './PlayOnView';

/**
 * "What The Fear Brains", taken apart: the four words stacked, with the fears people name
 * set beside "Fear" and struck through in vermilion. The word "Fear" itself is never struck.
 * The fears are hidden from screen readers (the paragraph beside it says them), so the heading
 * reads as the brand name.
 */
export function FearName(): React.ReactElement {
  const words = BRAND_FULL_NAME.split(' ');
  return (
    <PlayOnView className="fear-wrap">
      <h2 id="turn-title" className="fear">
        {words.map((w, i) => {
          const last = i === words.length - 1;
          const text = last ? `${w}.` : w;
          return w === 'Fear' ? (
            <span key={w} className="fear-word fear-row">
              {text}{' '}
              <span className="fear-list" aria-hidden="true">
                {TURN.fears.map((f, n) => (
                  <s key={f} className="fear-x" style={{ '--i': n } as React.CSSProperties}>
                    {f}{' '}
                  </s>
                ))}
              </span>{' '}
            </span>
          ) : (
            <span key={w} className="fear-word">
              {text}
              {last ? '' : ' '}
            </span>
          );
        })}
      </h2>
      <p className="turn-meaning">{TURN.meaning}</p>
    </PlayOnView>
  );
}
