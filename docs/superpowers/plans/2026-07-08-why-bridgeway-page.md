# Why Bridgeway Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the `/why-bridgeway` page (6 sections, house style, all asset slots as placeholders), wire the dead "Why us?" links to it, and ship the Higgsfield prompt handoff doc.

**Architecture:** A thin server `page.tsx` composes six self-contained `"use client"` section components (`components/sections/wb-*.tsx`) inside a `page-stack` main, ending with `SiteFooter`. Each section is a raw `<section>` with house shell classes + `PageRail`; entrances use `heroReveal` / `useScrollReveal`; the one signature piece (WbPath) is an inline SVG drawn by a single scrubbed ScrollTrigger inside `gsap.matchMedia`.

**Tech Stack:** Next.js 16 App Router · React 19 · Tailwind v4 (utilities only) · GSAP via `@/lib/motion` (`registerGsap`, `useGSAP`, `heroReveal`, `useScrollReveal`, DrawSVGPlugin already registered).

**Spec:** `docs/superpowers/specs/2026-07-08-why-bridgeway-page-design.md` (approved). The spec is authoritative for copy and layout decisions.

## Global Constraints

- **No em dashes (—) in user-facing copy.** En dashes in numeric ranges are fine.
- **Copy is exact.** Use the strings in this plan character-for-character (they come from the approved spec).
- **Tailwind v4 utilities only** in new code: no inline `style={{...}}` attributes except (a) values GSAP owns, (b) component props that forward to `style` where precedented (`HedCursorEntry`'s `style` prop is precedented in `sc-hero.tsx`). `MediaSlot`'s internal `style` is a grandfathered exception; reuse it unchanged.
- **Content visible by default:** resting state = final state. Never pre-hide content outside a `gsap.matchMedia` motion branch.
- **Bare classes like `.wbp-line` carry no styling** — GSAP selector hooks only.
- **No test suite exists in this repo.** Verification per task = `npx tsc --noEmit` + `npm run lint` + a rendered-route check against the dev server. Headless-browser caveat from CLAUDE.md: entrance animations look frozen headlessly; verify resting layout, not motion.
- **Imports:** GSAP always from `@/lib/motion`, never from `gsap` directly. `ScrollReveal` is a DEFAULT export (`import ScrollReveal from "@/components/ui/scroll-reveal";`).
- Dev server: `npm run dev` → http://localhost:3000 (start once in Task 1, leave running).

---

### Task 1: Route + WbHero

**Files:**
- Create: `app/why-bridgeway/page.tsx`
- Create: `components/sections/wb-hero.tsx`

**Interfaces:**
- Consumes: `HeroDark` (`@/components/hero-dark`, props `minHeight`, `bottomRounded`), `HedCursorEntry` (`@/components/patterns/hed-cursor-entry`), `Eyebrow` (`@/components/ui/eyebrow`, prop `dark`), `Button` (`@/components/ui/button`, props `variant`, `dark`), `ScrollReveal` (default export, `@/components/ui/scroll-reveal`), `heroReveal`/`useGSAP` (`@/lib/motion`), `SiteFooter` (`@/components/site-footer`).
- Produces: `export function WbHero()` — no props; and the route `app/why-bridgeway/page.tsx` whose `<main className="page-stack">` later tasks append sections to.

- [ ] **Step 1: Create the hero section**

Create `components/sections/wb-hero.tsx`. Mirrors `sc-hero.tsx` structurally (HeroDark base, `heroReveal(scope, { h1: false })`, `HedCursorEntry` owns the h1) but Tailwind-only:

```tsx
"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/hero-dark";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { useGSAP, heroReveal } from "@/lib/motion";

export function WbHero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!, { h1: false });
    },
    { scope },
  );

  return (
    <HeroDark minHeight={680} bottomRounded>
      <div
        ref={scope}
        className="mx-auto flex max-w-[1000px] flex-col items-center px-[clamp(20px,5vw,80px)] pb-[clamp(80px,10vw,120px)] pt-[clamp(64px,9vw,110px)] text-center"
      >
        <div data-reveal>
          <Eyebrow dark>Why Bridgeway</Eyebrow>
        </div>

        <HedCursorEntry
          className="mt-[30px] max-w-[880px]"
          as="h1"
          align="center"
          tone="dark"
          immediate
          lead="A"
          accent="better system."
          size="clamp(40px, 7vw, 76px)"
          style={{ lineHeight: 1.02, letterSpacing: "-0.03em", textWrap: "balance" }}
        />

        <div className="mt-[26px] max-w-[600px]">
          <ScrollReveal
            as="div"
            baseOpacity={0.1}
            enableBlur
            baseRotation={3}
            blurStrength={4}
            size="clamp(16px, 2vw, 20px)"
            color="#aab2e0"
            textClassName="!font-normal !leading-[1.6] text-center"
          >
            English improves faster when the whole path holds together.
          </ScrollReveal>
        </div>

        <div data-reveal className="mt-[42px] flex flex-wrap justify-center gap-3.5">
          <Button variant="primary">Get Started</Button>
          <Button variant="ghost" dark>
            Test Your Level
          </Button>
        </div>
      </div>
    </HeroDark>
  );
}
```

- [ ] **Step 2: Create the route**

Create `app/why-bridgeway/page.tsx`:

```tsx
import type { Metadata } from "next";
import { WbHero } from "@/components/sections/wb-hero";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Why Bridgeway | A Better System for Learning English | Bridgeway",
  description:
    "English improves faster when the whole path holds together. See how Bridgeway connects entry, placement, delivery, continuity, and progression into one system.",
};

export default function WhyBridgewayPage() {
  return (
    <main className="page-stack">
      <WbHero />
      <SiteFooter />
    </main>
  );
}
```

- [ ] **Step 3: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0, no errors mentioning `wb-hero` or `why-bridgeway`.

- [ ] **Step 4: Verify the route renders**

Start the dev server if not running: `npm run dev` (background). Then:

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o "better system." | head -1`
Expected: `better system.`

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o "Why Bridgeway" | head -1`
Expected: `Why Bridgeway`

- [ ] **Step 5: Commit**

```bash
git add app/why-bridgeway/page.tsx components/sections/wb-hero.tsx
git commit -m "feat(why): /why-bridgeway route + WbHero on HeroDark"
```

---

### Task 2: WbPath — signature connected-path SVG

**Files:**
- Create: `components/sections/wb-path.tsx`
- Modify: `app/why-bridgeway/page.tsx` (add `<WbPath />` after `<WbHero />`)

**Interfaces:**
- Consumes: `Eyebrow`, `PageRail` (`@/components/ui/page-rail`), `registerGsap`/`gsap`/`useGSAP` from `@/lib/motion`.
- Produces: `export function WbPath()` — no props.

**Design notes (from spec):** light band. One continuous C1-smooth S-curve through 5 waypoint nodes. Desktop (≥900px): label chips absolutely positioned at node anchors via per-chip literal Tailwind classes (`blobClass`-style data field precedent). Mobile (<900px): SVG shows the static finished artwork; the SAME chip elements become a wrapped centered row beneath it (CSS reposition, no duplicate DOM text). Motion: ONE scrubbed ScrollTrigger, desktop + no-reduced-motion only; range `start: "top 78%"`, `end: "center 50%"` so the draw completes on screen. No static branch needed because nothing is hidden outside the motion branch.

- [ ] **Step 1: Create the section**

Create `components/sections/wb-path.tsx`:

```tsx
"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import { useRef } from "react";

registerGsap();

/* One continuous path through the 5 waypoints; control points are collinear
   across joins so the curve is smooth (C1) at every node. */
const PATH_D =
  "M 60 270 C 150 265 240 235 330 210 C 420 185 510 200 600 190 C 690 180 780 170 870 140 C 960 110 1050 95 1140 70";

type Waypoint = {
  label: string;
  cx: number;
  cy: number;
  /** Desktop anchor: literal Tailwind classes, left = cx/1200, top = (cy+28)/340. */
  chipClass: string;
};

const WAYPOINTS: Waypoint[] = [
  { label: "Entry", cx: 60, cy: 270, chipClass: "min-[900px]:left-[5%] min-[900px]:top-[87%]" },
  { label: "Placement", cx: 330, cy: 210, chipClass: "min-[900px]:left-[27.5%] min-[900px]:top-[70%]" },
  { label: "Delivery", cx: 600, cy: 190, chipClass: "min-[900px]:left-[50%] min-[900px]:top-[64%]" },
  { label: "Continuity", cx: 870, cy: 140, chipClass: "min-[900px]:left-[72.5%] min-[900px]:top-[49%]" },
  { label: "Progression", cx: 1140, cy: 70, chipClass: "min-[900px]:left-[95%] min-[900px]:top-[29%]" },
];

/* Timeline positions per waypoint: fraction of the path draw at which the
   node sits (nodes are evenly spaced along x, so even fractions read true). */
const NODE_AT = [0.02, 0.25, 0.5, 0.75, 0.97];

export function WbPath() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      /* Motion only on desktop without reduced motion. Everything is visible
         by default; the from() tweens below hide-then-reveal ONLY inside this
         branch, and mm.revert() restores visibility if the branch exits. */
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const nodes = gsap.utils.toArray<SVGGElement>(".wbp-node", root);
        const chips = gsap.utils.toArray<HTMLElement>(".wbp-chip", root);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            end: "center 50%",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          [".wbp-line-soft", ".wbp-line"],
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 1, ease: "none" },
          0,
        );

        nodes.forEach((node, i) => {
          tl.from(node, { scale: 0, transformOrigin: "50% 50%", autoAlpha: 0, duration: 0.06 }, NODE_AT[i]);
        });
        chips.forEach((chip, i) => {
          tl.from(chip, { autoAlpha: 0, y: 10, duration: 0.08 }, NODE_AT[i]);
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[var(--color-bg)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail>
        <div className="flex justify-center">
          <Eyebrow>The connected path</Eyebrow>
        </div>

        <div className="relative mt-[clamp(40px,6vw,64px)]">
          <svg
            viewBox="0 0 1200 340"
            fill="none"
            aria-hidden
            className="block h-auto w-full overflow-visible"
          >
            <path
              className="wbp-line-soft"
              d={PATH_D}
              stroke="#2563EB"
              strokeOpacity="0.16"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              className="wbp-line"
              d={PATH_D}
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {WAYPOINTS.map((w) => (
              <g key={w.label} className="wbp-node">
                <circle cx={w.cx} cy={w.cy} r="10" fill="#ffffff" stroke="#2563EB" strokeWidth="1.5" />
                <circle cx={w.cx} cy={w.cy} r="4" fill="#2563EB" />
              </g>
            ))}
          </svg>

          {/* Same chips serve both layouts: static wrapped row on mobile,
              absolutely anchored to the nodes on desktop. Real DOM text. */}
          <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2 p-0 min-[900px]:absolute min-[900px]:inset-0 min-[900px]:mt-0 min-[900px]:block">
            {WAYPOINTS.map((w) => (
              <li
                key={w.label}
                className={`wbp-chip inline-flex rounded-full border border-[rgba(10,15,76,0.15)] bg-white/70 px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] min-[900px]:absolute min-[900px]:-translate-x-1/2 ${w.chipClass}`}
              >
                {w.label}
              </li>
            ))}
          </ul>
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 2: Add to the page**

In `app/why-bridgeway/page.tsx`, add the import and render after the hero:

```tsx
import { WbPath } from "@/components/sections/wb-path";
```

```tsx
      <WbHero />
      <WbPath />
