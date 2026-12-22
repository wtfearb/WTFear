import { describe, expect, it, vi } from 'vitest';
import { STORY_EVENT, onceSender } from '../lib/analytics/story-events';

describe('story analytics events', () => {
  it('uses the event names from the implementation plan', () => {
    expect(STORY_EVENT.caseStudyView).toBe('case_study_view');
    expect(STORY_EVENT.storyComplete).toBe('scroll_story_complete');
  });

  it('sends an event only once per page view', () => {
    const send = vi.fn();
    const once = onceSender(send);
    once(STORY_EVENT.caseStudyView, { slug: 'bangaru-vakili', ownership: 'client' });
    once(STORY_EVENT.caseStudyView, { slug: 'bangaru-vakili', ownership: 'client' });
    once(STORY_EVENT.storyComplete, { source: 'home-final' });
    expect(send).toHaveBeenCalledTimes(1);
    expect(send).toHaveBeenCalledWith('case_study_view', {
      slug: 'bangaru-vakili',
      ownership: 'client',
    });
  });

  it('keeps senders independent of each other', () => {
    const send = vi.fn();
    onceSender(send)(STORY_EVENT.storyComplete, { source: 'home-final' });
    onceSender(send)(STORY_EVENT.storyComplete, { source: 'work-final' });
    expect(send).toHaveBeenCalledTimes(2);
  });
});
