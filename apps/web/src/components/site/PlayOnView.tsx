'use client';

import type React from 'react';
import { useEffect, useLayoutEffect, useRef } from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Plays a section's CSS motion once, the first time it scrolls into view. The server sends
 * no `data-play`, so without JavaScript the content is in its end state. On mount the element
 * becomes `ready` (the start pose); on first sight it becomes `on` (CSS runs the motion).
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
      typeof IntersectionObserver === 'undefined'
    ) {
      el.dataset.play = 'on';
      return;
    }
    el.dataset.play = 'ready';
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.play = 'on';
          io.disconnect();
        }
      },
      { threshold: 0.35 }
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
