'use client';

import { DISCUSS_LABEL } from '@/lib/content/discuss';
import type React from 'react';
import { useDiscuss } from './DiscussProvider';

export interface DiscussButtonProps {
  readonly source: string;
  readonly domains?: readonly string[];
  readonly variant?: 'primary' | 'ink' | 'outline' | 'link';
  readonly label?: string;
  readonly className?: string;
}

/** Orange asks for the conversation, black is the second choice, a line is the third. */
const LOOK = {
  primary: 'lv-btn lv-btn-hot',
  ink: 'lv-btn lv-btn-ink',
  outline: 'lv-btn lv-btn-line',
  link: 'mono-link',
} as const;

/** The one primary action on every page. Opens the popup, never changes page. */
export function DiscussButton({
  source,
  domains,
  variant = 'primary',
  label = DISCUSS_LABEL,
  className = '',
}: DiscussButtonProps): React.ReactElement {
  const { open } = useDiscuss();
  return (
    <button
      type="button"
      onClick={() => open({ domains, source })}
      aria-haspopup="dialog"
      className={`${LOOK[variant]} ${className}`.trim()}
    >
      {label}
    </button>
  );
}
