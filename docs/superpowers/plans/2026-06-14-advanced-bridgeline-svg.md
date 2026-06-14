# Advanced BridgeLine SVG Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-engineer the page's only hand-built SVG — the shared `BridgeLine` component — from single 2px hairline strokes into advanced, layered, animation-ready artwork (gradients, glow, texture, nodes, masks) driven on scroll with the free GSAP SVG plugins.

**Architecture:** `BridgeLine` stays one shared client component with the SAME props (`shape`, `on`, `className`) and SAME 6 call sites (zero section edits). Internally it goes from rendering one `<path>` to rendering a `SHAPES` registry of layered SVG artwork: a stretched *connector* SVG (`preserveAspectRatio="none"`) for cables/deck/ties + a non-stretched *overlay* SVG (`xMidYMid`) for round detail (nodes, tower caps, traveler dot). Each shape ships its own draw/morph/route metadata; one scrubbed ScrollTrigger per instance builds the timeline. DrawSVG/MorphSVG/MotionPath are registered once in `lib/motion.ts` (already installed in `gsap@^3.15`).

**Tech Stack:** Next.js 16 / React 19 / TypeScript / Tailwind v4 / GSAP 3.15 (+ DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin) / `@gsap/react` `useGSAP`.

**Spec:** `docs/superpowers/specs/2026-06-14-advanced-bridgeline-svg-design.md`

**Locked decisions:** keep the MotionPath traveler dot on `span`; keep the two-SVG overlay for round nodes.

---

## Why no traditional unit tests

This is SVG artwork + scroll-scrubbed motion. Per `CLAUDE.md`, GSAP's rAF ticker is unreliable in headless Chrome ("stuck at frame 0"), so asserting animated output is meaningless. The codebase has no test runner for components. Verification here is concrete **gates**, run per task:

- **G1 — typecheck/build:** `npx tsc --noEmit` (and a final `npm run build`) clean.
- **G2 — no-simple-drawing (per shape):** grep/visual check that each shape combines ≥4 advanced ingredients and is NOT one uniform stroke (spec §2 hard rule, §7 gate).
- **G3 — resting state:** dev server, JS disabled or reduced-motion — every shape looks complete and intentional (resting = final state).
- **G4 — scrub pass:** real browser, scroll each section — draw/morph/traveler/node-pulse fire and reverse; `on="dark"` vs `on="light"` palettes correct; no console errors.

`npx tsc --noEmit` is the fast inner-loop gate after every code task. G3/G4 are run at the integration checkpoints (Tasks 9–10).

---

## File structure

- **Modify** `lib/motion.ts` — register the three SVG plugins; re-export them.
- **Rewrite** `components/patterns/bridge-line.tsx` — the whole upgrade lands here:
  - shared `<defs>` builder
  - `SHAPES` registry (5 entries: `arc`, `climb`, `span`, `waveform`, `land`) — each returns `{ connector, overlay, anim }`
  - two-SVG render (connector + overlay)
  - `useGSAP` timeline reading `anim`
- **No changes** to any `components/sections/ie-*.tsx` (API preserved). The 6 call sites:
  `ie-hero.tsx:98` (arc/dark), `ie-is-this-you.tsx:311 & :335` (climb/light ×2), `ie-system.tsx:195` (span/light), `ie-how-it-works.tsx:73` (waveform/dark), `ie-final-cta.tsx:124` (land/dark).

**Build order:** plugins (T1) → component skeleton + types + defs (T2) → connector geometry per shape (T3) → overlay geometry per shape (T4) → render both SVGs (T5) → animation timeline (T6) → per-shape anim wiring (T7) → degradation + cleanup (T8) → integration gates (T9–T10).

---

## Task 1: Register the GSAP SVG plugins

**Files:**
- Modify: `lib/motion.ts:14-18` (imports), `:25` (registerPlugin), `:157` (re-export)

- [ ] **Step 1: Verify the plugins exist (gate G1 precheck)**

Run: `ls node_modules/gsap/{DrawSVGPlugin,MorphSVGPlugin,MotionPathPlugin}.js`
Expected: all three paths print (no "No such file"). Already confirmed present in `gsap@^3.15`.

- [ ] **Step 2: Add the plugin imports**

In `lib/motion.ts`, after the existing `CustomEase` import (line 17), add:

```ts
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
```

- [ ] **Step 3: Register them**

Change the `gsap.registerPlugin(...)` line (currently line 25) to:

```ts
  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    CustomEase,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    useGSAP,
  );
```

- [ ] **Step 4: Re-export for consumers**

Change the final export line (currently line 157) to:

```ts
export {
  gsap,
  ScrollTrigger,
  SplitText,
  CustomEase,
  DrawSVGPlugin,
  MorphSVGPlugin,
  MotionPathPlugin,
  useGSAP,
};
```

- [ ] **Step 5: Typecheck (gate G1)**

Run: `npx tsc --noEmit`
Expected: PASS, no errors. (If a plugin lacks types, GSAP ships `.d.ts` for all three — no shim needed.)

- [ ] **Step 6: Commit**

```bash
git add lib/motion.ts
git commit -m "motion: register DrawSVG/MorphSVG/MotionPath plugins"
```

---

## Task 2: Component skeleton — types, defs, registry shape

