'use client';

import { HERO_WORDS } from '@/lib/content/home';
import { HERO_SITES } from '@/lib/content/live';
import Image from 'next/image';
import type React from 'react';
import { useEffect, useState } from 'react';

function useTurn(count: number, ms: number, wait = 0): [number, number] {
  const [at, setAt] = useState<[number, number]>([0, -1]);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const first = setTimeout(() => {
      id = setInterval(() => {
        if (!document.hidden) setAt(([n]) => [(n + 1) % count, n]);
      }, ms);
    }, wait);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [count, ms, wait]);
  return at;
}

/** The turning word. All of them are stacked, so the line never changes width. */
export function HeroWord(): React.ReactElement {
  const [on, gone] = useTurn(HERO_WORDS.length, 2400);
  return (
    <span className="lv-word">
      {HERO_WORDS.map(({ word }, i) => (
        <em
          key={word}
          aria-hidden={i ? true : undefined}
          data-on={i === on || undefined}
          data-gone={i === gone || undefined}
        >
          {word}
        </em>
      ))}
    </span>
  );
}

/** A small browser that shows our websites and systems, one after another. */
export function HeroSites(): React.ReactElement {
  const [on, gone] = useTurn(HERO_SITES.length, 2600, 2400);
  // The first one paints with the page; the rest are fetched once the page has settled.
  const [rest, setRest] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setRest(true), 2400);
    return () => clearTimeout(id);
  }, []);
  return (
    <div className="lv-sites" aria-hidden="true">
      <p>
        <i />
        <i />
        <i />
        <span key={on}>{HERO_SITES[on]?.name}</span>
      </p>
      <div>
        {(rest ? HERO_SITES : HERO_SITES.slice(0, 1)).map(({ src }, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="(max-width: 900px) 160px, 340px"
            priority={i === 0}
            data-on={i === on || undefined}
            data-gone={i === gone || undefined}
          />
        ))}
      </div>
    </div>
  );
}
