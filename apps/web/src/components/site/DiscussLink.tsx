'use client';

import { DISCUSS_LABEL } from '@/lib/content/discuss';
import type React from 'react';
import { useDiscuss } from './DiscussProvider';

/**
 * "Discuss your what if" in the bar, the menu, the dock and on Home: opens the popup where the
 * visitor is. Only without a script does it fall back to the form at the end of the page.
 */
export function DiscussLink({
  source,
  className,
  onOpen,
}: {
  source: string;
  className?: string;
  onOpen?: () => void;
}): React.ReactElement {
  const { open } = useDiscuss();
  return (
    // biome-ignore lint/a11y/useValidAnchor: a real link to the closing form when scripts are off
    <a
      href="#start"
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        onOpen?.();
        open({ source });
      }}
    >
      {DISCUSS_LABEL} <span aria-hidden="true">↗</span>
    </a>
  );
}
