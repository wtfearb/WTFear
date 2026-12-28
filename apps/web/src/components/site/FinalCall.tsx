import { Composer } from '@/components/home/Composer';
import { Lines } from '@/components/live/Lines';
import { STORY_EVENT } from '@/lib/analytics/story-events';
import { STUDIO_EMAIL, WHATSAPP_NUMBER_DISPLAY, WHATSAPP_NUMBER_E164 } from '@/lib/site-config';
import type React from 'react';
import { TrackOnReach } from './StoryEvent';

/** The close on every page: a big question, and a sentence the visitor can send. */
export function FinalCall({ source }: { source: string }): React.ReactElement {
  return (
    <section id="start" aria-labelledby="final-call" className="lv-start lv-in">
      <div>
        {/* Reaching the closing section means the visitor scrolled the whole story. */}
        <TrackOnReach event={STORY_EVENT.storyComplete} props={{ source }} />
        <p className="lv-label">Have a complex problem worth solving?</p>
        <Lines id="final-call" lines={['Got a', 'what if?', '*Let’s* talk.']} />
        <p className="lv-lede">
          Finish the sentence and send it. We usually reply in 10–20 minutes, and the first call is
          free.
        </p>
        <p className="lv-reach">
          <a href={`mailto:${STUDIO_EMAIL}`}>
            {STUDIO_EMAIL} <span aria-hidden="true">↗</span>
          </a>
          <a href={`tel:${WHATSAPP_NUMBER_E164}`}>
            {WHATSAPP_NUMBER_DISPLAY} <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
      <div className="lv-dark lv-form">
        <p className="lv-label">
          <i className="lv-live" /> Tap the words to change them
        </p>
        <Composer source={source} />
      </div>
    </section>
  );
}
