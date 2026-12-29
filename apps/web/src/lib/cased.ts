/** Names such as WTFearB, MVPs or SaaS keep their own capitals in an all-capitals heading. */
export const isName = (word: string): boolean => /[a-z][A-Z]|[A-Z]{2}s\b/.test(word);
