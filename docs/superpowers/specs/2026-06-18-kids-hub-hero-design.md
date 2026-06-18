# Kids Hub Hero — design spec

**Date:** 2026-06-18
**Scope:** Section 1 (HERO) of the new Kids landing page. Build end-to-end, polished
and verified. Remaining sections come later.

## Intent

Same dark, premium base as the rest of the site (`/adults/speaking-club`,
`/adults/levels-groups`), but the Kids metaphor is a **space voyage** — learning
English as a launch into orbit. Wonder is carried by the illustration + glow; the
layout stays calm and uncluttered. It should delight a child and reassure a parent
in the same frame. Motion register unchanged: weighted, calm, nothing bounces or
spins.

## Files

- **`app/kids/page.tsx`** — route + `metadata`. Renders
  `<main className="page-stack">` → `<KidsHero />` → `<SiteFooter />`, mirroring the
  Adults pages. `ButtonHoverInit` and `SmoothScroll` (Lenis) are already mounted
  globally in `app/layout.tsx`; nothing is re-mounted per page.
- **`components/kids/KidsHero.tsx`** — self-contained `"use client"` hero section,
  rendered inside `<HeroDark bottomRounded>`.

No new dependencies, colors, or fonts. Tailwind v4 utilities + theme tokens only;
GSAP owns animated values. One scoped `<style>` block allowed for the badge/chip
frosted recipe and decorative CSS only — all motion lives in GSAP.

## Layout

`PageRail` wrapper. Two-column grid at `min-[900px]:grid-cols-2` (the codebase
breakpoint convention); below 900px it stacks.

- **Left — text column**, in DOM/reveal order:
  1. Eyebrow badge — reuses the established `.hero-badge` frosted pill recipe.
  2. Two-tone Gotham headline (`<h1 data-h1>`).
  3. Subhead.
  4. Spec chip-row (5 frosted pills) + reveal caption.
  5. CTA pair.
  6. Support line.
- **Right — rocket anchor**: `rocket_kid.png` (exists at `public/rocket_kid.png`,
  403KB) via `next/image`, `priority`, meaningful `alt`. Behind it: a soft radial
  **glow halo** reusing the `--color-primary` radial recipe from `.hero-glow`.
  Beneath it: a shimmering **exhaust beam** element (additive glow). Sized with
  `clamp()` so it never clips on small viewports.
- **Mobile (< 900px):** text first, rocket below at reduced scale; motion reduced.

## Copy (exact, verbatim)

- **Eyebrow:** English for kids
- **Headline:** English classes that feel clear, calm, and worth trusting
- **Subhead:** For parents who want real structure, not lessons that look busy and lead nowhere.
- **Spec chips:** 8 weeks · 3 classes/week · 60 min · groups of 5–8 · 2990 MDL
  (rendered as 5 discrete pills: `8 weeks`, `3 classes/week`, `60 min`, `groups of 5–8`, `2990 MDL`)
- **CTAs:** Get Started (primary) · Talk to Us (dark-ghost)
- **Support line:** Small groups. Clear structure. Stronger foundations from the start.
- **Chip caption (revealed):** Placed by age and level — never just by availability.

## Headline treatment

Rendered as a real `<h1 data-h1>` so `heroReveal()`'s SplitText line-mask path
runs (the `data-h1` branch). The closing phrase **"worth trusting"** is royal blue
(`text-[var(--color-primary)]`); the rest is white on the navy. Gotham, heavy,
tight tracking (`letterSpacing: -0.03em`), `line-height ~1.08`, `text-wrap: balance`,
size `clamp(40px, 6.2vw, 70px)`. Not `HedCursorEntry` — the brief calls for the
SplitText line-mask, which is the `data-h1` entrance.

## Spec chip-row + caption interaction

- 5 frosted pills in a wrapping flex row, reusing the `.hero-badge` frosted recipe
  scaled down (no pulse dot). The whole row is `[data-reveal]`.
- A **caption toggle** under the row, controlled by React `useState`:
  - Desktop: reveals on hover of the row.
  - Mobile/all: reveals on tap/click of a real, focusable control.
  - The trigger carries `aria-expanded`; the caption is **real text in the DOM**
    (not motion-injected) so it is accessible and not motion-dependent. The
    show/hide transition is opacity/height only.

## Motion (one `useGSAP` scoped to the section)

All gated through `gsap.matchMedia()`. Transforms + `autoAlpha` only; target 60fps.

- **`(prefers-reduced-motion: no-preference)`:**
  - Entrance: `heroReveal(scope.current!)` — SplitText line-mask on `[data-h1]`
    after Gotham loads (autoSplit re-measure), plus `[data-reveal]` children
    (eyebrow, subhead, chip-row, CTAs, support line) staggering in
    (`autoAlpha` + y-rise, `lux` ease, stagger 0.06–0.12, distance 20–40px — the
    `M` constants from `lib/motion.ts`).
  - Rocket: slow continuous float loop (~6s yoyo, ±12px, `sine.inOut`) + a
    barely-there ±1.5° sway; a `ScrollTrigger` scrub parallax drifting it up/out
    on scroll.
  - Exhaust: separate additive-glow element, opacity + slight scale shimmer
    (~1.2s yoyo).
  - Stars: `HeroDark` already renders the canvas `Starfield`. Add only a couple of
    decorative DOM star twinkles (opacity/transform loops) so we don't fight the
    canvas — kept sparse.
- **`(prefers-reduced-motion: reduce)`:** `heroReveal` already no-ops its entrance;
  skip float / parallax / shimmer / twinkle entirely. Content rests visible
  (visible-by-default house rule — the resting state is the final state).

## Conventions reused (no new primitives)

- Base: `HeroDark` (navy gradient, canvas starfield, cursor glow, blueprint grid,
  `SiteHeader`), `bottomRounded`.
- `lib/motion.ts`: `registerGsap()`, `useGSAP`, `heroReveal()`, `M` constants,
  `"lux"` CustomEase, `ScrollTrigger`.
- `PageRail` for the centered fluid container.
- `Button` (`variant="primary"` / `variant="ghost" dark`) — circular filler hover
  driven by the global `ButtonHoverInit`.
- `.hero-badge` frosted-pill recipe (eyebrow + chip styling).
- Lenis smooth scroll: already global; ScrollTrigger integrates with it as on the
  existing pages.

## Accessibility & quality

- White (`#ffffff`) headline and `#aab2e0` subhead on the navy — both already used
  on this background elsewhere; AA contrast holds.
- Rocket `alt` is meaningful (e.g. "Bridgeway rocket ascending — the kids English
  course as a launch into orbit").
- Caption is real DOM text with `aria-expanded` on its trigger.
- `next/image` with `priority` for the LCP rocket; `clamp` sizing prevents clipping.

## Out of scope

- Sections 2+ of the Kids page.
- Nav wiring of "For your kids" → `/kids` (can follow later).
- Any real homepage; `app/page.tsx` redirect unchanged.

## WordPress-replicable notes

- GSAP, `next/image`, frosted CSS, ScrollTrigger all transfer. Flag for WP: the
  rocket is a real raster asset (`rocket_kid.png`) — a straight image handoff, not
  3D/code.
