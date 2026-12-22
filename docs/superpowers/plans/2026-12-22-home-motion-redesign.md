# Home Page Motion Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace three home sections (hero question panel, "What The Fear Brains", "From frustrating problems") with the approved one-time motions: a question pile that lifts into answers, the name with its fears struck through, and six problem-to-solution rows.

**Architecture:** All text is server-rendered in its final layout. Motion uses only CSS `transform` and `opacity`, so there is no layout shift. The hero runs purely on CSS keyframes, with a tiny client island that skips to the end on any tap or key. Sections 2 and 3 share one client wrapper, `PlayOnView`, which marks its element `ready` on mount and `on` when it first scrolls into view. Visitors without JavaScript and visitors with reduced motion see the end state.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, plain CSS in `apps/web/src/app/site.css`, Vitest (node environment, `.test.ts` only, render with `react-dom/server`).

**Spec:** `docs/superpowers/specs/2026-12-22-home-motion-redesign-design.md`

## Global Constraints

- Lighthouse budgets: performance 0.98, accessibility 1.0, LCP under 1.2 s, CLS 0, script under 85 KB.
- No new dependencies. No animation library.
- Animate only `transform`, `opacity` and `clip-path`; never `height`, `top` or `margin`.
- Every motion plays once per page load and never loops.
- `@media (prefers-reduced-motion: reduce)` shows every section in its end state.
- All copy lives in `apps/web/src/lib/content/home.ts`. No new claims; only the restaurant answer says "Done for…".
- The word "Fear" is never struck through.
- Mobile breakpoint: under 768 px.
- Biome: 2 spaces, 100 columns. Files use LF in the index.

## Review Focus

1. **Visitor without JavaScript:** every question, answer, fear and solution is readable in its final position. Tested in Tasks 1 to 3 by asserting server markup has no `data-play` and no `data-state` that hides content.
2. **Keyboard user:** tabbing into the hero lands on an answer link and the pile must already be lifted. Task 1 skips on `focusin`.
3. **Section already in view on load** (anchor link, short screen): `PlayOnView` must still play or show the end state, never stay stuck at `ready`. Task 2 uses an observer that fires on first observe; the CSS `ready` state also has a 3 s fallback animation to the end state.
4. **Long answers on narrow phones:** the panel grows with content because its height comes from the final layout, never a fixed height. Task 1 CSS sets no fixed height.
5. **Font swap shifting the pile:** CLS must stay 0. Task 4 checks CLS in the Lighthouse run.

---

### Task 1: Hero pile that lifts into answers

**Files:**
- Create: `apps/web/src/components/site/HeroPile.tsx`
- Modify: `apps/web/src/app/page.tsx` (replace `<HeroQuestions />` with `<HeroPile />`)
- Modify: `apps/web/src/app/site.css` (add a `.pile` block; delete `.qpanel`, `.qgrid`, `.qcard` and `.qanswer` rules)
- Delete: `apps/web/src/components/site/HeroQuestions.tsx`
- Test: `apps/web/src/__tests__/home-motion.test.ts`

**Interfaces:**
- Consumes: `HERO_QUESTIONS` from `@/lib/content/home` (fields `who`, `question`, `answer`, `href`, `linkLabel`), unchanged.
- Produces: `export function HeroPile(): React.ReactElement` (client component). Its markup: `<div className="pile" data-state="drop">`, containing `<ol className="pile-list">` with one `<li className="pile-slot" style={{'--i': i}}>` per question, wrapping a `<div className="pile-card">`. The slot carries the lift and the card carries the drop, so the two transforms never fight. Each card holds `<small>{who}</small>`, `<p className="pile-q">{question}<span className="q">?</span></p>` and `<p className="pile-a">{answer} <Link href={href}>{linkLabel}</Link></p>`.

- [ ] **Step 1: Write the failing test**

