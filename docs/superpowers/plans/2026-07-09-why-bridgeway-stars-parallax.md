# Why Bridgeway Stars + Parallax Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give both dark bands of `/why-bridgeway` the hero's canvas starfield (with cursor parallax) and add a quiet scroll-parallax + hover-lift package across the page's sections.

**Architecture:** One new pattern component (`DarkBandStars`) wraps the existing canvas `Starfield` with its own `Pointer` ref and a `pointermove` listener on its parent section (HeroDark's exact contract). Each `wb-*` section gains motion inside its own scoped `useGSAP`, gated by `gsap.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)")` with branch cleanup + `mm.revert()`. HeroDark, `starfield.tsx`, and all shared components are untouched.

**Tech Stack:** Next.js 16 · React 19 · Tailwind v4 · GSAP via `@/lib/motion` (ScrollTrigger, quickTo, CustomEase "lux" — all registered by `registerGsap()`).

**Spec:** `docs/superpowers/specs/2026-07-09-why-bridgeway-stars-parallax-design.md` (authoritative).

## Global Constraints

- **Transforms only; parallax never hides content** (no autoAlpha in new tweens). Resting state = final state; mobile and reduced-motion keep today's behavior exactly.
- **All new tweens/listeners live inside** `gsap.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)")` with the branch returning a cleanup and the `useGSAP` callback returning `() => mm.revert()`.
- **Bare hook classes carry no styling:** `.wbv-media`, `.wbf-content`, `.wbpl-cell-a`, `.wbpl-cell-b`, `.wbpr-media` are GSAP selector hooks only.
- **Tailwind v4 utilities only**; use `z-[1]` (house convention, matches KidsFinalCta) even if the IDE suggests `z-1`.
- **GSAP imports only from `@/lib/motion`**, never from "gsap" directly.
- **No copy changes anywhere.** No em dashes in user-facing copy (none are added).
- **No test suite / no lint script exists.** Verification = `npx tsc --noEmit` + rendered-route checks; final task runs `npm run build` (stop any dev server first — it shares `.next`).
- **The repo has unrelated uncommitted WIP files.** NEVER `git add -A` or `git add .` — stage only the files each task names.
- `HedCursorEntry` renders headlines as per-character spans: curl greps must target non-headline strings or classes.

---

### Task 1: DarkBandStars pattern component

**Files:**
- Create: `components/patterns/dark-band-stars.tsx`

**Interfaces:**
- Consumes: `Starfield`, `type Pointer` from `@/components/starfield` (canvas renders `<canvas class="hero-stars">`, which `app/globals.css:138-144` already styles `absolute inset-0 100%/100%`, so it fills this wrapper).
- Produces: `export function DarkBandStars({ density?: number = 0.7, className?: string = "" })` — an `aria-hidden`, `pointer-events-none absolute inset-0` layer. Host contract: parent `<section>` must be `relative`; sibling content must carry `relative z-[1]`.

- [ ] **Step 1: Create the component**

Create `components/patterns/dark-band-stars.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";
import { Starfield, type Pointer } from "@/components/starfield";

/* ============================================================
   DarkBandStars — the hero's canvas starfield for dark content
   bands. Owns the Pointer ref and listens for pointermove on its
   PARENT element (the host <section>; this wrapper itself is
   pointer-events-none), replicating HeroDark's contract
   (hero-dark.tsx: nx/ny normalized -1..1 over the host rect) so
   stars shift opposite the cursor inside the band. Host must be
   `relative`; band content must sit above via `relative z-[1]`.
   ============================================================ */

export function DarkBandStars({
  density = 0.7,
  className = "",
}: {
  /** 1 = hero density; bands default sparser so text stays calm. */
  density?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0, nx: 0, ny: 0 });

  useEffect(() => {
    const host = wrapRef.current?.parentElement;
    if (!host) return;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      pointer.current = {
        x,
        y,
        nx: (x / r.width) * 2 - 1,
        ny: (y / r.height) * 2 - 1,
      };
    };
    host.addEventListener("pointermove", onMove);
    return () => host.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <Starfield pointer={pointer} density={density} />
    </div>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: exit 0.

- [ ] **Step 3: Commit**

```bash
git add components/patterns/dark-band-stars.tsx
git commit -m "feat(why): DarkBandStars — hero starfield for dark content bands"
```

---

### Task 2: Stars + drift in both dark bands

**Files:**
- Modify: `components/sections/wb-vs-generic.tsx` (full replacement below)
- Modify: `components/sections/wb-final-cta.tsx` (full replacement below)

**Interfaces:**
- Consumes: `DarkBandStars` (Task 1); `registerGsap`, `gsap`, `useGSAP`, `useScrollReveal` from `@/lib/motion`. `useScrollReveal` returns a plain `RefObject` — passing the same ref to `useGSAP({ scope: ref })` is the intended composition.
- Produces: unchanged component names/exports (`WbVsGeneric`, `WbFinalCta`); page.tsx untouched.

- [ ] **Step 1: Replace wb-vs-generic.tsx**

Replace the ENTIRE contents of `components/sections/wb-vs-generic.tsx` with:

```tsx
"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

export function WbVsGeneric() {
  const ref = useScrollReveal<HTMLElement>();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          ".wbv-media",
          { yPercent: 5 },
          {
            yPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white"
    >
      <DarkBandStars />
      <PageRail className="relative z-[1]">
        <HedCursorEntry
          as="h2"
          tone="dark"
          lead="Built"
          accent="more carefully."
          size="clamp(32px, 4.5vw, 52px)"
        />
        <div data-reveal className="wbv-media mt-[clamp(32px,4vw,48px)]">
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

- [ ] **Step 2: Replace wb-final-cta.tsx**

Replace the ENTIRE contents of `components/sections/wb-final-cta.tsx` with:

```tsx
"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

export function WbFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          ".wbf-content",
          { yPercent: 4 },
          {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <DarkBandStars density={0.9} />
      <PageRail className="relative z-[1] flex flex-col items-center text-center">
        <div className="wbf-content flex flex-col items-center">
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
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: exit 0.

- [ ] **Step 4: Verify render (dev server on :3000)**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -c '<canvas'`
Expected: `3` (hero + two dark bands).

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o 'wbv-media\|wbf-content' | sort -u | wc -l`
Expected: `2`

- [ ] **Step 5: Commit**

```bash
git add components/sections/wb-vs-generic.tsx components/sections/wb-final-cta.tsx
git commit -m "feat(why): starfields + scroll drift in both dark bands"
```

---

### Task 3: WbPillars parallax + hover lift

**Files:**
- Modify: `components/sections/wb-pillars.tsx` (full replacement below)

**Interfaces:**
- Consumes: `registerGsap`, `gsap`, `useGSAP`, `useScrollReveal` from `@/lib/motion`. quickTo with ease `"lux"` requires `registerGsap()` (module top) — it creates the CustomEase.
- Produces: unchanged export `WbPillars`; `Pillar` type gains a `hookClass` field.

- [ ] **Step 1: Replace wb-pillars.tsx**

Replace the ENTIRE contents of `components/sections/wb-pillars.tsx` with:

```tsx
"use client";

import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

type Pillar = {
  label: string;
  /** Human-readable; becomes the image alt at asset drop-in. Slot-ID mapping
      lives in docs/asset-handoffs/why-bridgeway-higgsfield.md. */
  slotLabel: string;
  /** Literal Tailwind classes; cell owns the aspect ratio. */
  cellClass: string;
  /** GSAP parallax hook (no styling): a = narrow 4/5 cells, b = wide cells. */
  hookClass: "wbpl-cell-a" | "wbpl-cell-b";
};

const PILLARS: Pillar[] = [
  {
    label: "Right fit",
    slotLabel: "Pillar: a learner stepping onto the correct track",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
    hookClass: "wbpl-cell-a",
  },
  {
    label: "One system",
    slotLabel: "Pillar: separate elements locking into one mechanism",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
    hookClass: "wbpl-cell-b",
  },
  {
    label: "Between lessons",
    slotLabel: "Pillar: a continuous thread connecting two points",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
    hookClass: "wbpl-cell-b",
  },
  {
    label: "Clear progress",
    slotLabel: "Pillar: ascending waypoints lighting in sequence",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
    hookClass: "wbpl-cell-a",
  },
];

export function WbPillars() {
  const ref = useScrollReveal<HTMLElement>();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        /* Scroll parallax: narrow cells drift more than wide cells. */
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo(".wbpl-cell-a", { yPercent: 6 }, { yPercent: -6, ease: "none", duration: 1 }, 0);
        tl.fromTo(".wbpl-cell-b", { yPercent: 3 }, { yPercent: -3, ease: "none", duration: 1 }, 0);

        /* Hover lift: quiet quickTo rise + micro-scale per cell. */
        const cells = gsap.utils.toArray<HTMLElement>(".wbpl-cell-a, .wbpl-cell-b", root);
        const cleanups = cells.map((cell) => {
          const yTo = gsap.quickTo(cell, "y", { duration: 0.4, ease: "lux" });
          const sTo = gsap.quickTo(cell, "scale", { duration: 0.4, ease: "lux" });
          const enter = () => {
            yTo(-6);
            sTo(1.015);
          };
          const leave = () => {
            yTo(0);
            sTo(1);
          };
          cell.addEventListener("pointerenter", enter);
          cell.addEventListener("pointerleave", leave);
          return () => {
            cell.removeEventListener("pointerenter", enter);
            cell.removeEventListener("pointerleave", leave);
          };
        });

        return () => {
          cleanups.forEach((fn) => fn());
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
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail>
        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-3">
          {PILLARS.map((p) => (
            <div
              key={p.label}
              data-reveal
              className={`${p.hookClass} relative overflow-hidden rounded-[22px] ${p.cellClass}`}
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

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: exit 0.

- [ ] **Step 3: Verify render**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o 'wbpl-cell-[ab]' | sort | uniq -c`
Expected: `2 wbpl-cell-a` and `2 wbpl-cell-b`.

- [ ] **Step 4: Commit**

```bash
git add components/sections/wb-pillars.tsx
git commit -m "feat(why): pillar bento scroll parallax + hover lift"
```

---

### Task 4: WbProof drift + WbPath underlay depth

**Files:**
- Modify: `components/sections/wb-proof.tsx` (full replacement below)
- Modify: `components/sections/wb-path.tsx` (one added line, shown below)

**Interfaces:**
- Consumes: same motion imports as Task 2. `wb-path.tsx`'s existing scrubbed timeline (`tl`) — the new tween joins it at position 0, no new ScrollTrigger.
- Produces: unchanged exports `WbProof`, `WbPath`.

- [ ] **Step 1: Replace wb-proof.tsx**

Replace the ENTIRE contents of `components/sections/wb-proof.tsx` with:

```tsx
"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

const PROOF_CHIPS = ["CEFR", "Guided flow", "14-day refund"];

export function WbProof() {
  const ref = useScrollReveal<HTMLElement>();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          ".wbpr-media",
          { yPercent: 5 },
          {
            yPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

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

        <div data-reveal className="wbpr-media order-1 min-[900px]:order-2">
          <MediaSlot label="Blueprint-like framework drafted on dark paper" ratio="4/5" />
        </div>
      </PageRail>
    </section>
  );
}
```

- [ ] **Step 2: Add the underlay drift to wb-path.tsx**

In `components/sections/wb-path.tsx`, directly AFTER the existing drawSVG tween block:

```tsx
        tl.fromTo(
          [".wbp-line-soft", ".wbp-line"],
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 1, ease: "none" },
          0,
        );
```

add this tween (same timeline, position 0 — no new ScrollTrigger):

```tsx
        /* Depth: the soft underlay drifts slightly against the crisp line.
           Nodes/chips stay anchored; only the shadow layer moves. */
        tl.fromTo(".wbp-line-soft", { y: 6 }, { y: -6, ease: "none", duration: 1 }, 0);
```

Change nothing else in the file.

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: exit 0.

- [ ] **Step 4: Verify render**

Run: `curl -s http://localhost:3000/why-bridgeway | grep -c 'wbpr-media'`
Expected: `1`

- [ ] **Step 5: Commit**

```bash
git add components/sections/wb-proof.tsx components/sections/wb-path.tsx
git commit -m "feat(why): proof media drift + path underlay depth"
```

---

### Task 5: Verification

**Files:**
- No new files; fixes (if any) go to the files above.

**Interfaces:**
- Consumes: everything above.

- [ ] **Step 1: Production build**

Stop any dev server first (shares `.next`). Then:

Run: `npm run build`
Expected: build succeeds; `/why-bridgeway` in route list.

- [ ] **Step 2: DOM checks against the production server**

Run `npm run start`, then:

Run: `curl -s http://localhost:3000/why-bridgeway | grep -c '<canvas'`
Expected: `3`

Run: `curl -s http://localhost:3000/why-bridgeway | grep -c 'relative z-\[1\]'`
Expected: `2` or more (both dark bands' PageRails).

Run: `curl -s http://localhost:3000/why-bridgeway | grep -o 'wbv-media\|wbf-content\|wbpl-cell-a\|wbpl-cell-b\|wbpr-media' | sort -u | wc -l`
Expected: `5`

- [ ] **Step 3: Headless resting-layout check (best-effort)**

Headless Chrome with isolated profile (`--user-data-dir`), realistic viewports (1440x900, 390x844, CDP tiles if available): stars visible in both dark bands at rest; layout otherwise unchanged vs. the pre-enhancement page; reduced-motion emulation renders today's static state. GSAP entrances look frozen headlessly (CLAUDE.md caveat) — assess presence/layout, not motion. Stop the server when done; leave nothing running.

Left for manual review in a real browser: parallax feel while scrolling, pillar hover lift, star cursor-shift inside the dark bands.

- [ ] **Step 4: Commit any fixes**

```bash
git add -- components/sections components/patterns/dark-band-stars.tsx
git commit -m "fix(why): stars/parallax verification fixes"
```

(Skip if no fixes were needed.)
