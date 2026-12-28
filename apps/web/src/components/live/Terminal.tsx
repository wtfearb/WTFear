import { TERMINAL } from '@/lib/content/live';
import type React from 'react';

/** Types itself out in CSS, a line at a time, once it is on screen. */
export function Terminal(): React.ReactElement {
  return (
    <div className="lv-term" data-rise="">
      <p>
        <i />
        <i />
        <i />
        <span>~/your-what-if</span>
      </p>
      <pre>
        {TERMINAL.map((l, i) => (
          <code
            key={l}
            style={{ '--i': i, '--n': l.length } as React.CSSProperties}
          >{`${l}\n`}</code>
        ))}
      </pre>
    </div>
  );
}
