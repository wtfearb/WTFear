import { type IllusKey, darkSvg, iconSvg, illusSvg } from '@/lib/illus';
import type React from 'react';

/** A decorative line drawing. Hidden from screen readers; the text beside it carries the meaning. */
export function Illus({
  name,
  variant = 'card',
  className = 'illus',
}: {
  name: IllusKey;
  variant?: 'card' | 'icon' | 'dark';
  className?: string;
}): React.ReactElement {
  const svg =
    variant === 'icon' ? iconSvg(name) : variant === 'dark' ? darkSvg(name) : illusSvg(name);
  // biome-ignore lint/security/noDangerouslySetInnerHtml: static SVG built from constants in lib/illus.ts, no user input.
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
