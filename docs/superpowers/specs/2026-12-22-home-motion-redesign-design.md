# Home page: three sections that move with the story

Status: draft for falcon's approval, 22 December 2026.

## Intent

falcon finds that the home page reads as a grid of boxes. He wants three sections reworked so that a visitor *feels* the story rather than reading it:

1. **Hero, right side:** a visitor's questions pile up, then lift into answers.
2. **"What The Fear Brains":** a visual instead of two columns of text.
3. **"From frustrating problems to structured solutions":** motion that shows a problem turning into a solution.

The arc these sections serve (CLAUDE.md section 3): the question → the turn (naming the fear) → the way.

## Goals, non-goals, anti-goals

- **Goals:** each section has one clear moment of motion that explains something; the page stops looking like a card kit; mobile gets the same story.
- **Non-goals:** the other home sections, other pages, new content or claims, the visibility plan.
- **Anti-goals:** heavy or looping animation (falcon: "we do not heavy animation but should not look like ai slop"); scroll-jacking or pinned sections; anything that hides content until a script runs; new animation libraries; any answer that claims a result we don't have.

## Constraints

- Lighthouse budgets in `lighthouserc.json`: performance 0.98, accessibility 1.0, LCP under 1.2 s, CLS 0, script under 85 KB. CI fails the PR otherwise.
- Server components first; small client islands only. Browser-native CSS animation, plus IntersectionObserver where motion starts on scroll. No library.
- `prefers-reduced-motion: reduce` shows every section in its end state.
- All text is in the server HTML (good for search and AI readers, and no empty box on first paint).
- Copy lives in `lib/content/home.ts`.

## Approaches considered

| Section | Options | Picked | Why |
| --- | --- | --- | --- |
| Hero right side | Stack stays a heavy pile / stack lifts into answers | **Lift into answers** (falcon) | The hero tells the whole turn from fear to way by itself. |
| What The Fear Brains | A. Name taken apart, fears struck through / B. Before and after / C. Founder photo | **A** (falcon) | All type, fits direction C, needs no new assets. C stays wanted for About once a photo exists. |
| Frustrating problems | A. Six rows, each problem turns into its solution / B. Tab switcher with before-after drawings / C. Scroll-pinned flip | **A** (Claude's call, falcon asked for it) | Lightest motion, reads in one pass, all six problems stay visible, same on phones, removes the grid. B hides five of six and needs six drawings; C is the heavy animation falcon ruled out. |

## The design

### 1. Hero: the pile that lifts

Left half unchanged (headline, agenda line, two buttons, reply line).

Right half, desktop:

```
  ↓  A clinic owner
     What if customers found us on Google?
  ↓    A restaurant
       What if we took orders without paying commission?
  ↓  A startup founder · A shop with a busy team   (tilted pile)
────── then it lifts ──────
  What if customers found us on Google?
  → A fast site and a Google listing kept up to date.        Digital presence
  What if we took orders without paying commission?
  → Done for a family restaurant in Nalgonda.                 Read the story
  …
```

- Four questions (the current `HERO_QUESTIONS`). On load they drop in one at a time from under the navbar, each landing with a small, different tilt (about −3° to +3°), stacking on top of one another. About 350 ms apart, about 1.6 s in total.
- **The lift:** about 400 ms after the last card lands, the pile straightens into a single column and an answer line slides open under each question. The section is then at rest.
- Answers stay honest. Only the restaurant answer says "Done for…" and links to the case study. The others say how we would do it and link to the matching service.
- **The visitor is in charge:** a click or tap on any card during the drop jumps straight to the lifted state. Plays once per page load and never loops.
- **Mobile (under 768 px):** the pile sits under the buttons, with three questions and a shorter drop.
- **Reduced motion:** rendered already lifted.
- **No layout shift:** the panel reserves its final height from the start. Cards animate only `transform` and `opacity`.
- This replaces today's 2×2 picker (`components/site/HeroQuestions.tsx`).

### 2. What The Fear Brains: the name taken apart

```
What
The
Fear      too technical   too expensive   too risky      ← grey, each struck through in vermilion
Brains.

That's what WTFearB stands for.
Every business has a what if. …   (current two paragraphs)
Together, we push past the limits and make your what if work.
```

- The four words are set large and stacked, in the display type.
- When the section first scrolls into view: the three fears appear beside "Fear" in grey, one after another. A vermilion line then draws through each, and "Brains." settles in ink. About 1.5 s, once.
- The word "Fear" itself is never struck, so the brand name stays whole.
- **Mobile:** the fears sit under "Fear".
- **Reduced motion:** fears shown already struck.
- The fear words come from the current copy ("too technical, too expensive, too risky").

### 3. From frustrating problems: six rows

```
"People search for what we do and find our competitors."   ───→   A fast site, a Google listing kept up to date…     Digital visibility
"We do the same five steps by hand, every single order."   ───→   The repeated steps run by themselves…              Easier workflow
… six rows
```

- Six full-width rows replace the six cards and their drawings. The problem sits on the left in the owner's words; the solution sits on the right with its "How we fix it" link.
- As each row scrolls into view: a short line draws from problem to solution, the problem fades to grey and the solution turns to ink. About 500 ms per row, once.
- **Mobile:** problem above, solution below, the line drawn downward.
- **Reduced motion:** end state.
- Uses the current `PROBLEMS` content; the drawings in `Illus.tsx` are no longer used on Home.

## Left to the builder

- Exact timings and easing, within the totals above.
- Class names and whether sections 2 and 3 share one small "play once when seen" client helper.
- Whether section 2 needs any client script at all (a CSS-only start is fine if it can be triggered on view).
- Tests: a unit test that the hero renders all questions and answers in server HTML, and that reduced motion shows the end state. A Lighthouse run before the push.

## Calls Claude made (check these)

- Section 3 option A, at falcon's request.
- Four hero questions on desktop and three on mobile.
- Click or tap during the drop skips straight to the answers.
- Each motion plays once per page load, not once per visit, to avoid storing anything for it.
