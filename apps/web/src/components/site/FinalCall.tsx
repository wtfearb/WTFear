import { STORY_EVENT } from '@/lib/analytics/story-events';
import { FINAL_CALL } from '@/lib/content/home';
import { STUDIO_EMAIL, WHATSAPP_NUMBER_DISPLAY, WHATSAPP_URL } from '@/lib/site-config';
import type React from 'react';
import { DiscussButton } from './DiscussButton';
import { TrackOnReach } from './StoryEvent';

/** The invitation that ends every page (REQUIREMENTS 6.1 item 11). */
export function FinalCall({ source }: { source: string }): React.ReactElement {
  const words = FINAL_CALL.heading.replace('?', '').trim().split(' ');
  const lastWord = words.pop() ?? '';
  const head = words.join(' ');
  return (
    <section aria-labelledby="final-call" className="band final">
      <div className="wrap">
        <div>
          <span className="badge">Start a conversation</span>
          <h2 id="final-call" style={{ marginTop: 20 }}>
            {head}{' '}
            <span className="tail">
              {lastWord}
              <span className="q">?</span>
            </span>
          </h2>
          <p className="prose">{FINAL_CALL.body}</p>
          {/* Reaching the closing call means the visitor scrolled the whole story. */}
          <TrackOnReach event={STORY_EVENT.storyComplete} props={{ source }} />
          <DiscussButton source={source} size="lg" />
          <p className="alt">
            Or WhatsApp{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              {WHATSAPP_NUMBER_DISPLAY}
            </a>
            , or email <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
          </p>
        </div>
        <div className="first-step">
          <div className="first-step-top">
            <span className="num" aria-hidden="true">
              01
            </span>
            <div>
              <b>Your first step</b>
              <span>What happens next</span>
            </div>
          </div>
          <ol>
            {FINAL_CALL.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
