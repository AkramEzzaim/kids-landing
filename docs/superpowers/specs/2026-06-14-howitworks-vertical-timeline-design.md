# How It Works → vertical scroll timeline — design

**Date:** 2026-06-14
**Section:** `components/sections/ie-how-it-works.tsx` (Intensive Adults page, `/adults/intensive-english-course-for-adults`)
**Status:** approved, ready for implementation

## Problem

The current "How it works / Three steps in" section renders the three steps as a
static 3-up card row (`<ol className="… min-[760px]:grid-cols-3">`). It reads as a
feature grid, not a process — no timeline, no draw, no focus, cards undersized.

## Goal

A **vertical timeline**: large cards alternate left/right down a central spine. On
scroll (all scrubbed, reversible):

- an SVG **spine draws** top→bottom,
- each **node lights** when the draw reaches it,
- each **card scales up** approaching viewport center and **back down** leaving it
  (centered card = focus); the scale/opacity *is* the reveal (no separate one-shot),
- cards are **large** (≈half-width, tall, 16:10 media area) — not thumbnails.

## Scope

Replace **only** the `<ol>` card row with the timeline. Keep the `<section>` shell,
navy radial bg, `Eyebrow`, `HedCursorEntry` headline, the two CTA buttons
(`Enroll Now` / `Take Free Level Test`), and the waveform `BridgeLine`. The existing
`useScrollReveal` stays for the header/CTA `[data-reveal]` elements; a new `useGSAP`
block scoped to the timeline drives the scroll motion.

## Decisions (confirmed)

1. **Spine draw uses manual `strokeDasharray`/`strokeDashoffset` via `getTotalLength()`**,
   matching the existing `BridgeLine` convention — **not** `DrawSVGPlugin`.
   `registerGsap()` does not register DrawSVG, and the house pattern already draws SVG
   this way. WordPress-replicable.
2. **Keep all surrounding elements**; swap only the card row.
3. **Project brand tokens / existing blues** (`#7da0ff` accents, navy gradient bg,
   `--color-primary` royal) — not the spec's literal hexes (`#0a1640`, `#2d5bff`…).

## Markup (Tailwind v4 utilities only — no CSS file, no inline `style`)

- `.hiw-timeline` — `relative`.
- Centered spine: `<svg viewBox="0 0 10 1000" preserveAspectRatio="none" aria-hidden>`
  absolutely positioned at `left-1/2 -translate-x-1/2`, full height, `overflow-visible`.
  - gradient `<linearGradient>` `#7da0ff → #2563eb`, soft glow `<filter>`.
  - `.hiw-track` faint path (`M5 0 V1000`), `.hiw-draw` gradient path (same `d`) with glow.
- One `<article className="hiw-row …">` per `HOW_IT_WORKS` step, `i % 2` → right else left.
  Desktop: `min-h-[78vh]`, flex, vertically centered, justify start/end.
  - `.hiw-node` — absolute on the spine (`left-1/2`, desktop), 16px dot, toggled glow.
  - `.hiw-card` — `w-[min(46%,520px)]`, rounded-24, glass bg, border, blur, big shadow.
    Contains `MediaSlot label={…} ratio="16/10" tone="blue" rounded={14}` + body:
    stroke-outline number (`-webkit-text-stroke` via arbitrary class), `<h3>` title,
    `<p>` body. Copy verbatim from `HOW_IT_WORKS`.

Class hooks (`.hiw-draw`, `.hiw-row`, `.hiw-card`, `.hiw-node`) are GSAP query
selectors; styling lives in utility classes. The `.is-on` active state toggles node
glow + card glow ring via classList in `onToggle`.

## Motion (`useGSAP`, scope = timeline ref, `gsap.matchMedia()`)

`matchMedia` keys: `isMobile:"(max-width:760px)"`, `isDesktop:"(min-width:761px)"`,
both ANDed with `(prefers-reduced-motion: no-preference)`.

1. **Spine draw** — `len = path.getTotalLength()`; `gsap.set(draw, {strokeDasharray:len,
   strokeDashoffset:len})`; tween `strokeDashoffset → 0`, `ease:"none"`, ScrollTrigger
   `trigger:.hiw-timeline, start:"top 70%", end:"bottom 60%", scrub:true,
   invalidateOnRefresh:true`.
2. **Per-card scale up→down** — per row, `gsap.timeline({scrollTrigger:{trigger:row,
   start:"top bottom", end:"bottom top", scrub:1, invalidateOnRefresh:true}})`:
   `.fromTo(card,{scale:isDesktop?.8:.92, autoAlpha:.25, y:isDesktop?40:0},
   {scale:1, autoAlpha:1, y:0, ease:"power1.out", duration:.5})`
   `.to(card,{scale:isDesktop?.82:.94, autoAlpha:.4, y:isDesktop?-30:0,
   ease:"power1.in", duration:.5})`.
3. **Node + glow** — per row `ScrollTrigger.create({trigger:row, start:"top 55%",
   end:"bottom 45%", onToggle:(self)=>row.classList.toggle("is-on", self.isActive)})`.

After build: `ScrollTrigger.refresh()`. Cleanup: kill triggers, `clearProps` the spine
dash props, `mm.revert()` on unmount.

## Responsive

- **Mobile (`max-[760px]`)**: spine moves to the left (`left-[22px]`, no translate);
  rows full-width stacked (`min-h-auto`, vertical margin), node on the left rail;
  card `w-full ml-[46px]`. Draw + node-lighting kept; heavy scale dropped (gentle
  `.92→1→.94`, no `y`).

## Reveal-safety (the house rule, and the trap to avoid)

Resting DOM = final visible state. **JS hides things only just-in-time, inside the
motion branch:**

- The `.hiw-draw` path's `strokeDasharray`/`strokeDashoffset` are set **inside** the
  matchMedia callback — so with no JS / reduced motion the spine renders **fully drawn**.
- The card `scale .8 / autoAlpha .25` initial state is applied **only** via the scrubbed
  `fromTo` (immediateRender while the trigger is live) — never as a default class. No JS
  → cards rest at `scale 1`, fully opaque.
- The `.is-on` node-lit state: nodes must be **readable when not lit** (visible dot), and
  the reduced-motion branch adds `.is-on` to every row so all nodes are lit.

Reduced-motion branch (and `if (reduce) return` early path): spine drawn, cards
`scale 1 / autoAlpha 1`, every row `.is-on`. SSR (no `mounted` gate needed — content is
visible by default; we are NOT mount-gating because there is no `display:none`
desktop/mobile swap here, unlike the pinned sections — both layouts are CSS-responsive
on the same DOM).

## Constraints honored

- Navy + blue only, no black. Animate transform / opacity / strokeDashoffset only.
- **Not pinned** — cards travel through the viewport so scale-through-center works.
- 60fps: `will-change:transform` on cards via utility; transforms + opacity + dashoffset.
- `MediaSlot` 16:10 → real photos drop in later, zero layout shift.

## Acceptance checks

- Large alternating cards on a centered spine.
- Spine draws on scroll, reverses on scroll-up.
- Cards scale to ~1.0 at center, down on exit; opacity tracks.
- Nodes light (glow) only while their card is centered.
- Mobile: spine left, cards stacked full-width, lighter scale, draw + nodes work.
- Reduced motion: spine fully drawn, cards scale 1, all nodes lit, no motion.
- `MediaSlot` used; no layout shift; no console errors; `tsc` clean; page 200.
