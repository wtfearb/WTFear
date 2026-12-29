import { Lines } from '@/components/live/Lines';
import { at } from '@/components/live/Parts';
import { FOUNDERS, FOUNDERS_PHOTO } from '@/lib/content/home';
import Image from 'next/image';
import type React from 'react';

/** Who you work with: three names and one sentence (falcon, 2026-12-29). No cards, no stand-in faces. */
export function People(): React.ReactElement {
  const [a, b, c] = FOUNDERS;
  return (
    <section className="lv-dark lv-sheet" aria-labelledby="people-title">
      <div className="lv-in">
        <div className="lv-head">
          <div>
            <p className="lv-label">Who you work with</p>
            <Lines id="people-title" size="md" lines={['Brilliant *minds,*', 'on your side']} />
          </div>
          <p>
            They understand your problem first. Then they help your business grow, scale and solve
            what is already slowing it down.
          </p>
        </div>
        {FOUNDERS_PHOTO ? (
          <Image
            className="lv-people-photo"
            src={FOUNDERS_PHOTO}
            alt={`${a.name}, ${b.name} and ${c.name}, the founders of WTFearB`}
            width={1520}
            height={860}
            sizes="(max-width: 1520px) 100vw, 1440px"
          />
        ) : null}
        <ul className="lv-names">
          {FOUNDERS.map((f, i) => (
            <li key={f.name} data-rise="" style={at(i)}>
              {f.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
