/**
 * Link addresses go into first-party click records without their query string
 * or fragment, because a query can carry what a visitor typed (for example the
 * booking link prefilled with their email address).
 */
export function redactHref(href: string): string {
  const cut = href.search(/[?#]/);
  return cut === -1 ? href : href.slice(0, cut);
}
