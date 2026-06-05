# Feature Section Split Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Split the single `ScFeature` section into three independent sections — an intro band (title + copy), a full-bleed 100vw×100vh video, and a 100vh centered Speaking Club card — with the video and card snapping into view via Lenis.

**Architecture:** `ScFeature` is decomposed into `ScFeatureIntro`, `ScFeatureVideo`, `ScFeatureCard`. The Lenis instance created in `SmoothScroll` is exposed via a module store so a shared `Snap` (from `lenis/snap`) can register the video and card sections as snap targets through a `useSnapTarget` hook. All existing GSAP (reveal, connector wiring, node pulse, card float) moves with the card, verbatim.

**Tech Stack:** Next.js 16, React 19, TypeScript, GSAP + @gsap/react, Lenis 1.3.23 (`lenis/snap`), react-icons.

**Verification model:** This is visual/animation work with no unit-test surface — correctness is verified in a real browser per CLAUDE.md. Each task gates on `npx tsc --noEmit` (types) and, at the end, `npm run build` (structural), plus a described manual browser check. No failing-test-first.

---

## File Structure

- `components/smooth-scroll.tsx` — **modify**: add a module-level Lenis store (`getLenis`, `subscribeLenis`) alongside the existing component.
- `lib/snap.ts` — **create**: shared `Snap` lifecycle + `useSnapTarget(ref)` hook. Single responsibility: snap registration.
- `components/sections/sc-feature-intro.tsx` — **create**: eyebrow + title + copy band.
- `components/sections/sc-feature-video.tsx` — **create**: full-bleed video section (snap target).
- `components/sections/sc-feature-card.tsx` — **create**: card + connector chips section (snap target). Owns `CHIPS`, `Chip`, all card GSAP.
- `components/sections/sc-feature.tsx` — **delete** after the three exist.
- `app/adults/speaking-club/page.tsx` — **modify**: render the three sections.

---

## Task 1: Expose the Lenis instance from SmoothScroll

**Files:**
- Modify: `components/smooth-scroll.tsx`

- [ ] **Step 1: Add the Lenis store above the component**

Add this block immediately after the imports (before `export default function SmoothScroll`):

```tsx
/* ------------------------------------------------------------------
   Lenis instance store. SmoothScroll creates Lenis in an effect (async
   to first render, skipped under reduced-motion), so consumers that need
   the *same* instance (e.g. lenis/snap) subscribe here instead of
   creating their own. getLenis() returns the live instance or null.
   ------------------------------------------------------------------ */
let lenisInstance: Lenis | null = null;
const lenisSubscribers = new Set<(l: Lenis | null) => void>();

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function subscribeLenis(cb: (l: Lenis | null) => void): () => void {
  lenisSubscribers.add(cb);
  cb(lenisInstance); // fire immediately with current state
  return () => lenisSubscribers.delete(cb);
}

function setLenis(l: Lenis | null) {
  lenisInstance = l;
  lenisSubscribers.forEach((cb) => cb(l));
}
```

- [ ] **Step 2: Wire setLenis into the effect**

In the existing `useEffect`, set the instance after creation and clear it on destroy. Change the body so that right after `const lenis = new Lenis({ ... });` you add `setLenis(lenis);`, and in the cleanup return, add `setLenis(null);`. The cleanup becomes:

```tsx
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
```

And immediately after the `new Lenis({...})` call:

```tsx
    setLenis(lenis);
```

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS (no errors). `Lenis` is already imported in this file.

- [ ] **Step 4: Commit**

```bash
git add components/smooth-scroll.tsx
git commit -m "Expose shared Lenis instance via module store"
```

---

## Task 2: Shared Snap + useSnapTarget hook

**Files:**
- Create: `lib/snap.ts`

- [ ] **Step 1: Create `lib/snap.ts`**

