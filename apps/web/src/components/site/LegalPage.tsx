import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageHead, Reader, slugify } from '@/components/live/Parts';
import { FinalCall } from '@/components/site/FinalCall';
import type React from 'react';

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

/**
 * Plain-language legal page. These are drafts for falcon to review with a
 * lawyer before launch (REQUIREMENTS 6.9); they are not legal advice.
 */
export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: readonly LegalSection[];
}): React.ReactElement {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHead lines={[title]}>
          <p>{intro}</p>
          <p className="lv-label">Last updated: {updated}</p>
        </PageHead>
        <Reader parts={sections.map((s) => s.heading)}>
          {sections.map((s) => (
            <section key={s.heading} id={slugify(s.heading)}>
              <h2 className="lv-xs">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </Reader>
        <FinalCall source="legal-final" />
      </main>
      <Footer />
    </>
  );
}