Replace the body of `components/patterns/bridge-line.tsx` with the new structure. This task lays the scaffolding: types, the shared `<defs>`, an EMPTY-but-typed `SHAPES` registry, and a render that still shows *something* (we fill geometry in T3/T4). Keep the existing top-of-file comment intent (update wording).

**Files:**
- Rewrite: `components/patterns/bridge-line.tsx`

- [ ] **Step 1: Write the new file scaffolding**

Replace the ENTIRE contents of `components/patterns/bridge-line.tsx` with:

```tsx
"use client";

import { useId, useRef } from "react";
import type { ReactNode } from "react";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   BridgeLine — advanced, layered SVG artwork that threads the
   Intensive-Adults page as one continuous "bridge". Each section
   owns one shape; together they read as arc → climb → span →
   waveform → land. NOT a single stroke: every shape combines
   layered <g> depth groups, gradients, a glow filter, masks, and
   repeated texture (ties / nodes), then animates on scroll with
   DrawSVG / MorphSVG / MotionPath.

   Render model: a STRETCHED connector SVG (preserveAspectRatio
   "none", carries cables/deck/ties full-bleed) + a NON-STRETCHED
   overlay SVG (xMidYMid, carries round detail — nodes, tower caps,
   traveler dot — so circles never smear). Color inverts per
   background (on="dark" → light-blue, on="light" → royal). Whole
   thing is decorative + aria-hidden; resting state = final state.
   ============================================================ */

type Shape = "arc" | "climb" | "span" | "waveform" | "land";
type On = "light" | "dark";

/** What a shape contributes + how to animate it. */
type ShapeArt = {
  /** Stretched layer (preserveAspectRatio="none"). */
  connector: ReactNode;
  /** Non-stretched overlay (round detail). Optional. */
  overlay?: ReactNode;
  anim: {
    /** Selectors DrawSVG-drawn in order (each gets a timeline segment). */
    draw?: string[];
    /** [fromSelector, toSelector] for a MorphSVG morph (visible el → hidden target). */
    morph?: [string, string];
    /**
     * Morph the VISIBLE path from a flat `d` to its own (active) `d` on scrub,
     * while its resting `d` stays active. `{ el, flatD }`: el = visible path
     * selector, flatD = the flat morph-source path `d`. Used by waveform so the
     * static resting state is the finished wave, not a flat line.
     */
    morphFromFlat?: { el: string; flatD: string };
    /** Path id for a MotionPath traveler + the traveler selector. */
    route?: { path: string; traveler: string };
    /** Node selectors that pulse (scale + glow) on reveal. */
    nodes?: string[];
  };
};

/** Palette per background. */
function palette(on: On) {
  return on === "dark"
    ? { cabA: "#7da0ff", cabB: "#2d5bff", ink: "#0a0f4c", glow: "#4d7cff", soft: "#3a5bd0" }
    : { cabA: "#2563eb", cabB: "#1d3fd6", ink: "#0a0f4c", glow: "#2d5bff", soft: "#7da0ff" };
}

/** Shared <defs>. `uid` namespaces ids so multiple instances never collide. */
function Defs({ uid, on }: { uid: string; on: On }) {
  const p = palette(on);
  return (
    <defs>
      <linearGradient id={`${uid}-cab`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={p.cabA} />
        <stop offset="1" stopColor={p.cabB} />
      </linearGradient>
      <linearGradient id={`${uid}-cab-soft`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={p.soft} stopOpacity="0.55" />
        <stop offset="1" stopColor={p.cabB} stopOpacity="0.2" />
      </linearGradient>
      <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor={p.glow} stopOpacity="0.35" />
        <stop offset="1" stopColor={p.glow} stopOpacity="0" />
      </radialGradient>
      <filter id={`${uid}-glow`} x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation="3.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <pattern
        id={`${uid}-ties`}
        width="34"
        height="120"
        patternUnits="userSpaceOnUse"
      >
        <line x1="17" y1="0" x2="17" y2="120" stroke={p.cabB} strokeWidth="1.2" opacity="0.4" />
      </pattern>
    </defs>
  );
}

/** Geometry registry — filled in Tasks 3 & 4. */
function shapeArt(shape: Shape, uid: string, on: On): ShapeArt {
  const p = palette(on);
  void p; // used by entries added in T3/T4
  switch (shape) {
    default:
      // Placeholder until T3/T4 — a visible cable so the component never blanks.
      return {
        connector: (
          <path
            className="bl-draw"
            d="M0 96 Q600 8 1200 72"
            fill="none"
            stroke={`url(#${uid}-cab)`}
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ),
        anim: { draw: [".bl-draw"] },
      };
  }
}

