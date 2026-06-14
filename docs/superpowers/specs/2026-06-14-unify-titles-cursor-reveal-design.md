# Unify all section titles on the antigravity cursor reveal

**Date:** 2026-06-14
**Branch:** bridgeline-advanced-svg

## Goal

Every **main section title** reveals in the *antigravity cursor style*:
character-by-character reveal with the site's navy → blue gradient **caret**
riding the reveal frontier, blinking once the title is fully typed. The reveal
is **scroll-scrubbed** (reversible, tied to scroll progress).

This is the existing `CaretScrub` look (`components/patterns/caret-scrub.tsx`)
made universal. `HedCursorEntry` (play-once variant) is the sibling; both share
the identical caret gradient/blink/dark-variant.

## Scope

In: every section's **primary headline** (the big H2/H1). Out: small card `<h3>`
titles, eyebrows, sublines, body copy.

### Title inventory & per-section conversion

| Section | Title copy | Current reveal | Pinned timeline? | Conversion |
|---|---|---|---|---|
| `sc-why` | "Speaking practice matters because confidence does not grow from **recognition alone**" | `HedTwoTone` (static) | No | Use `CaretScrub` component |
| `sc-feature` | "More than a casual conversation group" | standalone `ScrollReveal` (word blur, own ScrollTrigger, not pinned) | No | Use `CaretScrub` component |
| `sc-who` | "Who it's **for**" | `RevealWords` word spans inside pinned `introTl` (scrub 0.35, +=920 pin) | **Yes** | Cursor look in-place |
| `sc-different` | "What makes it different" | `Words` word spans inside pinned `tl` (scrub 0.65, +=10500 pin) | **Yes** | Cursor look in-place |
| `sc-starting-reveal` | "…**your starting point**" finale (`STARTING_FINALE`) | `.wp-reveal-word` spans inside pinned master `tl` (scrub 0.6), stage 4 | **Yes** | Cursor look in-place |

Already on the cursor family (no change): `ie-hero`, `ie-faq`, `ie-final-cta`,
`ie-intensive-means`, `ie-is-this-you` (CaretScrub), `ie-system` (CaretScrub),
`sc-hero`, `ag-hero`, `sc-routes`, `sc-group-learning`, `sc-level-framework`,
`sc-placement`, `sc-starting-split`.

## Approach

Two delivery mechanisms, **one visual language** (identical caret + char
reveal):

### 1. Clean swaps — use the `CaretScrub` component (`sc-why`, `sc-feature`)

These titles are not inside a pinned timeline, so `CaretScrub` (which owns its
own ScrollTrigger) drops in directly. Replace the current headline JSX with
`<CaretScrub lead=… accent=… tone=… size=… />`, splitting the copy into a
lead line + a royal-blue accent line that matches the existing two-tone intent.

### 2. Cursor look in-place — pinned sections (`sc-who`, `sc-different`, `sc-starting-reveal`)

`CaretScrub` cannot be dropped in: it would create a **second** ScrollTrigger
fighting the section's pin. Instead each section keeps its existing pinned,
scrubbed timeline and we replace the *word-blur* reveal with the antigravity
cursor reveal **driven by that same timeline**.

A shared headless helper (`components/patterns/caret-reveal.tsx`) provides:

- `CaretRevealText` — renders a title's characters as `.cr-char` spans + a
  trailing `.cr-caret` (same gradient/blink CSS as CaretScrub/HedCursorEntry,
  `tone` light/dark), with optional two-tone lead/accent coloring. Resting DOM =
  all chars visible (reveal-safe).
- `driveCaretReveal(root, progress)` — given a 0→1 progress, shows the first
  `round(progress * total)` chars, hides the rest, parks/positions the caret at
  the frontier, and toggles the blink class at `progress >= 0.999`. Pure DOM
  writes via `gsap.set`; **no ScrollTrigger of its own**.

Each pinned section calls `driveCaretReveal` from inside its existing timeline:

- `sc-who`: replace the `solidWords` opacity/blur/y tween with a tween of a
  proxy `{p:0}` → `{p:1}` whose `onUpdate` calls `driveCaretReveal(titleEl, p)`,
  placed at the same timeline position (`0.04`) and span as the old reveal. The
  rotation, hold, ghost, and fade-out keep working unchanged.
- `sc-different`: same pattern at the intro phase-0 position (`0.02`), spanning
  `INTRO_REVEAL * 0.85`.
- `sc-starting-reveal`: same pattern at the finale stage-4 position
  (`waveAt + waveDur*0.65`), spanning `finaleSpan * 0.4`. The ghost/`mr` word
  spacing is replaced by inline-block char spans.

For each: the section's initial `gsap.set(words, …)` is replaced with a single
`driveCaretReveal(titleEl, 0)`, and `lockRevealComplete`/finale-lock paths call
`driveCaretReveal(titleEl, 1)`.

## Reveal-safety (unchanged contract)

Resting/SSR/no-JS/reduced-motion/touch DOM = **all characters visible**, caret
present and blinking. The hide-then-reveal only runs inside the existing
`matchMedia`/mounted JS branches (which already gate these pinned sections). The
fallback stacks (`sc-who`, `sc-starting-reveal`, `sc-different` mobile) are
untouched.

## Out of scope / non-goals

- No new ScrollTriggers in pinned sections.
- No change to card `<h3>` reveals, eyebrows, or body copy.
- No change to sections already using the cursor family.
- No copy changes.

## Verification

- `npm run build` clean.
- Real browser: each of the 5 converted titles types in on scroll with the
  gradient caret riding the frontier, blinks when complete, reverses on scroll
  up; pinned sections still pin/hand off correctly; resting state shows the full
  title when JS is disabled.
