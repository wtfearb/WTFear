/**
 * Story events counted with Vercel Web Analytics (plan "Tracking and lead flow").
 * Vercel Analytics is cookie-free and identifies no one, like the popup events
 * already on the site. These events send only the names below, never personal data.
 */
export const STORY_EVENT = {
  /** A visitor opened a case study page (/work/[slug]). */
  caseStudyView: 'case_study_view',
  /** A visitor scrolled to the closing "Have a complex problem worth solving?" call. */
  storyComplete: 'scroll_story_complete',
} as const;

export type StoryEventName = (typeof STORY_EVENT)[keyof typeof STORY_EVENT];
export type StoryEventProps = Readonly<Record<string, string>>;

/**
 * Returns a sender that passes on only its first call, so an event counts once
 * per page view even when React runs effects twice in development.
 */
export function onceSender(
  send: (name: StoryEventName, props: StoryEventProps) => void
): (name: StoryEventName, props: StoryEventProps) => void {
  let sent = false;
  return (name, props) => {
    if (sent) return;
    sent = true;
    send(name, props);
  };
}