```

- [ ] **Step 3: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 4: Verify render**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o "The connected path\|Progression" | sort -u`
Expected output contains both `The connected path` and `Progression`.

- [ ] **Step 5: Commit**

```bash
git add components/sections/wb-path.tsx app/why-bridgeway/page.tsx
git commit -m "feat(why): WbPath signature — scroll-drawn connected path with 5 waypoints"
```

---

### Task 3: WbPillars — bento of 4 media cells

**Files:**
- Create: `components/sections/wb-pillars.tsx`
- Modify: `app/why-bridgeway/page.tsx` (add `<WbPillars />` after `<WbPath />`)

**Interfaces:**
- Consumes: `MediaSlot` (`@/components/patterns/media-slot`, props `label`, `ratio`, `className`), `PageRail`, `useScrollReveal` (`@/lib/motion`).
- Produces: `export function WbPillars()` — no props.

**Design notes (from spec):** tint band, no headline (labels carry the section). Two rows, each an equal-height 1:2 pair; row 2 mirrored. The CELL div owns the aspect ratio (mobile: all `16/10` full width; desktop: narrow cells `4/5` set the row height, wide cells `h-full`); `MediaSlot` always renders as an absolute fill inside the cell, so its own ratio prop is inert. `MediaSlot` `label` values are human-readable descriptions (they become image `alt` at asset drop-in), NOT slot IDs; the slot-ID mapping lives in the handoff doc (Task 8).