export function BridgeLine({
  shape = "arc",
  on = "light",
  className = "",
}: {
  shape?: Shape;
  on?: On;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Stable per-instance id namespace. useId() is SSR-safe and unique per
  // instance, so the same shape+on rendering twice (climb appears twice) never
  // collides on gradient/filter/path ids. Sanitize the ":" React puts in ids
  // since they'd break url(#...) references.
  const rawId = useId();
  const uid = `bl-${rawId.replace(/:/g, "")}`;
  const art = shapeArt(shape, uid, on);

  useGSAP(() => {
    // Timeline wired in Task 6.
  }, { scope: ref });

  return (
    <div ref={ref} className={`pointer-events-none relative ${className}`} aria-hidden>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full overflow-visible"
      >
        <Defs uid={uid} on={on} />
        {art.connector}
      </svg>
      {art.overlay ? (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          className="pointer-events-none absolute inset-0 block h-full w-full overflow-visible"
        >
          <Defs uid={`${uid}-o`} on={on} />
          {art.overlay}
        </svg>
      ) : null}
    </div>
  );
}
```

- [ ] **Step 2: Typecheck (gate G1)**

Run: `npx tsc --noEmit`
Expected: PASS. (`void p;` silences the unused-var until T3/T4 fill the switch.)

- [ ] **Step 3: No-blank check (gate G2 precheck)**

Run: `npm run dev` (background) then load `/adults/intensive-english-course-for-adults`. Confirm no crash and a cable renders where each `BridgeLine` sits. Stop dev.
Expected: page renders; placeholder cable visible. (Real geometry comes next.)

- [ ] **Step 4: Commit**

```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: new layered scaffolding (defs + registry + two-SVG render)"
```

---

## Task 3: Connector geometry for all five shapes

Fill the `shapeArt` switch with each shape's STRETCHED connector layers (cables, deck, ties, baseline, glow). Round detail (nodes, towers-as-circles, traveler) goes in the overlay in T4 — keep it out of here. Each entry MUST clear the no-simple-drawing bar within connector+overlay combined; the connector alone carries gradients + glow + texture + depth layers.

**Files:**
- Modify: `components/patterns/bridge-line.tsx` (the `shapeArt` switch)

- [ ] **Step 1: Replace the `default`-only switch with five real cases**

Replace the entire `switch (shape) { ... }` block in `shapeArt` with:

```tsx
  const cab = `url(#${uid}-cab)`;
  const cabSoft = `url(#${uid}-cab-soft)`;
  const halo = `url(#${uid}-halo)`;
  const glow = `url(#${uid}-glow)`;
  const ties = `url(#${uid}-ties)`;

  switch (shape) {
    // ---- ARC: brand arc → suspension bridge -------------------------------
    case "arc":
      return {
        connector: (
          <>
            <ellipse cx="600" cy="70" rx="560" ry="60" fill={halo} />
            {/* deck + ties (revealed by morph/draw) */}
            <g className="bl-struct" opacity="0">
              <rect x="120" y="74" width="960" height="3" fill={ties} />
              <line x1="120" y1="76" x2="1080" y2="76" stroke={p.cabB} strokeWidth="2" opacity="0.5" />
            </g>
            {/* morph: #...-arc -> #...-deck (comparable 4-point cubics) */}
            <path
              id={`${uid}-arc`}
              className="bl-draw bl-arc"
              d="M40 92 C320 36 880 36 1160 78"
              fill="none"
              stroke={cab}
              strokeWidth="3.2"
              strokeLinecap="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
            <path
              id={`${uid}-deck`}
              className="bl-deck"
              d="M40 78 C320 78 880 78 1160 78"
              fill="none"
              stroke="none"
            />
          </>
        ),
        anim: {
          draw: [`#${uid}-arc`],
          morph: [`#${uid}-arc`, `#${uid}-deck`],
        },
      };

    // ---- CLIMB: level path, climb → plateau -------------------------------
    case "climb":
      return {
        connector: (
          <>
            <ellipse cx="860" cy="44" rx="380" ry="40" fill={halo} />
            {/* faint echo for depth */}
            <path
              d="M0 108 C300 108 340 52 620 52 L1200 52"
              fill="none"
              stroke={cabSoft}
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.5"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="bl-draw bl-climb"
              d="M0 104 C300 104 340 44 620 44 L1200 44"
              fill="none"
              stroke={cab}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
          </>
        ),
        anim: { draw: [".bl-climb"], nodes: [".bl-node"] },
      };

    // ---- SPAN: suspension span + traveler ---------------------------------
    case "span":
      return {
        connector: (
          <>
            <ellipse cx="600" cy="60" rx="600" ry="56" fill={halo} />
            <rect x="120" y="58" width="960" height="3" fill={ties} />
            {/* soft secondary cable (depth) */}
            <path
              d="M0 60 L220 60 L360 22 L600 84 L840 22 L980 60 L1200 60"
              fill="none"
              stroke={cabSoft}
              strokeWidth="6"
              opacity="0.45"
              vectorEffect="non-scaling-stroke"
            />
            {/* primary cable */}
            <path
              className="bl-draw bl-span"
              d="M0 60 L240 60 L360 20 L600 86 L840 20 L960 60 L1200 60"
              fill="none"
              stroke={cab}
              strokeWidth="3.4"
              strokeLinejoin="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
            {/* clean motion route (un-styled-for-motion, invisible) */}
            <path
              id={`${uid}-route`}
              d="M0 60 L240 60 L360 20 L600 86 L840 20 L960 60 L1200 60"
              fill="none"
              stroke="none"
            />
          </>
        ),
        anim: {
          draw: [".bl-span"],
          route: { path: `#${uid}-route`, traveler: ".bl-traveler" },
        },
      };

    // ---- WAVEFORM: calm 5-beat pulse --------------------------------------
    case "waveform":
      return {
        connector: (
          <>
            <ellipse cx="600" cy="60" rx="600" ry="48" fill={halo} />
            {/* ticked baseline (variable weight, not a hairline) */}
            <line x1="0" y1="60" x2="1200" y2="60" stroke={p.cabB} strokeWidth="1.4" strokeDasharray="2 10" opacity="0.5" />
            {/* faint echo wave */}
            <path
              className="bl-wave-echo"
              d="M0 60 L120 60 L180 22 L240 98 L360 60 L420 22 L480 98 L600 60 L660 22 L720 98 L840 60 L900 22 L960 98 L1080 60 L1200 60"
              fill="none"
              stroke={cabSoft}
              strokeWidth="5"
              opacity="0.4"
              vectorEffect="non-scaling-stroke"
            />
            {/* VISIBLE primary = the ACTIVE wave (resting state = finished wave).
                Same 15-point structure as the flat source so morph is clean. */}
            <path
              id={`${uid}-wave`}
              className="bl-wave"
              d="M0 60 L120 60 L180 18 L240 102 L360 60 L420 18 L480 102 L600 60 L660 18 L720 102 L840 60 L900 18 L960 102 L1080 60 L1200 60"
              fill="none"
              stroke={cab}
              strokeWidth="3.2"
              strokeLinejoin="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
          </>
        ),
        anim: {
          // Morph the visible wave from flat → active on scrub; rest stays active.
          morphFromFlat: {
            el: `#${uid}-wave`,
            flatD:
              "M0 60 L120 60 L180 60 L240 60 L360 60 L420 60 L480 60 L600 60 L660 60 L720 60 L840 60 L900 60 L960 60 L1080 60 L1200 60",
          },
          nodes: [".bl-node"],
        },
      };

    // ---- LAND: descent into anchor ----------------------------------------
    case "land":
      return {
        connector: (
          <>
            <ellipse cx="1080" cy="92" rx="260" ry="48" fill={halo} />
            {/* dashed guy-line accent (depth) */}
            <path
              className="bl-draw bl-land-guy"
              d="M40 24 Q620 24 1120 96"
              fill="none"
              stroke={cabSoft}
              strokeWidth="2"
              strokeDasharray="3 8"
              opacity="0.6"
              vectorEffect="non-scaling-stroke"
            />
            {/* ties fading out as the deck ends */}
            <rect x="40" y="22" width="560" height="3" fill={ties} opacity="0.5" />
            {/* primary descent — variable weight via two stacked strokes */}
            <path
              className="bl-draw bl-land"
              d="M40 28 Q620 28 1120 96"
              fill="none"
              stroke={cab}
              strokeWidth="3.4"
              strokeLinecap="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
          </>
        ),
        anim: { draw: [".bl-land-guy", ".bl-land"], nodes: [".bl-node"] },
      };

    default:
      return { connector: null, anim: {} };
  }
```

- [ ] **Step 2: Remove the now-unused `void p;` guard**

Delete the line `void p; // used by entries added in T3/T4` (the cases now use `p`).

- [ ] **Step 3: Typecheck (gate G1)**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 4: No-simple-drawing check (gate G2)**

Run: `grep -c "stroke=\\|<path\\|<ellipse\\|pattern" components/patterns/bridge-line.tsx`
Expected: each shape case visibly has a halo (`<ellipse fill=...halo>`), ≥2 stroked paths (echo + primary), gradient strokes (`url(#...-cab)`), and a glow filter — confirm by eye that NO case is a single uniform stroke. (`arc`/`span` also have ties; `waveform`/`land` have dashed accents + ticks.)

- [ ] **Step 5: Visual resting check (gate G3)**

`npm run dev`, load the page, scroll through. Each of the 6 `BridgeLine` slots shows layered artwork at rest (echo + primary + halo + texture), palettes correct (light-blue on dark hero/how/cta, royal on light is-this-you/system). Note: `arc` deck/struct is `opacity:0` (revealed by morph in T7) — the arc itself is visible. Stop dev.
Expected: rich, non-trivial artwork in every slot; nothing blank or clipped.

- [ ] **Step 6: Commit**

```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: layered connector geometry for all 5 shapes"
```

---

## Task 4: Overlay geometry (round detail — nodes, tower caps, traveler)

> **⚠ REVISED 2026-06-14 (post code-review) — the two-SVG overlay below was
> superseded.** Code review found the `xMidYMid meet` overlay misaligns nodes from
> the cable by ~200–300px on a wide-short box. **New approach:** there is NO
> separate overlay SVG. Nodes/tower-caps/traveler render in the SAME stretched
> connector SVG (perfect x-alignment), and `Node` draws an `<ellipse rx≈0.55·ry>`
> (not a circle) to counter the horizontal stretch so it still reads round. See
> spec §3/§6 (revised) and the "Overlay-fix" task appended after Task 10. The Node
> helper and per-shape node coordinates below are still correct; only the SVG they
> live in and circle→ellipse change. The historical two-SVG steps are kept for
> provenance.

**Files:**
- Modify: `components/patterns/bridge-line.tsx` (add `overlay` to climb/span/waveform/land/arc cases)

- [ ] **Step 1: Add a reusable Node helper above `shapeArt`**

Insert directly before `function shapeArt(`:

```tsx
/** A glowing milestone/anchor node: outer ring + core, both true circles. */
function Node({
  cx,
  cy,
  uid,
  color,
  r = 5,
}: {
  cx: number;
  cy: number;
  uid: string;
  color: string;
  r?: number;
}) {
  return (
    <g className="bl-node" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
      <circle cx={cx} cy={cy} r={r} fill={color} filter={`url(#${uid}-o-glow)`} />
    </g>
  );
}
```

> Note: the overlay `<Defs>` is namespaced `${uid}-o`, so its glow filter id is `${uid}-o-glow`. Nodes reference that.

- [ ] **Step 2: Add `overlay` to the `arc` case**

In the `arc` return object, add an `overlay` key (towers as caps + light at tower tops). After `connector: (...)`, before `anim:`:

```tsx
        overlay: (
          <g className="bl-struct-o" opacity="0">
            {/* tower verticals (variable width) + caps as true circles */}
            <line x1="240" y1="36" x2="240" y2="100" stroke={palette(on).cabA} strokeWidth="4" strokeLinecap="round" />
            <line x1="960" y1="36" x2="960" y2="100" stroke={palette(on).cabA} strokeWidth="4" strokeLinecap="round" />
            <Node cx={240} cy={36} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={960} cy={36} uid={uid} color={palette(on).glow} r={3.5} />
          </g>
        ),