```tsx
"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import Snap from "lenis/snap";
import { subscribeLenis } from "@/components/smooth-scroll";

/* ------------------------------------------------------------------
   Lenis section snapping. lenis/snap must attach to the SAME Lenis
   instance SmoothScroll creates (native CSS scroll-snap does not work
   under Lenis). A single shared Snap is created lazily once Lenis is
   available and torn down when the last target unregisters.

   useSnapTarget(ref) registers an element as a "proximity" snap point
   (snaps when near, never traps you mid-scroll). Desktop + no-reduced-
   motion only — under reduced motion Lenis never exists, so this is a
   graceful no-op.
   ------------------------------------------------------------------ */

let sharedSnap: Snap | null = null;
let targetCount = 0;

function ensureSnap(lenis: import("lenis").default): Snap {
  if (!sharedSnap) {
    sharedSnap = new Snap(lenis, {
      type: "proximity",
      duration: 1.0,
    });
  }
  return sharedSnap;
}

function releaseSnap() {
  targetCount -= 1;
  if (targetCount <= 0 && sharedSnap) {
    sharedSnap.destroy();
    sharedSnap = null;
    targetCount = 0;
  }
}

export function useSnapTarget(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const desktop = window.matchMedia("(min-width: 900px)");
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!desktop.matches || !motionOk.matches) return;

    let removeElement: (() => void) | null = null;

    const unsubscribe = subscribeLenis((lenis) => {
      // tear down a prior registration if Lenis went away / changed
      if (removeElement) {
        removeElement();
        removeElement = null;
        releaseSnap();
      }
      if (lenis && ref.current) {
        const snap = ensureSnap(lenis);
        targetCount += 1;
        removeElement = snap.addElement(ref.current, { align: "center" });
      }
    });

    return () => {
      unsubscribe();
      if (removeElement) {
        removeElement();
        removeElement = null;
        releaseSnap();
      }
    };
  }, [ref]);
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS. If `lenis/snap` types resolve oddly, confirm `node_modules/lenis/dist/lenis-snap.d.ts` exports `Snap as default` (it does).

- [ ] **Step 3: Commit**

```bash
git add lib/snap.ts
git commit -m "Add shared Lenis Snap + useSnapTarget hook"
```

---

## Task 3: ScFeatureIntro section

**Files:**
- Create: `components/sections/sc-feature-intro.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { useRef } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";

registerGsap();

/* ============================================================
   Feature intro band — eyebrow + giant two-tone title + right-
   aligned supporting copy. Natural height (not 100vh). Navy.
   ============================================================ */

