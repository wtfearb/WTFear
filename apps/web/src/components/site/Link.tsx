'use client';

import NextLink from 'next/link';
import type React from 'react';
import { type ComponentProps, useState } from 'react';

/**
 * A link that fetches its page when someone reaches for it (mouse over, finger down or keyboard
 * focus). Next.js would fetch every linked page at once, ahead of the pictures on this one.
 */
export default function Link({
  prefetch,
  onPointerEnter,
  onFocus,
  ...rest
}: ComponentProps<typeof NextLink>): React.ReactElement {
  const [near, setNear] = useState(false);
  return (
    <NextLink
      {...rest}
      prefetch={prefetch ?? (near ? null : false)}
      onPointerEnter={(e) => {
        setNear(true);
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        setNear(true);
        onFocus?.(e);
      }}
    />
  );
}
