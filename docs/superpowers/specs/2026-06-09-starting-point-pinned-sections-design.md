# Starting-point pinned sections — design

Two new standalone section components plus a shared data module. Both reuse the
existing 4-step "starting point" data and follow house conventions
(`lib/motion.ts`, Eyebrow/IconBadge patterns, Tailwind v4, reveal-safety rule).
Neither is placed on a page yet — they are built and verified in isolation.

## Shared data module

`components/sections/_starting-point-data.ts`

- `StartingStep` type: `{ num, title, icon: IconType, body }`.
- `STARTING_STEPS`: the existing 4 steps, verbatim:
  1. Free level test — A quick online test gives a clearer estimate of your current English level.
  2. Adult path fit — You are placed inside the adults route, not inside a generic, mixed-audience setup.
  3. Group-fit logic — Placement is based on level and best-fit availability, not just on filling the next timetable.
  4. Final recommendation — You are guided toward the course path that makes the most sense before payment is completed.
- `STARTING_FINALE` = `"Where you start shapes everything that follows."`

The existing `components/sections/sc-starting-point.tsx` is refactored to import
`STARTING_STEPS` instead of its inline array (no behavior change) so the four
steps have one source of truth.

## Component A — `ScStartingSplit` (split-screen pinned timeline)

File: `components/sections/sc-starting-split.tsx`

### Layout
- Desktop (`min-[900px]`): two columns. Mobile: single-column stack.
- Left column (`max-w-[420px]`): Eyebrow → two-tone Gotham title → subhead →
  micro-nav (4 step labels, each with a dot node) with a vertical SVG path
  tracker alongside the dots. Pinned.
- Right column: vertical stack of 4 step cards (`max-w-[680px]`), each =
  IconBadge + title + body, wrapped in `.wp-timeline-scroll-area`.
- Fixed max-widths, no squashing responsive grids.

### GSAP (desktop, `prefers-reduced-motion: no-preference` only)
1. Pin left column: `ScrollTrigger` `start: "top 12%"`, `end: "bottom 88%"`,
   `pin: leftCol`, `pinSpacing: false`.
2. SVG progress path: secondary colored track `strokeDashoffset` animates
   `totalLength → 0`, `scrub: true`, trigger `.wp-timeline-scroll-area`,
   `start: "top 12%"` / `end: "bottom 88%"` (matches the pin window).
3. Per-card activation loop (4 cards): each ScrollTrigger `start: "top 65%"`,
   `end: "top 35%"` scales the card `0.96 → 1` + `autoAlpha → 1` and toggles
   `.is-active` on the matching left micro-nav node.

### Reveal safety & fallback
- Resting state = visible (cards full opacity/scale at rest). `gsap.from`/`fromTo`
  live only inside the `no-preference` matchMedia branch.
- `gsap.matchMedia()`: `(max-width: 899px)` and `(prefers-reduced-motion: reduce)`
  branches render stacked, fully-visible cards with no pin / no scrub.

### Colors
Navy `#0A0F4C` headers, royal `#2563EB` accents + active dots + progress vector,
slate `--color-text-muted` body.

## Component B — `ScStartingReveal` (cinematic pinned switcher)

File: `components/sections/sc-starting-reveal.tsx`

Self-contained; duplicates `ScPlacement`'s mechanics by request. Driven by the
shared 4-step data.

### Layout
One pinned full-viewport stage. A `.camera-rig` wrapper holds a centered panel
area cycling the 4 steps plus a left dot-nav. An absolute `.wp-catalyst` circle
and a `.wp-cinematic-bg` navy layer sit on top for the finale.

### GSAP (desktop, `no-preference`) — one pinned, scrubbed master timeline
1. Pin the stage: `pin: true`, `scrub`, `start: "top top"`, `end: "+=<computed>"`.
2. Stage 1 — Panel transitions: cycle 4 panels via calculated segment intervals;
   crossfade with 2D translate + scale + `filter: blur(16px) → blur(0px)`. Active
   nav dot tracks the current panel.
3. Stage 2 — Camera dolly zoom: at a defined progress window scale `.camera-rig`
   up toward the active dot focal point (`transformOrigin` from
   `getBoundingClientRect`).
4. Stage 3 — Wave propagation: scale `.wp-catalyst` from the active dot's
   coordinates until it blankets the viewport — radius via `getBoundingClientRect`
   corner-distance math.
5. Stage 4 — Background wash morph: fade out light panels as the wave expands,
   fill with navy, reveal finale headline (`STARTING_FINALE`).

All scales/position sets use `force3D: true`.

### Reveal safety & fallback
`gsap.matchMedia()` with `(prefers-reduced-motion: reduce)` / `(max-width: 899px)`
branch skips the cinematic timeline — renders the 4 steps stacked and the finale
headline statically visible on a dark band, no pin / no wave. Resting = visible.

## Out of scope
- Page placement (no edits to any `app/.../page.tsx`).
- Changes to `ScPlacement` or the layout/behavior of `ScStartingPoint` beyond the
  data import swap.

## Verification
- `tsc --noEmit` clean, `next build` passes.
- Headless (JS-disabled) screenshots prove resting state is fully visible for both
  components. Scroll-driven animation itself is not asserted headlessly (known
  GSAP rAF-ticker "stuck at frame 0" issue in headless Chrome).