```

And extend `arc`'s `anim` to reveal the towers with the struct: change `anim` to

```tsx
        anim: {
          draw: [`#${uid}-arc`],
          morph: [`#${uid}-arc`, `#${uid}-deck`],
          nodes: [".bl-node"],
        },
```

- [ ] **Step 3: Add `overlay` to the `climb` case**

3 milestone nodes seated along the climb path (rising then plateau):

```tsx
        overlay: (
          <>
            <Node cx={300} cy={92} uid={uid} color={palette(on).glow} r={4} />
            <Node cx={620} cy={44} uid={uid} color={palette(on).glow} r={4.5} />
            <Node cx={1080} cy={44} uid={uid} color={palette(on).glow} r={4} />
          </>
        ),
```

- [ ] **Step 4: Add `overlay` to the `span` case (traveler dot)**

```tsx
        overlay: (
          // Rests at the route's final point (1200,60) so the static state reads
          // as "crossing complete". MotionPath overrides this during scrub.
          <g
            className="bl-traveler"
            transform="translate(1200 60)"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <circle cx="0" cy="0" r="9" fill={palette(on).glow} opacity="0.25" filter={`url(#${uid}-o-glow)`} />
            <circle cx="0" cy="0" r="4.5" fill={palette(on).cabA} />
          </g>
        ),
