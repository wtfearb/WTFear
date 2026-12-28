/** `A or B?` as its two sides, for the pages that set them against each other. */
export function sides(title: string): readonly [string, string] {
  const i = title.indexOf(' or ');
  return i < 0 ? [title, ''] : [title.slice(0, i), title.slice(i + 4)];
}
