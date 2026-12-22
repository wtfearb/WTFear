'use client';

import type React from 'react';
import { useEffect, useLayoutEffect, useRef } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Plays a section's CSS motion once, the first time it scrolls into view. The server sends no
 * `data-play`, so without JavaScript the content is in its end state. Content that is already on
 * screen (or above it) when the page loads is left as it is; only content still below the fold
 * is set to its start pose (`ready`) and played (`on`) when it is first seen.
 */
export function PlayOnView({
  as = 'div',
  className,
  children,
}: {
  as?: 'div' | 'li';
  className?: string;
  children: React.ReactNode;
}): React.ReactElement {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined' ||
      el.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }
    el.dataset.play = 'ready';
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.some(
          (e) =>
            e.isIntersecting &&
            (e.intersectionRatio >= 0.35 ||
              e.intersectionRect.height >= (e.rootBounds?.height ?? window.innerHeight) * 0.5)
        );
        if (seen) {
          el.dataset.play = 'on';
          io.disconnect();
        }
      },
      { threshold: [0, 0.1, 0.35] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {children}
    </Tag>
  );
}
