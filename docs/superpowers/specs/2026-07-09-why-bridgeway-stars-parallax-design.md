# Why Bridgeway stars + parallax — design spec

**Date:** 2026-07-09 · **Page:** `/why-bridgeway` · **Branch:** `bridgeline-advanced-svg`
**Scope:** additive motion/visual enhancement to the shipped page (spec
`2026-07-08-why-bridgeway-page-design.md`). No shared component is modified.

## Intent

The page's two dark bands read flat next to the starfield hero. Give every dark
surface the SAME sky as the hero (canvas `Starfield`: twinkle, drift, cursor-opposite
parallax), and add a quiet scroll/cursor parallax package across the content sections.
Approved decisions: canvas stars in BOTH dark bands; scroll + cursor package;
approach A (new wrapper pattern + per-section motion; HeroDark and `starfield.tsx`
untouched).

## New pattern: `components/patterns/dark-band-stars.tsx`

`"use client"` component:

```tsx
export function DarkBandStars({ density = 0.7, className = "" }: {
  density?: number;
  className?: string;
})
```

- Renders `<div aria-hidden className={`pointer-events-none absolute inset-0
  overflow-hidden ${className}`}>` containing `<Starfield pointer={pointer}
  density={density} />` (import `Starfield`, type `Pointer` from
  `@/components/starfield`).
- Owns `const pointer = useRef<Pointer>({ x: 0, y: 0, nx: 0, ny: 0 })`.
- In a `useEffect`, attaches a `pointermove` listener to the wrapper's
  `parentElement` (the host section; the wrapper itself is pointer-events-none)
  replicating HeroDark's exact contract (hero-dark.tsx:67-72):
  `nx = (x / rect.width) * 2 - 1`, `ny = (y / rect.height) * 2 - 1`, with x/y
  relative to the parent's bounding rect. Listener removed on cleanup.
- No GSAP needed inside this component; `Starfield` self-handles
  `prefers-reduced-motion` and canvas resize. Stars render on all viewports
  (hero precedent).

Host contract: the parent `<section>` is `relative` (all wb sections already are)
and content must sit above via `relative z-[1]`.

## Section changes

### WbVsGeneric (`wb-vs-generic.tsx`)

- Add `<DarkBandStars />` as first child of the section (before `PageRail`).
- Change `<PageRail>` to `<PageRail className="relative z-[1]">`.
- New scoped `useGSAP` (section ref moves to a plain `useRef`; keep
  `useScrollReveal` — see "Refs" below): inside
  `gsap.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)")`,
  one scrubbed tween on the media-slot wrapper (`.wbv-media` hook class):
  `fromTo(y-drift via yPercent 5 → -5, ease "none", scrollTrigger: trigger section,
  start "top bottom", end "bottom top", scrub 0.8)`. Cleanup: kill tween +
  trigger in the branch return; `mm.revert()` on unmount.

### WbFinalCta (`wb-final-cta.tsx`)

- Add `<DarkBandStars density={0.9} />` as first child.
- `<PageRail className="relative z-[1] flex flex-col items-center text-center">`.
- Same matchMedia-gated scrubbed drift on the content block (`.wbf-content` hook
  wrapping headline + buttons): yPercent 4 → -4, start "top bottom", end
  "bottom top", scrub 0.8.

### WbPillars (`wb-pillars.tsx`)

One new scoped `useGSAP`, single matchMedia branch (same query), containing:

1. **Scroll parallax:** ONE scrubbed timeline (trigger: the grid, start
   "top bottom", end "bottom top", scrub 0.8). Narrow 4/5 cells (`.wbpl-cell-a`)
   drift yPercent 6 → -6; wide cells (`.wbpl-cell-b`) drift yPercent 3 → -3.
   Hook classes are added to the `PILLARS` data (`hookClass` field:
   `"wbpl-cell-a"` for the two 4/5 cells, `"wbpl-cell-b"` for the two wide
   cells; `wbpl` prefix deliberately distinct from WbPath's `wbp-*` hooks).
2. **Hover lift:** per cell, `gsap.quickTo(cell, "y", { duration: 0.4, ease: "lux" })`
   and a scale quickTo (same config); `pointerenter` → y(-6), scale(1.015);
   `pointerleave` → y(0), scale(1). Listeners added in the branch, removed in its
   cleanup. Note: hover y and parallax yPercent compose without conflict (different
   transform channels in GSAP).

Because cells now animate transforms, the label scrim/span stays inside the cell
div (it already does), so lift moves cell + label together.

### WbProof (`wb-proof.tsx`)

- Same matchMedia-gated scrubbed drift on the media column (`.wbpr-media` hook):
  yPercent 5 → -5, trigger section, start "top bottom", end "bottom top", scrub 0.8.

### WbPath (`wb-path.tsx`)

- Inside the EXISTING scrubbed timeline (no new trigger), add one tween at
  position 0: `.wbp-line-soft` drifts `y: 6 → -6` (attr-safe transform via GSAP,
  ease "none", duration 1). The crisp line, nodes, and chips stay exactly
  anchored; only the soft underlay gains depth. Do not drift the SVG container
  (percent-anchored chips would misalign).

### WbHero

Untouched.

## Refs pattern

Sections currently using only `useScrollReveal` gain a second hook. Standard
composition (kids precedent): keep `const ref = useScrollReveal<HTMLElement>()`
on the `<section>` and pass the SAME ref object to `useGSAP({ scope: ref })` —
`useScrollReveal` returns a plain RefObject, so this is safe. New hook classes
(`.wbv-media`, `.wbf-content`, `.wbpl-cell-a`, `.wbpl-cell-b`, `.wbpr-media`) are
bare GSAP selector hooks, no styling.

## Motion rules compliance

- All new tweens: transforms only, inside
  `(min-width: 900px) and (prefers-reduced-motion: no-preference)`, with branch
  cleanup + `mm.revert()`. Mobile/reduced-motion keeps today's resting state.
- Parallax never hides content (yPercent drift only, no autoAlpha).
- Sections now have at most two ScrollTriggers (reveal + parallax): a deliberate,
  kids-page-precedented step past the one-per-section baseline, tuned quieter.
- Stars: canvas only, `aria-hidden`, pointer parallax inert without a pointer.
- WordPress-replicable: canvas + GSAP, no new deps.

## Verification

- `npx tsc --noEmit` clean; `npm run build` clean (no lint script exists).
- Rendered-DOM checks: both dark bands contain a `<canvas>`; PageRails carry
  `z-[1]`.
- Headless screenshots (isolated `--user-data-dir`): stars visible in both dark
  bands at rest; layout unchanged elsewhere; reduced-motion emulation shows
  today's static state (no drifted offsets at rest is NOT required — resting
  yPercent at scroll position is mid-range by design, ±0 at section center).
- Manual (real browser): parallax feel, hover lift, star cursor-shift in bands.

## Out of scope

- HeroDark/starfield.tsx changes; magnetic buttons; scroll-driven star drift
  (the "max interactivity" option was declined); any copy or layout change.