- [ ] **Step 1: Create the section**

Create `components/sections/wb-pillars.tsx`:

```tsx
"use client";

import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";

type Pillar = {
  label: string;
  /** Human-readable; becomes the image alt at asset drop-in. Slot-ID mapping
      lives in docs/asset-handoffs/why-bridgeway-higgsfield.md. */
  slotLabel: string;
  /** Literal Tailwind classes; cell owns the aspect ratio. */
  cellClass: string;
};

const PILLARS: Pillar[] = [
  {
    label: "Right fit",
    slotLabel: "Pillar: a learner stepping onto the correct track",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
  },
  {
    label: "One system",
    slotLabel: "Pillar: separate elements locking into one mechanism",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
  },
  {
    label: "Between lessons",
    slotLabel: "Pillar: a continuous thread connecting two points",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
  },
  {
    label: "Clear progress",
    slotLabel: "Pillar: ascending waypoints lighting in sequence",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
  },
];

export function WbPillars() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail>
        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-3">
          {PILLARS.map((p) => (
            <div
              key={p.label}
              data-reveal
              className={`relative overflow-hidden rounded-[22px] ${p.cellClass}`}
            >
              <MediaSlot label={p.slotLabel} className="!absolute !inset-0" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] bg-[linear-gradient(180deg,transparent_0%,rgba(10,15,76,0.72)_100%)] px-5 pb-4 pt-14 font-[family-name:var(--font-gotham)] text-[clamp(18px,2vw,24px)] font-bold text-white">
                {p.label}
              </span>
            </div>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 2: Add to the page**

In `app/why-bridgeway/page.tsx`:

```tsx
import { WbPillars } from "@/components/sections/wb-pillars";
```

```tsx
      <WbPath />
      <WbPillars />
