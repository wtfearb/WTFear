'use client';

import Link from '@/components/site/Link';
import { LEAKS } from '@/lib/content/live';
import Image from 'next/image';
import type React from 'react';
import { useRef, useState } from 'react';

const STEPS = ['We understand', 'We read the numbers', 'We build it'] as const;

/** Pick what hurts. We show what we look at, what the numbers say and what we would build. */
export function Insight(): React.ReactElement {
  const [at, setAt] = useState(0);
  const [on, setOn] = useState(0);
  const row = useRef<HTMLOListElement>(null);
  const l = LEAKS[at] ?? LEAKS[0];
  if (!l) return <></>;
  const top = Math.max(...l.bars.map(([, n]) => n));
  const go = (to: number) => {
    const li = row.current?.children[to] as HTMLElement | undefined;
    li?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };
  return (
    <div className="lv-insight">
      <div className="lv-hurts">
        <p className="lv-label">What hurts most?</p>
        {LEAKS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={i === at}
            onClick={() => {
              setAt(i);
              setOn(0);
            }}
          >
            {x.name}
          </button>
        ))}
      </div>
      <ol
        key={l.name}
        ref={row}
        onScroll={(e) => {
          const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
          setOn(Math.round((scrollLeft / Math.max(1, scrollWidth - clientWidth)) * 2));
        }}
      >
        <li data-on={on === 0 || undefined}>
          <div>
            <p className="lv-label">1. We understand</p>
            <h3 className="lv-xs">Where the facts live today</h3>
            <p className="lv-from">
              {l.from.map((f) => (
                <span key={f}>{f}</span>
              ))}
            </p>
            <ul>
              {l.signs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="lv-asks">
              <small>We ask</small> {l.ask}
            </p>
          </div>
        </li>
        <li className="lv-dark" data-on={on === 1 || undefined}>
          <div>
            <p className="lv-label">
              2. We read the numbers <span className="lv-tag">Example data</span>
            </p>
            <h3 className="lv-xs">{l.chart}</h3>
            <dl>
              {l.bars.map(([k, n]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{n}</dd>
                  <i aria-hidden="true" style={{ '--w': n / top } as React.CSSProperties} />
                </div>
              ))}
            </dl>
            <p className="lv-gap">
              <b>{l.gap[0]}</b> {l.gap[1]}
            </p>
            <p>{l.found}</p>
          </div>
        </li>
        <li className="lv-hot" data-on={on === 2 || undefined}>
          <div>
            <p className="lv-label">
              3. We build it <span className="lv-tag">Sample screen</span>
            </p>
            <h3 className="lv-xs">{l.build}</h3>
            <Image
              src={l.screen}
              alt=""
              width={800}
              height={476}
              sizes="(max-width: 900px) 70vw, 380px"
            />
            <ul>
              {l.parts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Link className="lv-link" href={l.href}>
              How we do it <span aria-hidden="true">→</span>
            </Link>
          </div>
        </li>
      </ol>
      <div className="lv-swipe">
        <p aria-live="polite">
          <b>{on + 1}</b>/3 {STEPS[on]}
        </p>
        <button type="button" disabled={on === 0} onClick={() => go(on - 1)}>
          <span aria-hidden="true">←</span>
          <span className="visually-hidden">Previous card</span>
        </button>
        <button type="button" disabled={on === 2} onClick={() => go(on + 1)}>
          <span aria-hidden="true">→</span>
          <span className="visually-hidden">Next card</span>
        </button>
      </div>
    </div>
  );
}
