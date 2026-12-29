/** Kept apart from work.ts, so the filter on /work does not carry every project's story. */
export type Ownership = 'client' | 'own';

export const OWNERSHIP_LABEL: Readonly<Record<Ownership, string>> = {
  client: 'Client work',
  own: 'Our product',
};

/** The two groups projects are shown in (falcon, 2026-12-29). */
export const GROUP_LABEL: Readonly<Record<Ownership, string>> = {
  client: 'Business',
  own: 'Tech',
};