```

> The traveler is at the SVG origin; MotionPath (T7) positions it onto `#${uid}-route`.

- [ ] **Step 5: Add `overlay` to the `waveform` case (5 beat nodes on peaks)**

```tsx
        overlay: (
          <>
            <Node cx={180} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={420} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={660} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={900} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={1140} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
          </>
        ),
```

- [ ] **Step 6: Add `overlay` to the `land` case (anchor node)**

```tsx
        overlay: (
          <g>
            <circle cx="1120" cy="96" r="14" fill="none" stroke={palette(on).glow} strokeWidth="1.5" opacity="0.4" />
            <Node cx={1120} cy={96} uid={uid} color={palette(on).glow} r={5} />
          </g>
        ),
```

- [ ] **Step 7: Typecheck (gate G1)**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 8: Visual check (gate G3)**

`npm run dev`, load page. Confirm nodes are ROUND (not elliptical) in every slot, sit near their cable, and glow. `span` traveler may sit at far-left origin at rest (fine — it travels in T7). Stop dev.
Expected: round, glowing nodes; no smearing.

- [ ] **Step 9: Commit**

```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: round overlay detail (nodes, tower caps, traveler)"
```

---

## Task 5: Confirm two-SVG render wiring is correct

The render in T2 already outputs both SVGs. This task verifies the overlay `<Defs>` namespace matches what `Node`/traveler reference, and that `arc`'s `opacity:0` struct layers exist in both SVGs so T7 can reveal them together.

**Files:**
- Modify (only if mismatch found): `components/patterns/bridge-line.tsx`

- [ ] **Step 1: Verify filter id namespacing**

Run: `grep -n "\\-o-glow\\|uid}-o\\b\\|\`\${uid}-o\`" components/patterns/bridge-line.tsx`
Expected: the overlay `<Defs uid={`${uid}-o`} ... />` exists AND nodes reference `url(#${uid}-o-glow)`. If `Node` references `${uid}-glow` (connector ns) instead of `${uid}-o-glow`, fix `Node` to use `${uid}-o-glow`.

- [ ] **Step 2: Verify arc struct exists in both layers**

Run: `grep -n "bl-struct\\b\\|bl-struct-o" components/patterns/bridge-line.tsx`
Expected: `bl-struct` (connector deck/ties group, opacity 0) in the connector and `bl-struct-o` (overlay towers, opacity 0) in the overlay — both present for the `arc` case.

- [ ] **Step 3: Typecheck + commit (no-op commit allowed if nothing changed)**

Run: `npx tsc --noEmit` → PASS.
If you changed anything:
```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: align overlay defs namespace + arc struct layers"
```
Otherwise skip the commit.

---

## Task 6: Build the scroll timeline engine (reads `anim`)

Replace the empty `useGSAP` with the timeline builder: one scrubbed ScrollTrigger per instance, gated by `matchMedia`, that runs draw → morph → route → node steps in order from `art.anim`. Keep the cleanup contract.

