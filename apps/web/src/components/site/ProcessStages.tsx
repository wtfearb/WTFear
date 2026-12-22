import { PROCESS } from '@/lib/content/home';
import type React from 'react';
import { Illus } from './Illus';

/** "From questions to solutions": the five stages and what you get from each. */
export function ProcessStages(): React.ReactElement {
  return (
    <>
      <ol className="stages">
        {PROCESS.stages.map((s, i) => (
          <li key={s.name} className={`stage${'afterLaunch' in s ? ' new' : ''}`}>
            <Illus name={s.illus} variant="icon" className="stage-icon" />
            <h3>
              <b>{String(i + 1).padStart(2, '0')}</b>
              {s.name}
            </h3>
            <p>{s.detail}</p>
            {'afterLaunch' in s ? <span className="new-tag">After launch</span> : null}
          </li>
        ))}
      </ol>
      <ul className="gets" aria-label="What you get">
        {PROCESS.stages.map((s) => (
          <li key={s.gets}>
            <b>{s.gets}</b>
            <span>{s.getsDetail}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
