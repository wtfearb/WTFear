/**
 * Our product demos live in other repositories. The site check of 2026-12-29 found invented
 * customer quotes and compliance claims on them, so no page links to a demo until it is cleaned.
 * To bring one back: clean the demo, then add its address here.
 */
const CLEANED_DEMOS: readonly string[] = [];

export function demoLink(url: string | undefined): string | undefined {
  return url && CLEANED_DEMOS.includes(url) ? url : undefined;
}
