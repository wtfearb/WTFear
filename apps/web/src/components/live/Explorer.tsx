'use client';

import Link from '@/components/site/Link';
import { SERVICE_TABS, STACK } from '@/lib/content/live';
import type React from 'react';
import { type KeyboardEvent, useState } from 'react';

const arrows = (e: KeyboardEvent<HTMLElement>, at: number, n: number, set: (i: number) => void) => {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!d) return;
  e.preventDefault();
  const next = (at + d + n) % n;
  set(next);
  (e.currentTarget.children[next] as HTMLElement).focus();
};

/** Five kinds of work on the left, what is inside each one on the right. */
export function Explorer(): React.ReactElement {
  const [at, setAt] = useState(0);
  return (
    <div className="lv-explorer" data-rise="">
      <div
        role="tablist"
        aria-label="What we do"
        className="lv-tabs"
        onKeyDown={(e) => arrows(e, at, SERVICE_TABS.length, setAt)}
      >
        {SERVICE_TABS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            role="tab"
            id={`svc-tab-${i}`}
            aria-controls={`svc-panel-${i}`}
            aria-selected={i === at}
            tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
          >
            <small>{`0${i + 1}`}</small>
            {s.name}
          </button>
        ))}
      </div>
      <div className="lv-panels">
        {SERVICE_TABS.map((s, i) => (
          <div
            key={s.name}
            role="tabpanel"
            id={`svc-panel-${i}`}
            aria-labelledby={`svc-tab-${i}`}
            className="lv-panel"
            data-on={i === at || undefined}
            inert={i !== at}
          >
            <p className="lv-label">{`(0${i + 1}/0${SERVICE_TABS.length}) \u2014 What we do`}</p>
            <h3 className="lv-md">{s.name}</h3>
            <p>{s.text}</p>
            <ul className="lv-ticks">
              {s.points.map((p, k) => (
                <li key={p} style={{ '--i': k } as React.CSSProperties}>
                  {p}
                </li>
              ))}
            </ul>
            <div className="lv-panel-foot">
              <ul className="lv-tags">
                {s.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Link className="lv-btn lv-btn-hot" href={s.href}>
                See what’s inside <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tools by layer. Tiles fill from below on hover. */
export function StackGrid(): React.ReactElement {
  const [at, setAt] = useState(0);
  const group = STACK[at] ?? STACK[0];
  return (
    <div data-rise="">
      <fieldset className="lv-chips">
        <legend className="visually-hidden">Which tools to show</legend>
        {STACK.map((g, i) => (
          <button key={g.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            {g.name} <small>{g.items.length}</small>
          </button>
        ))}
      </fieldset>
      <ul className="lv-tiles" key={group?.name}>
        {group?.items.map((t, i) => (
          <li key={t} style={{ '--i': i } as React.CSSProperties}>
            <small>{group.name}</small>
            <b>{t}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