```ts
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { HeroPile } from '@/components/site/HeroPile';
import { HERO_QUESTIONS } from '@/lib/content/home';

const css = readFileSync(path.resolve(__dirname, '../app/site.css'), 'utf8');

describe('HeroPile', () => {
  it('server-renders every question, answer and link', () => {
    const html = renderToStaticMarkup(createElement(HeroPile));
    for (const q of HERO_QUESTIONS) {
      expect(html).toContain(q.question);
      expect(html).toContain(q.answer.replace(/'/g, '&#x27;'));
      expect(html).toContain(`href="${q.href}"`);
    }
    expect(html.match(/class="pile-card"/g)).toHaveLength(4);
  });

  it('only the restaurant answer claims a finished result', () => {
    const done = HERO_QUESTIONS.filter((q) => q.answer.startsWith('Done for'));
    expect(done.map((q) => q.href)).toEqual(['/work/bangaru-vakili']);
  });

  it('shows the end state for reduced motion and hides the 4th card on phones', () => {
    expect(css).toMatch(/prefers-reduced-motion: reduce\)[\s\S]*?\.pile[^{]*\{[^}]*animation: none/);
    expect(css).toMatch(/max-width: 767px\)[\s\S]*?\.pile-slot:nth-child\(4\)\s*\{[^}]*display: none/);
  });
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `pnpm --filter web exec vitest run src/__tests__/home-motion.test.ts`
Expected: FAIL, "Failed to resolve import '@/components/site/HeroPile'".

- [ ] **Step 3: Implement `HeroPile` in `components/site/HeroPile.tsx`**

`'use client'`. Keep the state `const [state, setState] = useState<'drop' | 'lifted'>('drop')` and render it as `data-state`. In a `useEffect`, add `pointerdown`, `keydown` and `focusin` listeners on the pile's root ref that call `setState('lifted')`, and remove them on cleanup. Never read timing in JS; CSS runs the sequence.

- [ ] **Step 4: Add the `.pile` CSS in `site.css`**

These values come from the spec:
- Pile pose and lift (on `.pile-slot`): `animation: pile-lift 500ms ease-out both; animation-delay: 1.8s` (4 × 350 ms + 400 ms). The keyframes go from the pile pose `translateY(calc(var(--i) * -100% + var(--i) * 14px)) rotate(var(--tilt))` to `transform: none`. Slots 1 to 4 get `--tilt` of −3deg, 2deg, −1.5deg and 3deg via `:nth-child`. The backwards fill holds the pile pose until the lift.
- Drop (on `.pile-card`): `animation: pile-drop 420ms cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i) * 350ms)`. The keyframes go from `translateY(-120%)` with opacity 0 to `transform: none` with opacity 1.
- `.pile-a` uses `pile-answer 300ms ease-out both`, delayed 1.9 s, from `opacity: 0; transform: translateY(-6px)` to the end state.
- `.pile[data-state='lifted'] :is(.pile-slot, .pile-card, .pile-a) { animation: none; }`.
- Inside `@media (prefers-reduced-motion: reduce)`: `.pile :is(.pile-slot, .pile-card, .pile-a) { animation: none; }`.
- Inside `@media (max-width: 767px)`: `.pile-slot:nth-child(4) { display: none; }` and a shorter drop (`translateY(-60%)`).
- The final layout is a normal single column with no fixed height. Cards are ink on white with a 1px `--line` border and a 12px radius. No monospace, no all-caps.

- [ ] **Step 5: Swap the component into `app/page.tsx`, delete `HeroQuestions.tsx` and remove the dead `.q*` CSS**

Run: `pnpm --filter web exec tsc --noEmit`
Expected: no errors.

- [ ] **Step 6: Run the tests and confirm they pass**

Run: `pnpm --filter web test`
Expected: all pass, including the 3 new ones.

- [ ] **Step 7: Commit**

```bash
git add apps/web/src/components/site/HeroPile.tsx apps/web/src/app/page.tsx apps/web/src/app/site.css apps/web/src/__tests__/home-motion.test.ts
git rm apps/web/src/components/site/HeroQuestions.tsx
git commit -m "home: hero questions pile up, then lift into answers"
```

---

### Task 2: PlayOnView helper and "What The Fear Brains" taken apart

**Files:**
- Create: `apps/web/src/components/site/PlayOnView.tsx`
- Create: `apps/web/src/components/site/FearName.tsx`
- Modify: `apps/web/src/lib/content/home.ts` (add `fears` to `TURN`)
- Modify: `apps/web/src/app/page.tsx` (turn section: replace the `<h2>` and meaning line with `<FearName />`, keep the paragraphs and the promise)
- Modify: `apps/web/src/app/site.css` (add a `.fear` block)
- Test: `apps/web/src/__tests__/home-motion.test.ts`

**Interfaces:**
- Consumes: `TURN` from `@/lib/content/home`.
- Produces:
  - `TURN.fears: readonly ['too technical', 'too expensive', 'too risky']`.
  - `export function PlayOnView(props: { as?: 'div' | 'li'; className?: string; children: React.ReactNode }): React.ReactElement` (client). It renders the element with no `data-play` on the server. In `useLayoutEffect` it sets `data-play="ready"`. An `IntersectionObserver` with threshold 0.35 sets `data-play="on"` on the first intersection, then disconnects. If `matchMedia('(prefers-reduced-motion: reduce)').matches`, it sets `"on"` straight away.
  - `export function FearName(): React.ReactElement` (server). It renders `<h2 id="turn-title" className="fear">`, holding four `<span className="fear-word">` (What, The, Fear, Brains.). The "Fear" word is followed by `<span className="fear-list">` with three `<s className="fear-x" style={{'--i': i}}>` elements, then `<p className="turn-meaning">{TURN.meaning}</p>`. All of this is wrapped in `PlayOnView`.

- [ ] **Step 1: Write the failing tests (append to `home-motion.test.ts`)**

```ts
import { FearName } from '@/components/site/FearName';
import { TURN } from '@/lib/content/home';