export function ScFeatureIntro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll("[data-reveal]"));
        gsap.from(reveal, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: { trigger: scope, start: "top 78%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, #0a0f4c 0%, #00053e 100%)",
        color: "#eaeefc",
        padding: "clamp(72px, 10vw, 130px) 0",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(60% 50% at 60% 20%, rgba(37,99,235,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1180, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>
        <div data-reveal style={{ marginBottom: 18 }}>
          <Eyebrow dark>Feature</Eyebrow>
        </div>
        <h2
          data-reveal
          style={{
            fontFamily: "var(--font-gotham), sans-serif",
            fontWeight: 700,
            fontSize: "clamp(48px, 11vw, 120px)",
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            textTransform: "uppercase",
            color: "#f3f6ff",
            margin: 0,
            maxWidth: 1100,
          }}
        >
          More than a casual{" "}
          <span style={{ color: "#7d8fd6" }}>conversation group</span>
        </h2>
        <div style={{ display: "flex", justifyContent: "flex-end", margin: "clamp(28px, 4vw, 48px) 0 0" }}>
          <p
            data-reveal
            className="ft-sub"
            style={{ fontSize: 16.5, lineHeight: 1.6, color: "#aab2e0", maxWidth: 440, textAlign: "right" }}
          >
            A speaking format with clearer level fit, stronger continuity, and a
            more serious environment than random drop-in conversation spaces.
          </p>
        </div>
      </div>
      <style>{`
        @media (max-width: 899px) {
          .ft-sub { text-align: left !important; max-width: 100% !important; }
        }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-feature-intro.tsx
git commit -m "Add ScFeatureIntro section (title + copy band)"
```

---

## Task 4: ScFeatureVideo section (full-bleed, snap target)

**Files:**
- Create: `components/sections/sc-feature-video.tsx`

- [ ] **Step 1: Create the file**

```tsx
"use client";

import { useRef } from "react";
import { LuPlay } from "react-icons/lu";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";
import { useSnapTarget } from "@/lib/snap";

registerGsap();

/* ============================================================
   Feature video — full-bleed 100vw x 100vh media block + play
   button. Edge-to-edge: the purple media fills the viewport.
   Registered as a Lenis snap target.
   ============================================================ */

export function ScFeatureVideo() {
  const root = useRef<HTMLDivElement>(null);
  useSnapTarget(root);

  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const media = scope.querySelector<HTMLElement>(".ft-media");
        if (!media) return;
        gsap.from(media, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          ease: M.ease,
          scrollTrigger: { trigger: scope, start: "top 78%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <div
        className="ft-media"
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(150deg, #b7b3e6 0%, #9c98d8 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <button
          aria-label="Play"
          className="ft-play"
          style={{
            display: "grid",
            placeContent: "center",
            width: 96,
            height: 96,
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.6)",
            background: "rgba(255,255,255,0.18)",
            backdropFilter: "blur(4px)",
            cursor: "pointer",
            color: "#fff",
            transition: "transform 0.25s cubic-bezier(0.16,1,0.3,1), background 0.25s",
          }}
        >
          <LuPlay size={30} fill="#fff" />
        </button>
      </div>
      <style>{`
        .ft-play:hover { transform: scale(1.06); background: rgba(255,255,255,0.28); }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-feature-video.tsx
git commit -m "Add ScFeatureVideo section (full-bleed video, snap target)"
```

---

## Task 5: ScFeatureCard section (100vh centered, snap target)

**Files:**
- Create: `components/sections/sc-feature-card.tsx`

- [ ] **Step 1: Create the file**

This moves the card composition, `CHIPS`, `Chip`, and all card GSAP (connector wiring, node pulse, desktop float) from the old `sc-feature.tsx`, verbatim, into a 100vh centered section.

```tsx
"use client";

import { useRef } from "react";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import { useSnapTarget } from "@/lib/snap";

registerGsap();

/* ============================================================
   Feature card — tilted frosted Speaking Club card with connector
   lines out to labeled stat chips. 100vh, vertically centered on
   navy. Registered as a Lenis snap target. Stacks on mobile.
   ============================================================ */

const CHIPS = [
  { big: "4", small: "sessions / month", top: "10%" },
  { big: "By level", small: "grouped", top: "37%" },
  { big: "790 MDL", small: "/ month", top: "63%" },
  { big: "Live", small: "real practice", top: "88%" },
];

function Chip({ big, small }: { big: string; small: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 2,
        padding: "10px 18px",
        borderRadius: 12,
        background: "rgba(217,228,252,0.06)",
        border: "1px solid rgba(120,140,255,0.45)",
        backdropFilter: "blur(6px)",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: 15, color: "#ffffff", letterSpacing: "-0.01em" }}>
        {big}
      </span>
      <span style={{ fontSize: 12, color: "#9fb0e8" }}>{small}</span>
    </div>
  );
}

export function ScFeatureCard() {
  const root = useRef<HTMLDivElement>(null);
  useSnapTarget(root);

  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = scope.querySelector<HTMLElement>(".ft-stage");
        if (stage) {
          gsap.from(stage, {
            autoAlpha: 0,
            y: 30,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: { trigger: scope, start: "top 78%", once: true },
          });
        }

        const rows = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".ft-chip-row"));
        const lines = rows.map((r) => r.querySelector<HTMLElement>(".ft-line"));
        const nodes = rows.map((r) => r.querySelector<HTMLElement>(".ft-node"));
        const chips = rows.map((r) => r.querySelector<HTMLElement>(".ft-chip"));

        const wire = gsap.timeline({
          scrollTrigger: { trigger: ".ft-stage", start: "top 88%", once: true },
        });
        wire
          .from(lines, { scaleX: 0, transformOrigin: "left center", duration: 0.5, stagger: 0.12, ease: "power3.out" }, 0.2)
          .from(nodes, { scale: 0, autoAlpha: 0, duration: 0.4, stagger: 0.12, ease: "back.out(2)" }, 0.28)
          .from(chips, { autoAlpha: 0, x: 14, duration: 0.5, stagger: 0.12, ease: "power3.out" }, 0.34);

        nodes.forEach((n, i) => {
          if (!n) return;
          gsap.to(n, {
            boxShadow: "0 0 18px 5px rgba(125,143,214,0.85)",
            scale: 1.18,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.25,
          });
        });
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const card = scope.querySelector<HTMLElement>(".ft-card");
        if (!card) return;
        gsap.set(card, { clearProps: "transform" });
        gsap.set(card, { yPercent: -50, rotation: -8 });
        const float = gsap.to(card, {
          y: "+=14",
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        return () => float.kill();
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="ft-card-section"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, #0a0f4c 0%, #00053e 100%)",
        color: "#eaeefc",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(48px, 8vw, 96px) 0",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(60% 50% at 50% 50%, rgba(37,99,235,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1180, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>
        <div
          className="ft-stage"
          style={{ position: "relative", minHeight: 420, maxWidth: 760, margin: "0 auto" }}
        >
          <div
            className="ft-card"
            style={{
              position: "absolute",
              left: "2%",
              top: "50%",
              width: "min(58%, 320px)",
              aspectRatio: "0.66",
              transform: "translateY(-50%) rotate(-8deg)",
              willChange: "transform",
              borderRadius: 24,
              background:
                "linear-gradient(150deg, rgba(120,140,255,0.22) 0%, rgba(37,99,235,0.32) 55%, rgba(10,15,76,0.5) 100%)",
              border: "1px solid rgba(160,178,255,0.4)",
              boxShadow: "0 40px 90px -40px rgba(37,99,235,0.7)",
              backdropFilter: "blur(10px)",
              overflow: "hidden",
            }}
          >
            <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 30% 0%, rgba(255,255,255,0.18) 0%, transparent 50%)" }} />
            <div style={{ position: "absolute", left: 22, top: 20, fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.04em", color: "rgba(255,255,255,0.9)" }}>
              Speaking Club
            </div>
            <div style={{ position: "absolute", left: 22, bottom: 22, fontFamily: "var(--font-inter), sans-serif", fontSize: 13, letterSpacing: "0.18em", color: "rgba(217,228,252,0.85)" }}>
              •••• &nbsp;ADULTS
            </div>
          </div>

          <div className="ft-chips" style={{ position: "absolute", inset: 0 }}>
            {CHIPS.map((c, i) => (
              <div
                key={i}
                className="ft-chip-row"
                style={{
                  position: "absolute",
                  right: "0%",
                  top: c.top,
                  transform: "translateY(-50%)",
                  display: "flex",
                  alignItems: "center",
                  gap: 0,
                }}
              >
                <span className="ft-line" aria-hidden style={{ width: "clamp(28px, 6vw, 90px)", height: 1, borderTop: "1px dashed rgba(160,178,255,0.55)", display: "inline-block" }} />
                <span className="ft-node" aria-hidden style={{ width: 9, height: 9, borderRadius: 999, background: "#7d8fd6", boxShadow: "0 0 12px 2px rgba(125,143,214,0.6)", margin: "0 10px 0 -1px" }} />
                <span className="ft-chip">
                  <Chip big={c.big} small={c.small} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 899px) {
          .ft-card-section { min-height: auto !important; }
          .ft-stage { min-height: 360px; }
          .ft-card { position: relative !important; left: auto !important; top: auto !important; transform: rotate(-6deg) !important; margin: 0 auto 28px; width: min(78%, 300px) !important; }
          .ft-chips { position: static !important; display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
          .ft-chips > div { position: static !important; transform: none !important; justify-content: center; }
          .ft-chips > div > span:first-child, .ft-chips > div > span:nth-child(2) { display: none !important; }
        }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add components/sections/sc-feature-card.tsx
git commit -m "Add ScFeatureCard section (100vh centered, snap target)"
```

---

## Task 6: Wire the page and delete old ScFeature

**Files:**
- Modify: `app/adults/speaking-club/page.tsx`
- Delete: `components/sections/sc-feature.tsx`

- [ ] **Step 1: Update page imports and render**

Replace the `ScFeature` import line and the `<ScFeature />` render. The file becomes:

```tsx
import type { Metadata } from "next";
import { ScHero } from "@/components/sections/sc-hero";
import { ScFeatureIntro } from "@/components/sections/sc-feature-intro";
import { ScFeatureVideo } from "@/components/sections/sc-feature-video";
import { ScFeatureCard } from "@/components/sections/sc-feature-card";

export const metadata: Metadata = {
  title: "Adults Speaking Club — Bridgeway",
  description:
    "More speaking practice for adults who need English to stay active. A structured, level-based monthly speaking format. 4 sessions / month · 790 MDL.",
};

export default function SpeakingClubAdults() {
  return (
    <main>
      <ScHero />
      <ScFeatureIntro />
      <ScFeatureVideo />
      <ScFeatureCard />
    </main>
  );
}
```

- [ ] **Step 2: Delete the old combined section**

Run: `git rm components/sections/sc-feature.tsx`
Expected: file removed. Confirm nothing else imports it:
Run: `grep -rn "sc-feature\"" app components --include=*.tsx; grep -rn "ScFeature\b" app components --include=*.tsx`
Expected: only references to the three new components, none to the bare `ScFeature`/`sc-feature`.

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add app/adults/speaking-club/page.tsx components/sections/sc-feature.tsx
git commit -m "Wire three feature sections into page; remove old ScFeature"
```

---

## Task 7: Build gate + browser verification

**Files:** none (verification only)

- [ ] **Step 1: Production build**

Run: `npm run build`
Expected: build succeeds, no type/lint errors, `/adults/speaking-club` compiles.

- [ ] **Step 2: Manual browser check (real browser, per CLAUDE.md)**

Run `npm run dev`, open http://localhost:3000/adults/speaking-club. Verify:
- Intro band shows eyebrow + giant title + right-aligned copy.
- Scrolling down, the **video fills the entire viewport** edge-to-edge (no navy margins), play button centered.
- The **card is NOT in the same viewport** as the video — it's its own 100vh section below.
- Scrolling near the video / card **snaps** that section into view (gentle proximity snap, not a hard lock).
- Card section: tilted card centered, connector lines/nodes/chips animate in on enter, nodes pulse, card floats.
- Resize to <900px: sections revert to natural height, no snap, card + chips stack as a list (connector lines hidden). No horizontal scrollbar from the 100vw video.
- Toggle OS reduced-motion: no snapping, content fully visible at rest.

- [ ] **Step 3: Final commit (if any verification tweaks were needed)**

```bash
git add -A
git commit -m "Verify feature section split in browser"
```

(Skip if no changes were required.)

---

## Self-Review

- **Spec coverage:** Intro (Task 3), full-bleed video 100vw×100vh + snap (Task 4), card 100vh centered + snap with all GSAP moved verbatim (Task 5), Lenis store (Task 1), shared Snap + hook (Task 2), page wiring + old-file delete (Task 6), build + browser verify incl. mobile/reduced-motion (Task 7). All spec sections covered.
- **Placeholders:** none — every code step is complete.
- **Type consistency:** `getLenis`/`subscribeLenis`/`setLenis` (Task 1) match usage in `lib/snap.ts` (Task 2); `useSnapTarget(ref)` signature matches calls in Tasks 4 & 5; class/data names (`.ft-stage`, `.ft-card`, `.ft-chips`, `.ft-chip-row`, `.ft-line`, `.ft-node`, `.ft-chip`, `CHIPS`, `Chip`) are consistent with the GSAP selectors.
- **Mobile min-height reset** uses an explicit `.ft-card-section` class on the `<section>` (set in Task 5) — no `:has()` dependency.
