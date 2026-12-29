import { LOOKS, type LookId, loopOf, phoneLoopOf, stillOf } from '@/lib/content/looks';
import Image from 'next/image';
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

/** A project's moving picture. It starts as a still; Motion.tsx swaps in the animation. */
export function Loop({ id, now }: { id: LookId; now?: boolean }): React.ReactElement {
  return (
    <Image
      className="lv-loop-pic"
      src={stillOf(id)}
      alt={LOOKS[id].alt}
      width={960}
      height={572}
      sizes="(max-width: 900px) 94vw, 960px"
      loading={now ? 'eager' : 'lazy'}
      data-loop={`${loopOf(id)}?v=${process.env.PICS_V}`}
      data-loop-phone={`${phoneLoopOf(id)}?v=${process.env.PICS_V}`}
    />
  );
}
