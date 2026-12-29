'use client';

import Link from '@/components/site/Link';
import { LIBRARY, SHOWCASE } from '@/lib/content/live';
import { LOOKS } from '@/lib/content/looks';
import { GROUP_LABEL, OWNERSHIP_LABEL } from '@/lib/content/ownership';
import { toneOf } from '@/lib/content/photos';
import Image from 'next/image';
import type React from 'react';
import { useEffect, useState } from 'react';
import { lookStyle } from './Loop';

interface Card {
  readonly name: string;
  readonly whose: string;
  readonly tag: string;
  readonly photo: string;
  readonly style: React.CSSProperties | undefined;
}

const SETS: readonly { readonly name: string; readonly items: readonly Card[] }[] = [
  {
    name: GROUP_LABEL.client,
    items: SHOWCASE.map((c) => ({
      name: c.name,
      whose: OWNERSHIP_LABEL.client,
      tag: c.tag,
      photo: LOOKS[c.look].photo,
      style: lookStyle(c.look),
    })),
  },
  {
    name: GROUP_LABEL.own,
    items: LIBRARY.map((p) => ({
      name: p.name,
      whose: OWNERSHIP_LABEL.own,
      tag: p.what,
      photo: p.image,
      style: { '--deep': '#0b0b0d', '--main': toneOf(p.image) } as React.CSSProperties,
    })),
  },
];

/** Phone hero: a small hand of work cards. Tap the front one to bring up the next. */
export function Deck(): React.ReactElement {
  const [set, setSet] = useState(0);
  const [at, setAt] = useState(0);
  const items = SETS[set]?.items ?? [];

  // biome-ignore lint/correctness/useExhaustiveDependencies: a tap restarts the wait
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!document.hidden) setAt((n) => (n + 1) % items.length);
    }, 3200);
    return () => clearInterval(id);
  }, [items.length, at]);

  const front = items[at] ?? items[0];
  return (
    <div className="lv-deck">
      <div className="lv-seg">
        {SETS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={i === set}
            onClick={() => {
              setSet(i);
              setAt(0);
            }}
          >
            {s.name} <small>{s.items.length}</small>
          </button>
        ))}
      </div>
      <div className="lv-hand">
        {items.map((c, i) => (
          <button
            key={c.name}
            type="button"
            className="lv-hand-card"
            style={c.style}
            data-pos={(i - at + items.length) % items.length}
            aria-label={`${c.name}. Show the next one`}
            onClick={() => setAt((n) => (n + 1) % items.length)}
          >
            <span className="lv-hand-top">
              <span>{c.whose}</span>
              <span>{c.tag}</span>
            </span>
            <span className="lv-hand-shot">
              <Image src={c.photo} alt="" fill sizes="360px" />
            </span>
            <span className="lv-hand-name">{c.name}</span>
          </button>
        ))}
      </div>
      {front ? (
        <p className="lv-hand-foot">
          <span aria-hidden="true">
            {items.map((c, i) => (
              <i key={c.name} data-on={i === at || undefined} />
            ))}
          </span>
          <Link href="/work">All work →</Link>
        </p>
      ) : null}
    </div>
  );
}
