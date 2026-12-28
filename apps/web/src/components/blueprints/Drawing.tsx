import type { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import type React from 'react';

/** A blueprint as a drawing sheet: its steps joined by one line, with a title block below. */
export function Drawing({
  blueprint: b,
}: {
  blueprint: (typeof BLUEPRINT_CATALOG)[number];
}): React.ReactElement {
  return (
    <figure className="lv-drawing" data-rise="">
      <ol>
        <li>Request</li>
        {b.checklist.map((s) => (
          <li key={s.stepIndex}>
            <small>Step {s.stepIndex}</small>
            {s.title}
          </li>
        ))}
        <li>Released</li>
      </ol>
      <figcaption>
        <span>
          <small>Check before release</small>
          {b.verificationGate}
        </span>
        <span>
          <small>Drawn by</small>WTFearB
        </span>
        <span>
          <small>Status</small>
          {b.durationLabel}
        </span>
      </figcaption>
    </figure>
  );
}
