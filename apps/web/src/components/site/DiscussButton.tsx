'use client';

import { DISCUSS_LABEL } from '@/lib/content/discuss';
import type React from 'react';
import { useDiscuss } from './DiscussProvider';

export interface DiscussButtonProps {
  readonly source: string;
  readonly domains?: readonly string[];
  readonly variant?: 'primary' | 'ink' | 'outline' | 'link';
  readonly size?: 'md' | 'lg';
  readonly label?: string;
  readonly className?: string;
}

/** The one primary action on every page. Opens the popup, never changes page. */
export function DiscussButton({
  source,
  domains,
  variant = 'primary',
  size = 'md',
  label = DISCUSS_LABEL,
  className = '',
}: DiscussButtonProps): React.ReactElement {
  const { open } = useDiscuss();
  return (
    <button
      type="button"
      onClick={() => open({ domains, source })}
      aria-haspopup="dialog"
      className={`${variant === 'link' ? 'mono-link' : `btn btn-${variant}`} ${size === 'lg' ? 'btn-lg' : ''} ${className}`.trim()}
    >
      {label}
    </button>
  );
}
