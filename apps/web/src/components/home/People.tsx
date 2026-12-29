import { Lines } from '@/components/live/Lines';
import { at, two } from '@/components/live/Parts';
import { COMMITMENTS, FOUNDERS, FOUNDERS_PHOTO } from '@/lib/content/home';
import Image from 'next/image';
import type React from 'react';

/** Who you work with. The photo space is labelled until the real one exists; no stand-in faces. */
export function People(): React.ReactElement {
  const [a, b, c] = FOUNDERS;
  return (
    <section className="lv-dark lv-sheet lv-people" aria-labelledby="people-title">
      <div className="lv-in">
        <div className="lv-head">
          <div>
            <p className="lv-label">Who you work with</p>
            <Lines id="people-title" size="md" lines={['Three founders,', 'no *handoffs*']} />
          </div>
          <p>
            You are never passed to an account manager or a junior. From the first 30-minute call,
            you talk to the three people who plan and build your project.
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
        <ul className="lv-three">
          {FOUNDERS.map((f, i) => (
            <li key={f.name} data-rise="" style={at(i)}>
              <p className="lv-label">
                <span>Founder</span>
                <span>{two(i + 1)}</span>
              </p>
              {FOUNDERS_PHOTO ? null : <i aria-hidden="true">{f.name[0]}</i>}
              <h3 className="lv-md">{f.name}</h3>
              <p>{f.role}</p>
            </li>
          ))}
        </ul>
        <ul className="lv-tags">
          {COMMITMENTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
