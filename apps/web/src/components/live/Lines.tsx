import { isName } from '@/lib/cased';
import type React from 'react';

/** Text for an all-capitals heading in which names keep their own capitals. */
export const cased = (text: string): React.ReactNode =>
  isName(text)
    ? text.split(/(\s+)/).map((w, i) =>
        isName(w) ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: words of a fixed text
          <span key={i} className="lv-name-as-is">
            {w}
          </span>
        ) : (
          w
        )
      )
    : text;

/** `one *word* set apart` becomes that word in the serif italic. */
const mark = (line: string): React.ReactNode[] =>
  line
    .split(/(\*[^*]+\*)/)
    .map((part) =>
      part.startsWith('*') ? <em key={part}>{cased(part.slice(1, -1))}</em> : cased(part)
    );

/** A display heading whose lines rise from behind their own edge when it scrolls into view. */
export function Lines({
  as: H = 'h2',
  id,
  lines,
  size = 'xl',
}: {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  lines: readonly string[];
  size?: 'xl' | 'lg' | 'md';
}): React.ReactElement {
  return (
    <H id={id} className={`lv-lines lv-${size}`}>
      {lines.map((l, i) => (
        <span key={l} style={{ '--i': i } as React.CSSProperties}>
          <span>{mark(l)}</span>{' '}
        </span>
      ))}
    </H>
  );
}