```

- [ ] **Step 3: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 4: Verify render**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o "Right fit\|One system\|Between lessons\|Clear progress" | sort -u | wc -l`
Expected: `4`

- [ ] **Step 5: Commit**

```bash
git add components/sections/wb-pillars.tsx app/why-bridgeway/page.tsx
git commit -m "feat(why): WbPillars bento — four placeholder media cells"
```

---

### Task 4: WbVsGeneric — dark emphasis band

**Files:**
- Create: `components/sections/wb-vs-generic.tsx`
- Modify: `app/why-bridgeway/page.tsx` (add `<WbVsGeneric />` after `<WbPillars />`)

**Interfaces:**
- Consumes: `HedCursorEntry`, `MediaSlot`, `PageRail`, `useScrollReveal`.
- Produces: `export function WbVsGeneric()` — no props.

- [ ] **Step 1: Create the section**

Create `components/sections/wb-vs-generic.tsx`:

```tsx
"use client";

import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";

export function WbVsGeneric() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white"
    >
      <PageRail>
        <HedCursorEntry
          as="h2"
          tone="dark"
          lead="Built"
          accent="more carefully."
          size="clamp(32px, 4.5vw, 52px)"
        />
        <div data-reveal className="mt-[clamp(32px,4vw,48px)]">
          <MediaSlot
            label="Scattered fragments assembling into one connected line"
            ratio="21/9"
          />
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 2: Add to the page**

In `app/why-bridgeway/page.tsx`:

```tsx
import { WbVsGeneric } from "@/components/sections/wb-vs-generic";
```

```tsx
      <WbPillars />
      <WbVsGeneric />
