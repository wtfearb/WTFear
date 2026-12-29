/** Kept apart from work.ts, so the filter on /work does not carry every project's story. */
export type Ownership = 'client' | 'own' | 'open';

/**
 * The three groups projects are shown in (falcon, 2026-12-29): client work, our own products, and
 * open-source tools we set up. The group is the only label a project carries.
 */
export const GROUP_LABEL: Readonly<Record<Ownership, string>> = {
  client: 'Business',
  own: 'Tech',
  open: 'Open source',
};
