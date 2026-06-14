# Advanced BridgeLine SVG — design

**Date:** 2026-06-14
**Page:** `/adults/intensive-english-course-for-adults` (the last developed page)
**Goal:** Re-engineer the page's only hand-built SVG — the shared `BridgeLine`
component — from single 2px hairline strokes into **advanced, layered,
animation-ready artwork** (gradients, glow filters, texture, named animatable
parts), driven on scroll with the free GSAP SVG plugins.

---

## 1. Context & problem

The Intensive-Adults page composes six sections. Its hand-built SVG story is
**one shared component**, `components/patterns/bridge-line.tsx`, used in five of
them. Each call renders a **single `<path>`** with a 2px stroke that draws on
scroll via `stroke-dashoffset`. Together the five segments read as one continuous
"bridge" threading the page:

| Shape | Section file | Narrative |
|---|---|---|
| `arc` | `ie-hero.tsx` | brand arc — start of the bridge |
| `climb` | `ie-is-this-you.tsx` | a route that rises then plateaus ("the right level") |
| `span` | `ie-system.tsx` | the suspension span (the peak — "the system") |
| `waveform` | `ie-how-it-works.tsx` | a 5-beat pulse ("5 classes a week") |
| `land` | `ie-final-cta.tsx` | a descending line anchoring the final CTA |

The pasted asset brief and the in-repo GSAP playbook
(`references/bridgeway-gsap-animation-playbook.md`) both call this out: **a single
line is a failure.** They ask for layered geometry, gradients, masks, glow
filters, texture, milestone nodes, a suspension-bridge build, a waveform, and a
MotionPath traveler — all structured up front to animate with DrawSVG / MorphSVG /
MotionPath.

The page has **no other inline SVG drawings**. The other visuals are `MediaSlot`
image placeholders (asset-handoff stand-ins) and Lucide icons — explicitly out of
scope here.

## 2. Goals / non-goals

**Goals**
- Rebuild all five `BridgeLine` shapes into advanced, multi-layer SVG artwork that
  meets the brief's "advanced" bar (layers + gradients + depth + filters + masks +
  stroke craft + texture).

> **HARD RULE — no simple drawing.** A single stroked path is a failure for *every*
> shape, including `land` and `waveform`. Each shape MUST combine **at least four**
> of: (1) multiple layered `<g>` depth groups, (2) gradient fills/strokes
> (`linearGradient` + `radialGradient`), (3) a glow filter (`feGaussianBlur` +
> `feMerge`), (4) a mask or clipPath, (5) variable stroke widths / dashed accents
> (not a uniform hairline), (6) repeated texture (ties/nodes/ticks via `<pattern>`
> or explicit geometry). The current 2px uniform line is the baseline we are
> replacing — it must not survive in any shape. Implementation review checks this
> per shape before the work is called done.
- Keep the **single shared component**, the **same props** (`shape`, `on`,
  `className`), and the **same five call sites** — zero edits in the section files.
- Animate on scroll with the official, now-free GSAP SVG plugins (DrawSVG,
  MorphSVG, MotionPath), registered once in `lib/motion.ts`.
- Stay WordPress-replicable: GSAP-only SVG manipulation, no 3D, no backend, no
  raster/base64.
- Resting state = final state (content visible by default; reduced-motion and
  no-JS look intentional).

**Non-goals**
- No changes to `MediaSlot`, Lucide icons, or section copy/layout.
- No new npm dependencies (all three plugins ship in installed `gsap@^3.15`).
- No new standalone per-shape components — the upgrade lands **in place** inside
  `BridgeLine`.
- Not adding the brief's extra decorative assets (ambient constellation field,
  glass-card corner flourishes) — they are not on the page today and were scoped
  out.

## 3. Architecture

`BridgeLine` stays one shared client component. It changes from "render one
`<path>`" to "render the layered artwork registered for `shape`."

```
components/patterns/bridge-line.tsx
  ├─ shared <defs> (built once, in the rendered SVG)
  │    ├─ linearGradient  #blg-cab      main cable / stroke gradient (blue-l → blue)
  │    ├─ linearGradient  #blg-cab-soft faint secondary cable
  │    ├─ radialGradient  #blg-halo     soft glow halo (low-opacity falloff)
  │    ├─ filter          #blg-glow     feGaussianBlur + feMerge (cable/node glow)
  │    ├─ pattern         #blg-ties     vertical suspender ties (repeated <line>)
  │    └─ mask(s)         per-shape reveal masks where a wipe helps
  ├─ SHAPES registry  (one entry per shape)
  │    each returns: { layers: JSX, anim: AnimMeta }
  │    layers = <g> groups by depth:  bg halo → structure → foreground draw → nodes
  │    anim   = { drawSelectors[], morphPair?, routeId?, nodeSelectors[] }
  └─ useGSAP → one scrubbed ScrollTrigger that reads anim and builds the timeline
```

