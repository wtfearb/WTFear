import { TURN } from '@/lib/content/home';
import type React from 'react';
import { PlayOnView } from './PlayOnView';

/**
 * "What The Fear Brains", taken apart: the four words stacked, with the fears people name
 * set beside "Fear" and struck through in vermilion. The word "Fear" itself is never struck.
 */
export function FearName(): React.ReactElement {
  return (
    <PlayOnView className="fear-wrap">
      <h2 id="turn-title" className="fear">
        <span className="fear-word">What</span>
        <span className="fear-word">The</span>
        <span className="fear-word fear-row">
          Fear
          <span className="fear-list">
            {TURN.fears.map((f, i) => (
              <s key={f} className="fear-x" style={{ '--i': i } as React.CSSProperties}>
                {f}
              </s>
            ))}
          </span>
        </span>
        <span className="fear-word">Brains.</span>
      </h2>
      <p className="turn-meaning">{TURN.meaning}</p>
    </PlayOnView>
  );
}
