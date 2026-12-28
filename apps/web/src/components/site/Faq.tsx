import type React from 'react';

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

/** Questions on native <details>: the heading stays in view, no script, keyboard friendly. */
export function Faq({
  items,
  label = 'Questions',
}: {
  items: readonly FaqItem[];
  label?: string;
}): React.ReactElement {
  return (
    <section className="lv-sec lv-in lv-ask" aria-labelledby="faq-heading">
      <div>
        <p className="lv-label">{label}</p>
        <h2 id="faq-heading" className="lv-md">
          Frequently asked <em>questions</em>
        </h2>
      </div>
      <div className="lv-faq">
        {items.map((q, i) => (
          <details key={q.question} name="faq" open={i === 0}>
            <summary>
              <h3>{q.question}</h3>
            </summary>
            <p>{q.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
