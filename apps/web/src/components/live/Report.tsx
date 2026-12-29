'use client';

import { REPORTS } from '@/lib/content/live';
import type React from 'react';
import { useState } from 'react';

/** What an Instaauto owner sees. Every number here is an example, and says so. */
export function Report(): React.ReactElement {
  const [at, setAt] = useState(0);
  const r = REPORTS[at] ?? REPORTS[0];
  if (!r) return <></>;
  const top = Math.max(...r.curve);
  const pts = r.curve.map((v, i) => [i * 112 + 20, 150 - (v / top) * 118] as const);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');
  const rate = Math.round((r.clicks / r.dms) * 100);
  return (
    <>
      <div className="lv-pick">
        <p className="lv-label">Try it: pick a keyword</p>
        {REPORTS.map((x, i) => (
          <button key={x.keyword} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            <small>{`0${i + 1}`}</small>
            <b>{x.keyword}</b>
            <span>{x.reel}</span>
            <i>{x.comments}</i>
          </button>
        ))}
      </div>
      <div className="lv-report" key={r.keyword}>
        <header>
          <p className="lv-label">
            <i className="lv-live" /> Instaauto report
          </p>
          <span className="lv-tag">Sample · example data</span>
        </header>
        <div className="lv-report-who">
          <span aria-hidden="true">#</span>
          <p>
            <b>“{r.keyword}”</b>
            <small>{r.reel}</small>
          </p>
          <svg viewBox="0 0 64 64" role="img" aria-label={`${rate}% opened the link`}>
            <circle cx="32" cy="32" r="27" pathLength="100" />
            <circle cx="32" cy="32" r="27" pathLength="100" strokeDasharray={`${rate} 100`} />
            <text x="32" y="37">
              {rate}%
            </text>
          </svg>
        </div>
        <dl>
          {(
            [
              ['Comments', r.comments],
              ['DMs sent', r.dms],
              ['Link opened', r.clicks],
              ['Orders', r.orders],
            ] as const
          ).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <figure>
          <figcaption className="lv-label">Comments answered · first six hours</figcaption>
          <svg viewBox="0 0 600 170" aria-hidden="true">
            <path className="lv-area" d={`${line}L580 160L20 160Z`} />
            <path className="lv-line" d={line} pathLength="1" />
            {pts.map(([x, y], i) => (
              <circle key={x} cx={x} cy={y} r="5" style={{ '--i': i } as React.CSSProperties} />
            ))}
          </svg>
        </figure>
        <div className="lv-dm">
          <p>
            <small>Comment</small>
            {r.keyword}
          </p>
          <p>
            <small>DM, sent for you</small>
            {r.reply}
          </p>
        </div>
      </div>
    </>
  );
}