```

- [ ] **Step 3: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 4: Verify render**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o "more carefully." | head -1`
Expected: `more carefully.`

- [ ] **Step 5: Commit**

```bash
git add components/sections/wb-vs-generic.tsx app/why-bridgeway/page.tsx
git commit -m "feat(why): WbVsGeneric dark band — headline + 21/9 morph slot"
```

---

### Task 5: WbProof — hairline chips + blueprint slot

**Files:**
- Create: `components/sections/wb-proof.tsx`
- Modify: `app/why-bridgeway/page.tsx` (add `<WbProof />` after `<WbVsGeneric />`)

**Interfaces:**
- Consumes: `Eyebrow`, `MediaSlot`, `PageRail`, `useScrollReveal`.
- Produces: `export function WbProof()` — no props.

- [ ] **Step 1: Create the section**

Create `components/sections/wb-proof.tsx`:

```tsx
"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";

const PROOF_CHIPS = ["CEFR", "Guided flow", "14-day refund"];

export function WbProof() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail className="grid grid-cols-1 items-center gap-[clamp(32px,5vw,64px)] min-[900px]:grid-cols-[3fr_2fr]">
        <div className="order-2 min-[900px]:order-1">
          <div data-reveal>
            <Eyebrow>Trust from structure</Eyebrow>
          </div>
          <ul
            data-reveal
            className="m-0 mt-[clamp(24px,3vw,36px)] flex list-none flex-wrap gap-3 p-0"
          >
            {PROOF_CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-[rgba(10,15,76,0.15)] px-5 py-2.5 font-[family-name:var(--font-inter)] text-[14px] font-medium text-navy"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="order-1 min-[900px]:order-2">
          <MediaSlot label="Blueprint-like framework drafted on dark paper" ratio="4/5" />
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 2: Add to the page**

In `app/why-bridgeway/page.tsx`:

```tsx
import { WbProof } from "@/components/sections/wb-proof";
```

```tsx
      <WbVsGeneric />
      <WbProof />
```

- [ ] **Step 3: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 4: Verify render**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o "Trust from structure\|14-day refund" | sort -u | wc -l`
Expected: `2`

- [ ] **Step 5: Commit**

```bash
git add components/sections/wb-proof.tsx app/why-bridgeway/page.tsx
git commit -m "feat(why): WbProof — hairline chips + blueprint placeholder"
```

---

### Task 6: WbFinalCta — dark CTA band

**Files:**
- Create: `components/sections/wb-final-cta.tsx`
- Modify: `app/why-bridgeway/page.tsx` (add `<WbFinalCta />` after `<WbProof />`, before `<SiteFooter />`)

**Interfaces:**
- Consumes: `HedCursorEntry`, `Button`, `PageRail`, `useScrollReveal`.
- Produces: `export function WbFinalCta()` — no props. Completes the page composition:
  `WbHero → WbPath → WbPillars → WbVsGeneric → WbProof → WbFinalCta → SiteFooter`.

