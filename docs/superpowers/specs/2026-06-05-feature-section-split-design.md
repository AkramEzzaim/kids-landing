# Feature section → three independent full-height sections

**Page:** `/adults/speaking-club`
**Date:** 2026-06-05

## Problem

The current `ScFeature` packs the eyebrow + giant title + supporting copy, a
video media block, and the Speaking Club card-with-connector-chips into a single
section. The media block and the card sit **side by side in one viewport** (a
2-column grid). The desired layout is for the video and the card to be **separate,
full-height sections** — never visible in the same viewport. Each fills its own
100vh and snaps into view as you scroll.

## Outcome

Split the single `ScFeature` into **three independent sibling sections**, rendered
in order:

1. **`ScFeatureIntro`** — eyebrow + giant two-tone title + supporting copy.
   Natural height (an intro band, not forced 100vh). Navy gradient.
2. **`ScFeatureVideo`** — the purple media block + play button, **full-bleed:
   100vw × 100vh, edge-to-edge** (no navy padding around it). A Lenis snap target.
3. **`ScFeatureCard`** — the tilted frosted Speaking Club card + connector lines +
   stat chips. **100vh, vertically centered** on the navy gradient. A Lenis snap
   target.

Scrolling top→bottom: intro band, then video fills the viewport, then (snap) the
card fills the viewport. Video and card are **never in the same viewport**.

## Sections in detail

### 1. `ScFeatureIntro` (`components/sections/sc-feature-intro.tsx`)
- Eyebrow `Feature` (dark).
- Giant uppercase two-tone headline: `More than a casual ` + royal-blue
  `conversation group`. Verbatim copy, unchanged.
- Right-aligned supporting paragraph (verbatim, unchanged), left-aligned on mobile.
- Navy gradient background `linear-gradient(180deg, #0a0f4c 0%, #00053e 100%)`,
  soft radial glow top-center (carried from current section), standard vertical
  rhythm `padding: clamp(72px, 10vw, 130px) 0`.
- Keeps `[data-reveal]` scroll-reveal GSAP for eyebrow/title/copy.

### 2. `ScFeatureVideo` (`components/sections/sc-feature-video.tsx`)
- `<section>` is exactly `100vh` tall, `100vw` wide, **no inner padding** — the
  media block fills it edge to edge.
- Media block: `linear-gradient(150deg, #b7b3e6 0%, #9c98d8 100%)`, the
  centered play button (`.ft-play` styling + hover scale carried over),
  `LuPlay` icon.
- `[data-reveal]` reveal on the media block on enter.
- Registered as a Lenis snap target (`align: "center"`).
- **Mobile:** still `100vh` full-bleed (per "full width and height"). Flagged as a
  lot of solid color on a phone; revisit if it feels heavy.

### 3. `ScFeatureCard` (`components/sections/sc-feature-card.tsx`)
- `<section>` `min-height: 100vh` on the navy gradient, contents vertically and
  horizontally centered. Soft radial glow carried over.
- Contains the **exact** existing card composition, moved verbatim:
  - `.ft-stage` positioned area (~420px tall) holding:
  - `.ft-card` — tilted frosted card (`translateY(-50%) rotate(-8deg)`), sheen,
    "Speaking Club" wordmark, "•••• ADULTS" footer.
  - `.ft-chips` — four `.ft-chip-row`s (4 sessions / By level / 790 MDL / Live),
    each = `.ft-line` (dashed) + `.ft-node` (glowing dot) + `.ft-chip` (frosted).
  - `CHIPS` data + `Chip` component move here unchanged.
- All existing GSAP moves here unchanged: connector-wiring timeline
  (lines scaleX, nodes pop, chips fade), node glow pulse, desktop card idle float
  (matchMedia `≥900px`, owns transform `yPercent:-50 + rotation:-8`).
- Registered as a Lenis snap target (`align: "center"`).
- **Mobile (≤899px):** natural height (no forced 100vh), existing stacked
  card/chip restyle preserved (card centered + rotated, chips as a wrapped grid,
  connector lines/nodes hidden).

## Lenis Snap (shared instance)

`Snap` (from `lenis/snap`, already bundled with `lenis@1.3.23`) must attach to the
**same** Lenis instance that `SmoothScroll` creates. That instance is currently
local to `components/smooth-scroll.tsx` and never exposed. So:

### `components/smooth-scroll.tsx`
- Add a module-level store exposing the live Lenis instance:
  - `getLenis(): Lenis | null`
  - `subscribeLenis(cb: (l: Lenis | null) => void): () => void`
- On Lenis create: store instance + notify subscribers. On destroy: store `null` +
  notify. No change to existing smooth-scroll behavior.
- Under `prefers-reduced-motion: reduce`, Lenis is never created → store stays
  `null` → Snap never initializes (graceful no-op).

### `lib/snap.ts`
- A single shared `Snap` instance is created lazily when Lenis becomes available.
- Export `useSnapTarget(ref, options?)` — a hook a section calls on mount to
  register its element as a snap target and unregister on unmount.
  - Subscribes to `subscribeLenis`; when Lenis exists, ensures the shared `Snap`
    exists (`new Snap(lenis, { type: "proximity", duration: 1.0, align default
    "center" })`) and calls `snap.addElement(ref.current, { align: "center" })`.
  - Cleanup: removes the element, unsubscribes; destroys the shared `Snap` when no
    targets remain.
  - Desktop + no-reduced-motion only: the hook checks
    `matchMedia("(min-width: 900px)")` and
    `matchMedia("(prefers-reduced-motion: no-preference)")` before registering.
- `type: "proximity"` (not `"mandatory"`) — snaps when near a section but never
  traps the user mid-scroll. Calmer, on-brand.

`ScFeatureVideo` and `ScFeatureCard` each call `useSnapTarget(sectionRef)`.
`ScFeatureIntro` does **not** snap.

## Page wiring (`app/adults/speaking-club/page.tsx`)

```tsx
<ScHero />
<ScFeatureIntro />
<ScFeatureVideo />
<ScFeatureCard />
```

Update imports accordingly. Remove the old `ScFeature` import.

## File plan

- **Delete** `components/sections/sc-feature.tsx`.
- **Create** `components/sections/sc-feature-intro.tsx`.
- **Create** `components/sections/sc-feature-video.tsx`.
- **Create** `components/sections/sc-feature-card.tsx`.
- **Edit** `components/smooth-scroll.tsx` — add Lenis store.
- **Create** `lib/snap.ts` — shared `Snap` + `useSnapTarget`.
- **Edit** `app/adults/speaking-club/page.tsx` — render the three sections.

## What stays untouched

- Verbatim copy (title, supporting paragraph, chip labels, wordmark).
- All existing GSAP semantics (reveal, connector wiring, node pulse, card float) —
  moved, not rewritten.
- Card absolute positioning + tilt math.
- `ScHero` and the rest of the page.

## WordPress-replicable?

Yes. Lenis + `lenis/snap` run in WP; sections are plain CSS (`100vh`, flex
centering, full-bleed). No framework lock-in beyond the existing stack.

## Trade-offs / flags

- **Scroll height roughly doubles** vs. the old compact section — inherent to "each
  piece its own full-height section."
- **Mobile full-bleed video at 100vh** is a lot of solid color on a phone — kept
  per the explicit "full width and height," flagged for revisit.
- **Snap + Lenis:** native CSS scroll-snap does not work under Lenis; this is why
  we use `lenis/snap` against the shared instance rather than CSS.
