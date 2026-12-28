import { LOOKS, type LookId, loopOf, stillOf } from '@/lib/content/looks';
import type React from 'react';

/** The project's colours, handed to everything inside it. */
export function lookStyle(id: LookId | undefined): React.CSSProperties | undefined {
  if (!id) return undefined;
  const { deep, main, on, pop, soft } = LOOKS[id];
  return {
    '--deep': deep,
    '--main': main,
    '--on': on,
    '--pop': pop,
    '--soft': soft,
  } as React.CSSProperties;
}

/** A project's moving picture. Visitors who ask for less motion get the still. */
export function Loop({ id, now }: { id: LookId; now?: boolean }): React.ReactElement {
  return (
    <picture className="lv-loop-pic">
      <source media="(prefers-reduced-motion: reduce)" srcSet={stillOf(id)} />
      <img
        src={loopOf(id)}
        alt={LOOKS[id].alt}
        width={960}
        height={572}
        loading={now ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}