- [ ] **Step 1: Create the section**

Create `components/sections/wb-final-cta.tsx`:

```tsx
"use client";

import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";

export function WbFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <PageRail className="flex flex-col items-center text-center">
        <HedCursorEntry
          as="h2"
          align="center"
          tone="dark"
          lead="Choose the"
          accent="system."
          size="clamp(32px, 5vw, 56px)"
        />
        <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5">
          <Button variant="primary">Get Started</Button>
          <Button variant="ghost" dark>
            Test Your Level
          </Button>
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 2: Complete the page composition**

In `app/why-bridgeway/page.tsx`:

```tsx
import { WbFinalCta } from "@/components/sections/wb-final-cta";
```

```tsx
      <WbProof />
      <WbFinalCta />
      <SiteFooter />
```

- [ ] **Step 3: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0.

- [ ] **Step 4: Verify render**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o "Choose the" | head -1`
Expected: `Choose the`

- [ ] **Step 5: Commit**

```bash
git add components/sections/wb-final-cta.tsx app/why-bridgeway/page.tsx
git commit -m "feat(why): WbFinalCta dark band — page composition complete"
```

---

### Task 7: Wiring — built-pages, header, footer

**Files:**
- Modify: `lib/built-pages.ts` (append Company group after Kids, before the closing `];` at line 59)
- Modify: `components/site-header.tsx:78` (desktop), `:140` (mobile), `:209-218` (PlainNav), `:260-271` (MobilePlainLink), imports at top
- Modify: `components/site-footer.tsx:29`

**Interfaces:**
- Consumes: the `/why-bridgeway` route (Tasks 1–6). `BuiltPageGroup` type already in `lib/built-pages.ts`.
- Produces: nav + footer links to `/why-bridgeway`; `PlainNav` and `MobilePlainLink` gain an optional `href?: string` prop (all other call sites unchanged and still render buttons).

- [ ] **Step 1: Register the page**

In `lib/built-pages.ts`, append after the Kids group's closing `},` (line 58):

```ts
  {
    label: "Company",
    pages: [
      {
        href: "/why-bridgeway",
        title: "Why Bridgeway",
        description: "A better system. The connected path from entry to progression.",
      },
    ],
  },
```

- [ ] **Step 2: Wire the header**

In `components/site-header.tsx`:

(a) Add to the imports block:

```tsx
import Link from "next/link";
```

(b) Replace the `PlainNav` definition (lines 209–218) with:

```tsx
function PlainNav({ label, href }: { label: string; href?: string }) {
  const className =
    "bw-nav cursor-pointer border-none bg-transparent p-0 font-[var(--font-inter),sans-serif] text-[15px] text-[#dfe4ff] transition-colors hover:text-white";
  if (href) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <button type="button" className={className}>
      {label}
    </button>
  );
}
```

(c) Replace the `MobilePlainLink` definition (lines 260–271) with:

```tsx
function MobilePlainLink({
  label,
  href,
  onNavigate,
}: {
  label: string;
  href?: string;
  onNavigate: () => void;
}) {
  const className =
    "flex w-full items-center justify-between rounded-[14px] px-3 py-3.5 text-left font-[var(--font-inter),sans-serif] text-[16px] text-white transition-colors hover:bg-[rgba(217,228,252,0.06)]";
  const inner = (
    <>
      {label}
      <LuArrowRight className="size-4 text-[rgba(197,200,236,0.55)]" aria-hidden />
    </>
  );
  if (href) {
    return (
      <Link href={href} className={className} onClick={onNavigate}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" className={className} onClick={onNavigate}>
      {inner}
    </button>
  );
}
```

(d) Update the two "Why us?" call sites (desktop line 78, mobile line 140):

```tsx
          <PlainNav label="Why us?" href="/why-bridgeway" />
```

