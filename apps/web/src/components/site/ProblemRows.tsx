import { PROBLEMS } from '@/lib/content/home';
import Link from 'next/link';
import type React from 'react';
import { PlayOnView } from './PlayOnView';

/**
 * Six problems, each in the owner's words, turning into its solution as the row comes into
 * view: a line draws across, the problem fades to grey and the solution comes forward.
 */
export function ProblemRows(): React.ReactElement {
  return (
    <ol className="prows">
      {PROBLEMS.tiles.map((t) => (
        <PlayOnView key={t.title} as="li" className="prow">
          <p className="prow-pain">&ldquo;{t.frustration}&rdquo;</p>
          <span className="prow-line" aria-hidden="true" />
          <div className="prow-fix">
            <h3 className="prow-title">{t.title}</h3>
            <p>{t.solution}</p>
            <Link href={t.href} className="mono-link">
              How we fix it<span className="visually-hidden">: {t.title}</span>
            </Link>
          </div>
        </PlayOnView>
      ))}
    </ol>
  );
}
