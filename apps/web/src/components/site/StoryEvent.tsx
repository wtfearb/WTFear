'use client';

import {
  type StoryEventName,
  type StoryEventProps,
  onceSender,
} from '@/lib/analytics/story-events';
import { track } from '@vercel/analytics';
import type React from 'react';
import { useEffect, useRef } from 'react';

/**
 * `<Analytics />` mounts after the page's own components, and `track()` drops
 * events sent before it has set up `window.va`. Setting up the same queue first
 * (Vercel's own snippet for plain HTML sites) keeps those events; the library
 * reuses an existing queue and sends what is in it once its script loads.
 */
function ensureAnalyticsQueue(): void {
  if (window.va) return;
  window.va = (event, properties) => {
    if (!window.vaq) window.vaq = [];
    window.vaq.push([event, properties]);
  };
}

function useOnceSender() {
  const ref = useRef<ReturnType<typeof onceSender> | null>(null);
  if (!ref.current) {
    ref.current = onceSender((name, props) => {
      ensureAnalyticsQueue();
      track(name, props);
    });
  }
  return ref.current;
}

/** Sends `event` once when the page that renders it opens. Renders nothing. */
export function TrackOnOpen({
  event,
  props,
}: {
  readonly event: StoryEventName;
  readonly props: StoryEventProps;
}): null {
  const send = useOnceSender();
  // biome-ignore lint/correctness/useExhaustiveDependencies: sent once per page view by design
  useEffect(() => {
    send(event, props);
  }, []);
  return null;
}

/**
 * Sends `event` once when this point of the page scrolls into view.
 * Renders an empty, zero-size marker; no layout shift and no motion.
 */
export function TrackOnReach({
  event,
  props,
}: {
  readonly event: StoryEventName;
  readonly props: StoryEventProps;
}): React.ReactElement {
  const markerRef = useRef<HTMLSpanElement>(null);
  const send = useOnceSender();

  // biome-ignore lint/correctness/useExhaustiveDependencies: observed once per page view by design
  useEffect(() => {
    const marker = markerRef.current;
    if (!marker || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        send(event, props);
        observer.disconnect();
      }
    });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return <span ref={markerRef} aria-hidden="true" className="block h-0 w-0" />;
}