```tsx
            <MobilePlainLink label="Why us?" href="/why-bridgeway" onNavigate={() => setMenuOpen(false)} />
```

Leave `PlainNav label="Test your level"` and `MobilePlainLink label="Test your level"` without `href` (still dead buttons, per spec's out-of-scope).

- [ ] **Step 3: Wire the footer**

In `components/site-footer.tsx` line 29, change:

```tsx
const BRIDGEWAY_LINKS = [{ label: "Why us?", href: "/why-bridgeway" }] as const;
```

- [ ] **Step 4: Typecheck and lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: both exit 0 (in particular, no unused-prop or type errors in site-header.tsx).

- [ ] **Step 5: Verify links**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -c 'href="/why-bridgeway"'`
Expected: `2` or more (header desktop link + footer link; the mobile drawer may render too).

- [ ] **Step 6: Commit**

```bash
git add lib/built-pages.ts components/site-header.tsx components/site-footer.tsx
git commit -m "feat(why): wire Why us? nav + footer links, register in built-pages"
```

---

### Task 8: Higgsfield asset handoff doc

**Files:**
- Create: `docs/asset-handoffs/why-bridgeway-higgsfield.md`

**Interfaces:**
- Consumes: nothing (pure docs). Slot IDs must match this table exactly; `MediaSlot label` strings must match the components from Tasks 3–5 exactly.
- Produces: the handoff contract used when assets are generated later.

- [ ] **Step 1: Create the handoff doc**

Create `docs/asset-handoffs/why-bridgeway-higgsfield.md` with exactly this content:

```markdown
# Why Bridgeway — Higgsfield asset handoff

Page: `/why-bridgeway` (spec: `docs/superpowers/specs/2026-07-08-why-bridgeway-page-design.md`).
Every prompt below MUST be prefixed with the style lock, verbatim:

> cinematic, filmic anamorphic look, matte surfaces, deep navy (#06081C) and steel-blue
> palette, controlled volumetric light with a hard key and soft fill, fine 35mm film
> grain, shallow depth of field, editorial and premium, restrained. NO neon, NO radial
> glow, NO bloom, NO lens flare, NO plasticky gloss.

Integration for rendered slots: drop the file into `public/why-bridgeway/`, then set
`src` (and a real `alt`) on the `MediaSlot` whose `label` matches the row below. Video
slots additionally need a small `MediaSlot` extension (`videoSrc` + poster + lazy-load
+ `prefers-reduced-motion` poster fallback), out of scope until footage exists.
GLB/mesh deliverables are NOT integrable (CLAUDE.md: no real-time 3D).

| Slot ID | Placement | MediaSlot `label` in code | Treatment | Tool | Prompt (append after style lock) |
|---|---|---|---|---|---|
| `hero-loop` | future `wb-hero.tsx` background candidate, not rendered now | n/a | ~6s seamless video loop, 21/9 | `generate_video` | slow push-in through an abstract architecture of connected steel-blue conduits and nodes forming one continuous path in a dark volumetric space, particles of light travelling along the line, calm and deliberate camera move, loopable. |
| `path-turntable` | optional replacement for the `wb-path.tsx` SVG, not rendered now | n/a | turntable video (rendered, NOT a GLB) | `generate_video` | a single elegant continuous ribbon-path with 5 illuminated waypoint nodes, brushed-metal and matte-glass materials, floating in dark space, engineered and precise, turntable rotation. |
| `pillar-right-fit` | `wb-pillars.tsx`, desktop 4/5 / mobile 16/10 | Pillar: a learner stepping onto the correct track | still (micro-loop later) | `generate_image` | a single figure stepping onto the correct illuminated track among several, precise, cinematic. |
| `pillar-one-system` | `wb-pillars.tsx`, wide cell | Pillar: separate elements locking into one mechanism | still (micro-loop later) | `generate_image` | separate elements locking together into one connected mechanism, matte metal, tactile. |
| `pillar-between-lessons` | `wb-pillars.tsx`, wide cell | Pillar: a continuous thread connecting two points | still (micro-loop later) | `generate_image` | a calm continuous thread connecting two points across dark space, uninterrupted. |
| `pillar-clear-progress` | `wb-pillars.tsx`, desktop 4/5 / mobile 16/10 | Pillar: ascending waypoints lighting in sequence | still (micro-loop later) | `generate_image` | ascending waypoints along a path, each lighting in sequence, measured and clean. |
| `vs-generic-morph` | `wb-vs-generic.tsx`, 21/9 | Scattered fragments assembling into one connected line | single-shot video | `generate_video` | scattered disconnected fragments drifting chaotically, then assembling into one clean connected line, transformation from disorder to order, cinematic, single continuous shot. |
| `proof-blueprint` | `wb-proof.tsx`, 4/5 | Blueprint-like framework drafted on dark paper | still | `generate_image` | a precise blueprint-like framework, drafted lines on dark paper, engineered, matte. |
| `final-loop` | future `wb-final-cta.tsx` background candidate, not rendered now | n/a | video loop | `generate_video` | the connected path extending forward into depth, one light travelling along it toward the horizon, hopeful but restrained, slow forward camera, loopable. |
```

- [ ] **Step 2: Cross-check labels**

Run: `grep -o 'label="[^"]*"' components/sections/wb-pillars.tsx components/sections/wb-vs-generic.tsx components/sections/wb-proof.tsx`
Expected: every `label` string appears verbatim in the handoff table's third column. (WbPillars passes labels via the `PILLARS` const — check `slotLabel:` values there instead.)

- [ ] **Step 3: Commit**

```bash
git add docs/asset-handoffs/why-bridgeway-higgsfield.md
git commit -m "docs(why): Higgsfield asset handoff — slots, prompts, style lock"
```

---

### Task 9: Full-page verification

**Files:**
- No new files. Fixes (if any) go to the files above.

**Interfaces:**
- Consumes: everything above.
- Produces: a verified, shippable page.

- [ ] **Step 1: Production build**

Run: `npm run build`
Expected: build succeeds; `/why-bridgeway` appears in the route list.

- [ ] **Step 2: Copy rules scan**

Run: `grep -rn "—" components/sections/wb-*.tsx app/why-bridgeway/`
Expected: no matches in user-facing strings (code comments are exempt; if a match is a comment, it passes).

Run: `grep -rn 'style={{' components/sections/wb-*.tsx | grep -v 'HedCursorEntry\|lineHeight'`
Expected: no matches (the only `style` prop is the precedented HedCursorEntry one in wb-hero.tsx).

- [ ] **Step 3: Real-browser resting-layout check (manual)**

Open http://localhost:3000/why-bridgeway in a real browser (headless GSAP caveat from CLAUDE.md — if using Chrome CLI, pass an isolated `--user-data-dir=/tmp/cp1`). Verify:

1. Hero: starfield, eyebrow, headline, sub, two buttons; header present.
2. WbPath: path draws while scrolling; all 5 chips readable after the section settles; at <900px width the chips form a row under the fully drawn artwork.
3. WbPillars: 2 rows, cells flush (equal heights per row), labels legible over scrims; single column of 16/10 cells on mobile.
4. WbVsGeneric: dark band, headline, wide placeholder.
5. WbProof: chips left / placeholder right on desktop; media above chips on mobile.
6. WbFinalCta: dark band, headline, two buttons.
7. Header "Why us?" and footer "Why us?" navigate to the page.
8. With OS reduced-motion enabled: WbPath renders fully drawn, page content all visible.

- [ ] **Step 4: Commit any fixes**

```bash
git add -A -- components/sections app/why-bridgeway
git commit -m "fix(why): verification pass fixes"
```

(Skip if no fixes were needed.)