describe('FearName', () => {
  const html = renderToStaticMarkup(createElement(FearName));
  it('renders the name and the three fears, struck', () => {
    for (const w of ['What', 'The', 'Fear', 'Brains.']) expect(html).toContain(w);
    expect(TURN.fears).toEqual(['too technical', 'too expensive', 'too risky']);
    expect(html.match(/<s class="fear-x"/g)).toHaveLength(3);
  });
  it('never strikes the word Fear', () => {
    expect(html).not.toMatch(/<s[^>]*>Fear</);
  });
  it('ships in its end state without JavaScript', () => {
    expect(html).not.toContain('data-play');
  });
});
```

- [ ] **Step 2: Run the tests and confirm they fail**

Run: `pnpm --filter web exec vitest run src/__tests__/home-motion.test.ts`
Expected: FAIL, "Failed to resolve import '@/components/site/FearName'".

- [ ] **Step 3: Add `fears` to `TURN`, then implement `PlayOnView` and `FearName` per the Interfaces block**

- [ ] **Step 4: Add the `.fear` CSS**

- The words are stacked with `display: block` at display size. `.fear-list` sits inline beside "Fear" in `--color-meta` grey; under 768 px it moves to its own line.
- Strike line: `.fear-x` uses `text-decoration: none` and a `::after` line in `#DC381F`, 2px high, scaled `scaleX(0 → 1)` from the left. A `[data-play='ready']` rule sets the fears to `opacity: 0` and the lines to `scaleX(0)`.
- `[data-play='on']` runs `fear-in 250ms ease-out both` on each fear with delay `calc(var(--i) * 300ms)`. It also runs `fear-strike 300ms ease-in both` on its line with delay `calc(var(--i) * 300ms + 250ms)`. The total stays within about 1.5 s.
- Fallback for Review Focus 3: `[data-play='ready']` also runs a 0 ms animation to the end state, delayed 3 s.
- Under reduced motion, every `.fear` animation is `none` and every rule applies its end state.

- [ ] **Step 5: Wire `FearName` into `page.tsx`, then typecheck and run the tests**