**viewBox & scaling.** Keep `viewBox="0 0 1200 120"` so existing `className`
sizing/placement at each call site is unchanged. Render **a single connector SVG**
with `preserveAspectRatio="none"` (cables/deck/ties stretch full-bleed, as today).
ALL detail — cables, ties, AND round detail (nodes, tower caps, traveler dot) —
lives in this one stretched SVG so node x-positions align EXACTLY with the cable
they sit on. Stroke detail uses `vectorEffect="non-scaling-stroke"` to keep stroke
widths uniform under the horizontal stretch. No transforms are baked into path
point data (so MorphSVG point-for-point morphs stay valid).

> **Revised 2026-06-14 (post code-review).** An earlier draft used a SECOND,
> non-stretched overlay SVG (`xMidYMid meet`) for round detail. That misaligns
> nodes from cables by ~200–300px on a wide-short box (`meet` uniformly scales the
> 1200-wide viewBox down to fit the ~50px height, then centers it — the connector
> uses the full width). x-alignment matters far more than perfectly round dots, so
> we use **one stretched SVG** and counter the horizontal stretch on the round
> elements (see §6) instead.

**Theming.** `on="dark"` → light-blue artwork on navy; `on="light"` → royal-blue
on light. Driven by the existing tokens (`#7da0ff`, `#2563eb`, navy family) — no
`#000` anywhere. Gradient stops reference these literals (Tailwind-v4 project; the
SVG lives in component JSX, so plain attribute colors, not utility classes, are
correct here).

**Naming (animation-readiness, mandatory).** Stable ids/classes on every
animatable part:
- `.draw` — every draw-on path (real `<path>` stroke, single consistent start
  point + direction).
- morph pairs given comparable structure and an explicit comment
  `{/* morph: #bridge-arc -> #bridge-deck */}`.
- `#route` — a clean, single, unstyled-for-motion path for the MotionPath
  traveler.
- `.node` — milestone/anchor circles that pulse.
- `.float-layer` — depth groups for optional parallax.

**Accessibility.** Whole SVG stays `aria-hidden` (decorative). `role="img"` +
`<title>` added per the brief for the cases where it reads as a standalone mark;
purely decorative sub-layers stay `aria-hidden`.

## 4. The five shapes (what each rebuild contains)

All on `viewBox 0 0 1200 120`. Each combines ≥4 of the brief's "advanced"
ingredients.

1. **`arc` (hero) — brand arc → suspension bridge.**
   Background halo ellipse (`#blg-halo`). A thin brand **arc** `#bridge-arc`
   (`.draw`) that morphs into the bridge **deck/cable** `#bridge-deck`. Two
   **towers** (variable-width strokes, `non-scaling-stroke`). **Suspender ties**
   via `#blg-ties` pattern over a thin deck rect. Main cable drawn with
   `#blg-cab` gradient under `#blg-glow`.
   *Animate:* DrawSVG the arc → MorphSVG `#bridge-arc → #bridge-deck` → DrawSVG
   ties + towers → pulse cable glow.

2. **`climb` (is-this-you) — level path, climb → plateau.**
   Gradient stroke route rising through 2–3 steps then leveling, soft glow on the
   plateau segment. 3 **milestone `.node`s** sitting on the path.
   *Animate:* DrawSVG the path on scrub; each `.node` pulses (scale + glow) as the
   draw frontier passes it.

