import { STORY_EVENT } from '@/lib/analytics/story-events';
import { FINAL_CALL } from '@/lib/content/home';
import { STUDIO_EMAIL, WHATSAPP_URL } from '@/lib/site-config';
import type React from 'react';
import { DiscussButton } from './DiscussButton';
import { TrackOnReach } from './StoryEvent';

/** The invitation that ends every page (REQUIREMENTS 6.1 item 11). */
export function FinalCall({ source }: { source: string }): React.ReactElement {
  return (
    <section aria-labelledby="final-call" className="on-night py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap flex flex-col items-start gap-8">
        <h2 id="final-call" className="display-xl m-0 max-w-[14ch]">
          {FINAL_CALL.heading.replace('?', '')}
          <span className="q-mark">?</span>
        </h2>
        {/* Reaching the closing call means the visitor scrolled the whole story. */}
        <TrackOnReach event={STORY_EVENT.storyComplete} props={{ source }} />
        <DiscussButton source={source} size="lg" />
        <p className="m-0 flex flex-wrap gap-x-6 gap-y-2 text-[1.0625rem] text-[var(--color-night-body)]">
          <span>Or reach us directly:</span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline ring-brand text-white"
          >
            WhatsApp
          </a>
          <a href={`mailto:${STUDIO_EMAIL}`} className="link-underline ring-brand text-white">
            {STUDIO_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
