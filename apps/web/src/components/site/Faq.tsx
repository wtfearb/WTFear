import type React from 'react';

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

/** FAQ list on native <details>: no script, keyboard friendly. */
export function Faq({
  items,
  heading = 'Questions business owners ask.',
  note = 'Straight answers. If yours isn\u2019t here, ask it on WhatsApp.',
  white = true,
}: {
  items: readonly FaqItem[];
  heading?: string;
  note?: string;
  white?: boolean;
}): React.ReactElement {
  return (
    <section aria-labelledby="faq-heading" className={`band${white ? ' white' : ''}`}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="badge">Questions</span>
            <h2 id="faq-heading" className="h2">
              {heading}
            </h2>
          </div>
          <p className="side-note">{note}</p>
        </div>
        <div className="faq">
          {items.map((item) => (
            <details key={item.question}>
              <summary>
                <h3 style={{ font: 'inherit' }}>{item.question}</h3>
              </summary>
              <p className="a">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