3. **`span` (system / the peak) — suspension span + traveler.**
   The fullest build: layered main cable + soft secondary cable (depth/opacity
   falloff), towers, ties, glow. A clean `#route` path for the traveler and a
   `.traveler` dot.
   *Animate:* DrawSVG the cables, then `.traveler` follows `#route` via MotionPath
   across the span (the playbook's "traveler crossing").

4. **`waveform` (how-it-works) — calm 5-beat pulse.** *(no-simple-drawing applies)*
   Layered: a soft `#blg-halo` band behind, a faint **secondary echo** wave
   (`#blg-cab-soft`, low opacity) for depth, the primary **gradient** waveform
   (`#blg-cab`) under `#blg-glow`, a dashed/ticked **baseline** (variable weight,
   not a hairline), and **5 beat-`.node`s** seated on the peaks. Provide both a
   flat baseline `#wave-flat` and the `#wave-active` waveform as a MorphSVG pair
   (comparable point counts). → uses gradients + glow + depth layers + texture
   (nodes/ticks) = clears the four-ingredient bar.
   *Animate:* MorphSVG `#wave-flat → #wave-active`; peaks/nodes glow in on a small
   stagger. (DrawSVG fallback if morph unavailable.)

5. **`land` (final CTA) — descent into anchor.** *(no-simple-drawing applies)*
   Layered: `#blg-halo` glow pool at the anchor, a **gradient** descent cable
   (`#blg-cab`) under `#blg-glow` with **variable stroke width** thickening toward
   the anchor, a faint parallel **guy-line** accent (dashed) for depth, **suspender
   ties** fading out as the deck ends (`#blg-ties`), and a soft **anchor `.node`**
   (concentric ring + core). → gradients + glow + depth + texture/dashes = clears
   the bar; never a lone descending line.
   *Animate:* DrawSVG the descent + guy-line; anchor node, ring, and halo
   fade/scale in at the end.

## 5. Animation wiring

**Registration.** Add `DrawSVGPlugin`, `MorphSVGPlugin`, `MotionPathPlugin` to the
single `gsap.registerPlugin(...)` call in `registerGsap()` in `lib/motion.ts`.
Verified present: `node_modules/gsap/{DrawSVGPlugin,MorphSVGPlugin,
MotionPathPlugin}.js` (gsap `^3.15`). One-line change; registered once via the
existing `registered` guard.

**Per-shape timeline.** Inside `BridgeLine`'s `useGSAP`, replace the current
single `gsap.to(path, …)` with a timeline built from the shape's `anim` metadata.
Unchanged contract:
- still **one ScrollTrigger**, `scrub: true`, reversible, `invalidateOnRefresh`;
- still gated by
  `mm.add("(min-width:900px) and (prefers-reduced-motion: no-preference)", …)`;
- same cleanup (`tween/timeline.scrollTrigger?.kill()`, `kill()`, `clearProps`).

**Graceful degradation.** Timeline construction is defensive: if a plugin is
absent or the shape has no morph/route, that step is skipped and the **static
final artwork** remains (already the resting state). Reduced-motion and `<900px`
show the full artwork with no animation. This preserves the CLAUDE.md
"visible-by-default / never leave content hidden" rule.

## 6. WordPress-replicability & risk

- Pure GSAP SVG manipulation → transfers to WP verbatim (GSAP runs fine there; all
  plugins free since 2025-04).
- No raster/base64, no 3D, no backend. Inline SVG grows modestly per section
  (hand-optimized, 2–3 decimal precision) — acceptable.
- One real bug class to watch: `preserveAspectRatio="none"` stretches geometry, so
  round nodes/towers drawn as true circles in user space render elliptical
  (horizontally stretched, since the box is wide-short ≈ 13:1 to 22:1 vs the 10:1
  viewBox). **Decision (revised post code-review):** draw nodes/towers/traveler in
  the SAME stretched connector SVG (so x-positions align exactly with the cable),
  and counter the horizontal stretch by drawing each node as an **`<ellipse>` with
  `rx ≈ 0.55·ry`** instead of a circle — it reads as a round dot across the call
  sites' aspect range, and the soft glow halo hides any residual ovalness. The
  earlier two-SVG-overlay idea is abandoned because `meet` scaling misaligned the
  overlay from the cable by ~200–300px (x-alignment matters more than perfect
  roundness for ~5px decorative dots). Validate visually that nodes sit ON their
  cable and read as round.

## 7. Testing / verification

GSAP's rAF ticker is unreliable in headless Chrome here (CLAUDE.md), so:
1. **No-simple-drawing gate (per shape).** Confirm each of the five shapes combines
   ≥4 advanced ingredients (§2 hard rule) and that **no shape is a single uniform
   stroke**. If any shape reduces to one hairline path, it fails review.
2. `npm run build` / typecheck clean (no plugin/type regressions).
3. Resting layout (JS off / reduced-motion): every shape looks intentional and
   complete, no clipped glyphs/paths.
4. Real-browser scrub pass: each section's draw / morph / traveler / node-pulse
   fires and reverses smoothly; `on="dark"` vs `on="light"` palettes correct.
5. No console errors (missing-plugin warnings resolved by registration).

## 8. Out of scope

`MediaSlot` artwork, Lucide icons, section copy/layout, the constellation field,
glass-card corner flourishes, and any new dependency.