Run: `pnpm --filter web exec tsc --noEmit && pnpm --filter web test`
Expected: no errors; all pass.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/site/PlayOnView.tsx apps/web/src/components/site/FearName.tsx apps/web/src/lib/content/home.ts apps/web/src/app/page.tsx apps/web/src/app/site.css apps/web/src/__tests__/home-motion.test.ts
git commit -m "home: What The Fear Brains, with the fears struck through"
```

---

### Task 3: Six problem-to-solution rows

**Files:**
- Create: `apps/web/src/components/site/ProblemRows.tsx`
- Modify: `apps/web/src/app/page.tsx` (replace the `<ul className="cards c3">` in the problems section with `<ProblemRows />`; drop the `Illus` import only if nothing else on the page still uses it)
- Modify: `apps/web/src/app/site.css` (add a `.prow` block)
- Test: `apps/web/src/__tests__/home-motion.test.ts`

**Interfaces:**
- Consumes: `PROBLEMS.tiles` (fields `title`, `kind`, `frustration`, `solution`, `href`) and `PlayOnView` from Task 2.
- Produces: `export function ProblemRows(): React.ReactElement` (server). It renders `<ol className="prows">`, with one `PlayOnView as="li" className="prow"` per tile. Each row holds `<p className="prow-pain">“{frustration}”</p>`, `<span className="prow-line" aria-hidden="true" />` and `<div className="prow-fix"><b>{title}</b><p>{solution}</p><Link href={href}>How we fix it<span className="visually-hidden">: {title}</span></Link></div>`.

- [ ] **Step 1: Write the failing test (append)**

```ts
import { ProblemRows } from '@/components/site/ProblemRows';
import { PROBLEMS } from '@/lib/content/home';

describe('ProblemRows', () => {
  const html = renderToStaticMarkup(createElement(ProblemRows));
  it('renders all six problems with their solutions and links', () => {
    expect(PROBLEMS.tiles).toHaveLength(6);
    expect(html.match(/class="prow"/g)).toHaveLength(6);
    for (const t of PROBLEMS.tiles) {
      expect(html).toContain(t.solution.replace(/'/g, '&#x27;'));
      expect(html).toContain(`href="${t.href}"`);
    }
  });
  it('ships in its end state without JavaScript', () => {
    expect(html).not.toContain('data-play');
  });
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `pnpm --filter web exec vitest run src/__tests__/home-motion.test.ts`
Expected: FAIL, "Failed to resolve import '@/components/site/ProblemRows'".

- [ ] **Step 3: Implement `ProblemRows` per the Interfaces block**

- [ ] **Step 4: Add the `.prow` CSS**

- Desktop is a three-column grid: `1fr 64px 1fr`, with a 1px `--line` divider between rows and no card boxes.
- `[data-play='ready']` sets `.prow-pain` to `opacity: 1`, `.prow-line` to `scaleX(0)` with its origin on the left, and `.prow-fix` to `opacity: .35`.
- `[data-play='on']` animates the line `scaleX(0 → 1)` over 250 ms. Starting at 200 ms, `.prow-pain` fades to `color: var(--color-meta)` and `.prow-fix` fades to opacity 1. Each row's total is about 500 ms.
- Under 768 px: one column, and the line becomes vertical (`scaleY`, origin at the top).
- Reduced motion: the end state, with no animation.
- Include the same 3 s fallback as `.fear`.

- [ ] **Step 5: Wire it into `page.tsx`, then typecheck and run the tests**

Run: `pnpm --filter web exec tsc --noEmit && pnpm --filter web test`
Expected: no errors; all pass.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/components/site/ProblemRows.tsx apps/web/src/app/page.tsx apps/web/src/app/site.css apps/web/src/__tests__/home-motion.test.ts
git commit -m "home: problems become six rows that turn into their solutions"
```

---

### Task 4: Verify against the budgets and in the browser

**Files:** none (fix in the owning task's files if anything fails)

- [ ] **Step 1: Lint, typecheck, test and build**

Run: `pnpm lint && pnpm --filter web typecheck && pnpm --filter web test && pnpm --filter web build`
Expected: all succeed.

- [ ] **Step 2: Run Lighthouse against the production build**

Start `pnpm --filter web start` on port 3000, then run `pnpm dlx @lhci/cli@0.14.x collect --url=http://localhost:3000/ --numberOfRuns=3` and `pnpm dlx @lhci/cli@0.14.x assert --config=lighthouserc.json`.
Expected: assertions pass (performance ≥ 0.98, accessibility 1.0, CLS 0, LCP < 1.2 s).

- [ ] **Step 3: Browser check**

At 1440 px: the pile drops, then lifts by about 2 s, and a click during the drop jumps to the end. Scrolling to the turn section strikes the three fears. Each problem row turns as it enters view.
At 375 px: three hero cards, the fears under "Fear", and single-column rows.
With reduced motion emulated: everything is in its end state on load.
With JavaScript disabled: every text is visible.

- [ ] **Step 4: Report to falcon with screenshots. Do not push; falcon decides when it goes live.**