**Files:**
- Modify: `components/patterns/bridge-line.tsx` (the `useGSAP` block in `BridgeLine`)

- [ ] **Step 1: Replace the `useGSAP` block**

Replace the `useGSAP(() => { /* Timeline wired in Task 6. */ }, { scope: ref });` with:

```tsx
  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = gsap.utils.selector(root);

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: "top 90%",
              end: "bottom 55%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          // 1) DRAW — each draw selector strokes on in sequence.
          (art.anim.draw ?? []).forEach((sel, i) => {
            const els = q(sel);
            if (!els.length) return;
            gsap.set(els, { drawSVG: "0%" });
            tl.to(els, { drawSVG: "100%", ease: "none", duration: 1 }, i === 0 ? 0 : "<0.25");
          });

          // 2) MORPH — arc→deck (arc): visible el morphs to a hidden target el.
          if (art.anim.morph) {
            const [from, to] = art.anim.morph;
            const fromEl = q(from)[0];
            const toEl = q(to)[0];
            if (fromEl && toEl) {
              tl.to(fromEl, { morphSVG: toEl, ease: "none", duration: 1 }, ">-0.2");
            }
          }

          // 2a) MORPH-FROM-FLAT — waveform: visible wave rests ACTIVE, but on
          // scrub we start it flat and morph back to its own active `d`.
          if (art.anim.morphFromFlat) {
            const el = q(art.anim.morphFromFlat.el)[0] as SVGPathElement | undefined;
            if (el) {
              const activeD = el.getAttribute("d") ?? "";
              tl.fromTo(
                el,
                { morphSVG: art.anim.morphFromFlat.flatD },
                { morphSVG: activeD, ease: "none", duration: 1 },
                0,
              );
            }
          }

          // 2b) reveal arc struct (deck + ties + towers) alongside the morph.
          const struct = q(".bl-struct, .bl-struct-o");
          if (struct.length) tl.to(struct, { autoAlpha: 1, ease: "none", duration: 0.6 }, "<");

          // 3) NODES — pulse in as the line completes.
          const nodes = art.anim.nodes ? q(art.anim.nodes.join(",")) : [];
          if (nodes.length) {
            gsap.set(nodes, { transformOrigin: "center", scale: 0.4, autoAlpha: 0 });
            tl.to(
              nodes,
              { scale: 1, autoAlpha: 1, ease: "back.out(2)", duration: 0.5, stagger: 0.12 },
              ">-0.3",
            );
          }

          // 4) ROUTE — traveler crosses the span via MotionPath.
          if (art.anim.route) {
            const tEl = q(art.anim.route.traveler)[0];
            const pathEl = q(art.anim.route.path)[0];
            if (tEl && pathEl) {
              tl.fromTo(
                tEl,
                { autoAlpha: 0 },
                {
                  autoAlpha: 1,
                  ease: "none",
                  duration: 1,
                  motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5] },
                },
                "<",
              );
            }
          }

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
            gsap.set(q("path, .bl-node, .bl-traveler, .bl-struct, .bl-struct-o"), {
              clearProps: "all",
            });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );
```

- [ ] **Step 2: Typecheck (gate G1)**

Run: `npx tsc --noEmit`
Expected: PASS. (`drawSVG`, `morphSVG`, `motionPath` are typed by the plugins registered in T1.)

- [ ] **Step 3: Commit**

```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: scrubbed timeline engine (draw/morph/nodes/route)"
```

---

## Task 7: Per-shape animation verification in a real browser (gate G4)

No code unless a shape misbehaves. Drive each section and confirm its named technique fires and reverses.

**Files:**
- Modify (only on failure): `components/patterns/bridge-line.tsx`

- [ ] **Step 1: Start dev + open the page**

Run: `npm run dev`, open `http://localhost:3000/adults/intensive-english-course-for-adults` in a real browser (≥900px wide), open devtools console.

- [ ] **Step 2: Verify each shape (scroll the section into view, then back)**

- **Hero (arc):** arc strokes on, then morphs toward the flat deck while towers/ties fade in; reverses on scroll up.
- **Is-this-you (climb ×2):** path draws rising→plateau; 3 nodes pop in (back.out) as the frontier passes.
- **System (span):** cable draws; a glowing dot travels left→right along the span peaks (MotionPath).
- **How-it-works (waveform):** flat line morphs into the 5-beat wave; 5 peak nodes pulse in.
- **Final CTA (land):** guy-line + descent draw down into the anchor node; ring + halo settle.

Expected: every technique fires; scrubbing back reverses cleanly. **No console errors** (esp. no "Cannot tween a complex value"/missing-plugin/"target not found").

- [ ] **Step 3: Fix any shape that fails**

Common fixes (apply only if needed): a `drawSVG` target that's a `<g>` not a `<path>` → point the selector at the path; a `morphSVG` mismatch ("different number of points") → make the morph pair's `d` attributes have identical command counts — for waveform the `flatD` string and the visible `#${uid}-wave` `d` are both 15-point (verify if you edited either); for arc the `#${uid}-arc` and `#${uid}-deck` `d` are both 4-point cubics; MotionPath dot off-path → confirm `#${uid}-route` `d` matches the visible cable `d`.

- [ ] **Step 4: Reduced-motion + mobile check (gate G3)**

In devtools, emulate `prefers-reduced-motion: reduce` AND narrow to <900px. Reload. Every shape shows its FULL static artwork (arc visible, waveform should look intentional — see Step 5), nodes visible, nothing mid-animation or hidden.

- [ ] **Step 5: Confirm both morph/traveler shapes rest in a FINAL-looking state**

This is a verification step — the geometry was already authored for a final resting state in T3/T4 (see the design notes there). Confirm, and only patch if Step 4 shows otherwise:

- **waveform** — the single visible glowing primary path (id `${uid}-wave`) carries the ACTIVE wave `d`; there is no separate flat element — the flat shape lives only as the `flatD` string in `anim.morphFromFlat`. So at rest (JS off / reduced-motion) the full 5-peak wave shows. The scrub `fromTo`-morphs that visible path flat→active (T6 step 2a), so motion still reads as "rhythm starting." Confirm the resting wave is the 5-peak active shape, not a flat line.
- **span traveler** — the traveler group carries `transform="translate(1200 60)"` (route's final point), so at rest the dot sits at the far end as if the crossing completed. MotionPath overrides during scrub. Confirm it rests at the right edge, not top-left origin.

If either is wrong, the geometry in T3/T4 wasn't applied as specified — re-check those tasks rather than hacking here.

- [ ] **Step 6: Stop dev, commit any fixes**

```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: per-shape scrub fixes"
```
(Skip commit if no fixes were needed.)

---

## Task 8: Degradation, cleanup, and dead-code sweep

Ensure no-plugin / SSR / unmount paths are safe and nothing from the old implementation lingers.

**Files:**
- Modify: `components/patterns/bridge-line.tsx`

- [ ] **Step 1: Confirm old single-path API is fully gone**

Run: `grep -n "PATHS\\|bridge-path\\|strokeDashoffset\\|getTotalLength" components/patterns/bridge-line.tsx`
Expected: NO matches (the old dash-offset implementation is fully replaced). If any match remains, delete it.

- [ ] **Step 2: Confirm call sites untouched (API preserved)**

Run: `git diff --name-only HEAD~7 -- components/sections/`
Expected: EMPTY (no section file changed). The `BridgeLine` public props are still `{ shape, on, className }`.

- [ ] **Step 3: SSR/guard check**

Confirm `registerGsap()` (which no-ops on server) is called at module top, and `useGSAP` body returns early if `!ref.current`. Both are already in place from T2/T6 — verify by reading the file.
Expected: no `window`/`document` access at module top level outside `registerGsap`.

- [ ] **Step 4: Typecheck (gate G1)**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 5: Commit (if anything changed)**

```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: remove legacy dash-offset path, confirm degradation"
```

---

## Task 9: Full build gate

**Files:** none (verification only)

- [ ] **Step 1: Production build (gate G1)**

Run: `npm run build`
Expected: build succeeds, no type errors, no "use client"/plugin import errors. The Intensive-Adults route compiles.

- [ ] **Step 2: Fix any build-only failures**

If the build surfaces an issue the dev typecheck didn't (e.g. a plugin import that breaks tree-shaking), fix it. Re-run `npm run build` until clean.

- [ ] **Step 3: Commit any fixes**

```bash
git add -A
git commit -m "bridge-line: production build green"
```
(Skip if no changes.)

---

## Task 10: Final no-simple-drawing audit (gate G2) + spec sign-off

**Files:** none (audit only)

- [ ] **Step 1: Per-shape ingredient audit**

Open `components/patterns/bridge-line.tsx`. For EACH of the 5 shape cases, confirm ≥4 of: layered `<g>`/multiple paths, gradient stroke/fill (`url(#...-cab)` / `-halo`), glow filter (`url(#...-glow)`), mask/clip or dashed/variable strokes, repeated texture (`-ties` / multiple `Node`s). Write a one-line note per shape in the commit body.
Expected: all 5 pass; NONE is a single uniform stroke.

- [ ] **Step 2: Cross-check against spec §4 + §7 gate**

Re-read spec §4 (each shape's required layers) and §7 step-1 gate. Confirm the implementation matches each shape's described layers (arc towers+ties+morph; climb 3 nodes+echo; span traveler+secondary cable; waveform echo+ticks+5 nodes+morph; land guy-line+ties+anchor ring).
Expected: no spec requirement unimplemented.

- [ ] **Step 3: Final commit / tag the work**

```bash
git add -A
git commit -m "bridge-line: advanced SVG re-engineering complete

arc: arc→deck morph, towers, ties, glow
climb: gradient route + echo + 3 milestone nodes
span: layered cables + MotionPath traveler
waveform: flat→active morph + echo + ticks + 5 beat nodes
land: descent + guy-line + ties + anchor ring/node" || echo "nothing to commit"
```

---

## Task 4b: Overlay-fix — single stretched SVG + ellipse-corrected nodes (post-review)

Collapse the two-SVG render to one stretched connector SVG and make round detail align with the cable. Also fold in valid code-review nits. Touches ONLY `components/patterns/bridge-line.tsx`.

- [ ] **Step 1: Remove the second (overlay) SVG; render everything in the connector SVG.**

In `BridgeLine`'s returned JSX, delete the entire conditional overlay `<svg preserveAspectRatio="xMidYMid meet">...</svg>` block (and its `<Defs uid={`${uid}-o`} .../>`). Render `art.overlay` INSIDE the single connector `<svg preserveAspectRatio="none">`, after `{art.connector}`:

```tsx
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full overflow-visible"
      >
        <Defs uid={uid} on={on} />
        {art.connector}
        {art.overlay}
      </svg>
```

Since there is now one `<Defs>` (namespace `${uid}`), the `Node`/traveler glow must reference `${uid}-glow` (NOT `${uid}-o-glow`).

- [ ] **Step 2: Rewrite `Node` as an ellipse-corrected, Tailwind-styled node.**

Replace the `Node` helper with:

```tsx
/** A glowing milestone/anchor node. Drawn in the STRETCHED connector SVG, so it
 *  uses ellipses (rx ≈ 0.55·ry) to counter the horizontal stretch and read round.
 *  RX_K is tuned to the call sites' wide-short aspect (~13:1–22:1 box vs 10:1 vB). */
const RX_K = 0.55;
function Node({ cx, cy, uid, color, r = 5 }: { cx: number; cy: number; uid: string; color: string; r?: number }) {
  return (
    <g className="bl-node [transform-box:fill-box] origin-center">
      <ellipse cx={cx} cy={cy} rx={(r + 4) * RX_K} ry={r + 4} fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" vectorEffect="non-scaling-stroke" />
      <ellipse cx={cx} cy={cy} rx={r * RX_K} ry={r} fill={color} filter={`url(#${uid}-glow)`} />
    </g>
  );
}
```

- [ ] **Step 3: Fix the span traveler — ellipse circles, `${uid}-glow`, Tailwind style.**

In the `span` overlay, the traveler group's two `<circle>`s become ellipses and reference `${uid}-glow`:

```tsx
          <g
            className="bl-traveler [transform-box:fill-box] origin-center"
            transform="translate(1200 60)"
          >
            <ellipse cx="0" cy="0" rx={9 * 0.55} ry="9" fill={p.glow} opacity="0.25" filter={`url(#${uid}-glow)`} />
            <ellipse cx="0" cy="0" rx={4.5 * 0.55} ry="4.5" fill={p.cabA} />
          </g>
```

- [ ] **Step 4: Fix arc tower caps + land anchor ring to ellipses; use `p.*` not `palette(on).*`.**

- arc overlay: the two tower `<line>`s stay (vertical lines don't smear); the two `<Node>`s stay (now ellipse-based). Replace `palette(on).cabA`/`palette(on).glow` with `p.cabA`/`p.glow`.
- land overlay: the outer ring `<circle ... r="14">` becomes `<ellipse cx="1120" cy="96" rx={14*0.55} ry="14" .../>`; remove the redundant wrapping `<g>` (return the ring + `<Node>` in a fragment); use `p.glow`.
- climb/waveform overlays: replace any `palette(on).X` with `p.X`. Fix the climb node that sits off the curve: change `<Node cx={300} cy={92} .../>` to `cy={100}` (on the `M0 104 C300 104...` curve near its start).

- [ ] **Step 5: Typecheck.** `npx tsc --noEmit` → PASS.

- [ ] **Step 6: Visual gate (real browser, the controller may do this).** Load the page; confirm every node/traveler/tower sits ON its cable (no horizontal gap) and reads as a round dot; `span` traveler rests at the right end on the cable.

- [ ] **Step 7: Commit.**
```bash
git add components/patterns/bridge-line.tsx
git commit -m "bridge-line: single stretched SVG + ellipse-corrected nodes (fix overlay misalignment)"
```

---

## Self-review notes (author)

- **Spec coverage:** §2 hard rule → enforced in T3 step 4, T10. §3 render → T2 + **Task 4b** (single stretched SVG, post-review). §4 five shapes → T3 (connector) + T4 (overlay geometry). §5 plugins+timeline → T1, T6. §5 degradation → T6 matchMedia gate + T7 step 4 + T8. §6 round-node risk → **Task 4b** (ellipse-corrected nodes in the stretched SVG; the original xMidYMid overlay was abandoned). §7 gates → mapped to G1–G4 throughout.
- **Locked decisions:** MotionPath traveler → T4 step 4 + T6 route step. Single stretched SVG + ellipse nodes → **Task 4b** (revised from the original two-SVG overlay after code review).
- **Type consistency:** `ShapeArt`/`anim` shape defined in T2 (incl. `morphFromFlat`) is the exact shape consumed in T6; `uid` is SSR-safe via `useId()` (T2) and `${uid}-o` overlay namespacing is consistent T2↔T4↔T5; class hooks (`.bl-draw`, `.bl-node`, `.bl-traveler`, `.bl-struct`, `.bl-struct-o`, `.bl-wave`) defined in T3/T4 and consumed in T6.
- **Resting-state fixes (resting = final):** waveform visible path rests ACTIVE and morphs flat→active via `morphFromFlat` (T2 type, T3 geometry, T6 step 2a); span traveler rests at route end via `transform="translate(1200 60)"` (T4). Both verified in T7 step 5.
- **Hydration safety:** `uid` uses `useId()` (not a module counter), so server/client render produce identical gradient/filter ids — no hydration mismatch.
- **API preservation:** verified call sites in T8 step 2 (no section diffs).
