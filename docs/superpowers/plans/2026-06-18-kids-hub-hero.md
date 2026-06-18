# Kids Hub Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build section 1 (HERO) of the new Kids landing page — a calm, premium, dark "space-voyage" two-column hero with a `rocket_kid.png` anchor — at `app/kids/page.tsx` + `components/kids/KidsHero.tsx`.

**Architecture:** A `"use client"` `KidsHero` section sits on the existing `<HeroDark bottomRounded>` base (navy gradient, canvas starfield, cursor glow, blueprint grid, `SiteHeader`). A `PageRail` holds a two-column grid: left text column (eyebrow → `<h1 data-h1>` two-tone headline → subhead → spec chip-row + reveal caption → CTA pair → support line), right rocket column (`next/image` rocket with a radial glow halo + shimmering exhaust beam). One `useGSAP` scoped to the section drives entrance via `heroReveal()` plus a rocket float/sway loop, a ScrollTrigger parallax, an exhaust shimmer, and sparse decorative star twinkles — all gated through `gsap.matchMedia()`. The page route mirrors the existing Adults pages.

**Tech Stack:** Next.js 16 (App Router, TS, Tailwind v4), React 19, GSAP + @gsap/react (`useGSAP`, `heroReveal`, `ScrollTrigger`, SplitText, `"lux"` CustomEase), `next/image`. Lenis (`SmoothScroll`) and `ButtonHoverInit` are already mounted globally in `app/layout.tsx`.

## Global Constraints

- **No new dependencies, colors, or fonts.** Use only what's in `package.json` and the tokens in `app/globals.css`.
- **Tailwind v4 utilities only** in `className` — no inline `style={{...}}` except (1) values GSAP must own/animate (set via `gsap.set`/tweens, not `style`), (2) genuinely dynamic per-item values. One scoped `<style>` block in the component is allowed for the frosted badge/chip recipe + decorative CSS; **no `@keyframes` for the hero motion** — all motion lives in GSAP.
- **Real copy verbatim** (from the spec). Headline: `English classes that feel clear, calm, and worth trusting`. Eyebrow: `English for kids`. Subhead: `For parents who want real structure, not lessons that look busy and lead nowhere.` Spec chips: `8 weeks` · `3 classes/week` · `60 min` · `groups of 5–8` · `2990 MDL`. CTAs: `Get Started`, `Talk to Us`. Support: `Small groups. Clear structure. Stronger foundations from the start.` Caption: `Placed by age and level — never just by availability.`
- **Motion register:** transforms + `autoAlpha` only; nothing bounces or spins; durations 0.8–1.4s, staggers 0.06–0.12s, distances 20–40px; ease `"lux"`/`power3.out`/`sine.inOut`; target 60fps. Gate ALL motion through `gsap.matchMedia()`; under `prefers-reduced-motion: reduce` drop float/parallax/shimmer/twinkle and just fade content in (`heroReveal` already no-ops).
- **Content visible by default** — resting state = final state; a failed/absent timeline never leaves the hero blank.
- **No test runner exists.** Per-task verification = `npx tsc --noEmit` (typecheck) + `npm run build` (compile/SSR) + a real-browser resting-state check (`npm run dev` → http://localhost:3000/kids). Headless screenshots are unreliable for GSAP here (CLAUDE.md), so the browser check is manual/visual.

---

## File Structure

- **Create `app/kids/page.tsx`** — server component: `metadata` + `<main className="page-stack">` rendering `<KidsHero />` then `<SiteFooter />`. Responsibility: route + page composition only.
- **Create `components/kids/KidsHero.tsx`** — `"use client"` hero section. Responsibility: the entire hero composition + its scoped GSAP. Self-contained; owns its small `<style>` block.

No other files change. (`HeroDark`, `PageRail`, `Button`, `SiteFooter`, `lib/motion.ts`, `app/globals.css`, `public/rocket_kid.png` already exist and are reused unchanged.)

---

### Task 1: Route + page shell (static, no motion yet)

Gets `/kids` rendering with the hero base and final-state content visible, before any GSAP wiring. This is the independently-reviewable "it loads and reads correctly" milestone.

**Files:**
- Create: `components/kids/KidsHero.tsx`
- Create: `app/kids/page.tsx`

**Interfaces:**
- Consumes: `HeroDark` (`components/hero-dark.tsx`, default-ish named export `HeroDark`, props `{ minHeight?, header?, bottomRounded?, fullViewport?, children }`); `PageRail` (`components/ui/page-rail.tsx`, named, forwards `ref`, takes `className`); `Button` (`components/ui/button.tsx`, named, props `{ variant?: "primary"|"ghost"; dark?: boolean; className?; children }`); `SiteFooter` (`components/site-footer.tsx`, named); `next/image` default `Image`.
- Produces: named export `KidsHero` (no props), imported by `app/kids/page.tsx`.

- [ ] **Step 1: Create `components/kids/KidsHero.tsx` with the static composition.**

```tsx
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HeroDark } from "@/components/hero-dark";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";

const SPEC_CHIPS = ["8 weeks", "3 classes/week", "60 min", "groups of 5–8", "2990 MDL"];

export function KidsHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [capOpen, setCapOpen] = useState(false);

  return (
    <HeroDark minHeight={760} bottomRounded>
      <PageRail
        ref={scope}
        className="relative z-[2] grid items-center gap-[clamp(36px,5vw,64px)] py-[clamp(40px,6vw,80px)] min-[900px]:grid-cols-2"
      >
        {/* LEFT — text */}
        <div className="flex flex-col items-start text-left max-[899px]:items-center max-[899px]:text-center">
          <span data-reveal className="kids-badge">
            <span className="kids-badge-dot" />
            ENGLISH FOR KIDS
          </span>

          <h1
            data-h1
            className="mt-[clamp(22px,3.4vw,34px)] max-w-[15ch] font-[family-name:var(--font-gotham)] font-black text-white text-[clamp(40px,6.2vw,70px)] leading-[1.08] tracking-[-0.03em] text-balance"
          >
            English classes that feel clear, calm, and{" "}
            <span className="text-[var(--color-primary)]">worth trusting</span>
          </h1>

          <p
            data-reveal
            className="mt-[clamp(20px,2.6vw,30px)] max-w-[46ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.8vw,19px)] leading-[1.6] text-[#aab2e0]"
          >
            For parents who want real structure, not lessons that look busy and lead nowhere.
          </p>

          {/* spec chip-row */}
          <div
            data-reveal
            className="mt-[clamp(24px,3vw,34px)] w-full"
            onMouseEnter={() => setCapOpen(true)}
            onMouseLeave={() => setCapOpen(false)}
          >
            <button
              type="button"
              className="flex flex-wrap gap-2.5 text-left max-[899px]:justify-center"
              aria-expanded={capOpen}
              aria-controls="kids-chip-caption"
              onClick={() => setCapOpen((v) => !v)}
            >
              {SPEC_CHIPS.map((chip) => (
                <span key={chip} className="kids-chip">
                  {chip}
                </span>
              ))}
            </button>
            <p
              id="kids-chip-caption"
              className={`overflow-hidden font-[family-name:var(--font-inter)] text-[13px] text-[#7d85b8] transition-all duration-300 ease-out ${
                capOpen ? "mt-3 max-h-10 opacity-100" : "mt-0 max-h-0 opacity-0"
              }`}
            >
              Placed by age and level — never just by availability.
            </p>
          </div>

          {/* CTAs */}
          <div
            data-reveal
            className="mt-[clamp(28px,3.4vw,40px)] flex flex-wrap gap-3.5 max-[899px]:justify-center"
          >
            <Button variant="primary">Get Started</Button>
            <Button variant="ghost" dark>
              Talk to Us
            </Button>
          </div>

          <p
            data-reveal
            className="mt-[clamp(22px,2.6vw,30px)] font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] text-[#7d85b8]"
          >
            Small groups. Clear structure. Stronger foundations from the start.
          </p>
        </div>

        {/* RIGHT — rocket */}
        <div className="relative flex items-center justify-center max-[899px]:order-last">
          <div className="kids-halo" aria-hidden />
          <div className="kids-exhaust" aria-hidden />
          <Image
            src="/rocket_kid.png"
            alt="Bridgeway rocket ascending — the kids English course as a launch into orbit"
            width={520}
            height={640}
            priority
            className="kids-rocket relative z-[1] h-auto w-[clamp(220px,34vw,460px)]"
          />
        </div>
      </PageRail>

      <style>{`
        .kids-badge {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 18px 8px 14px;
          border-radius: 999px;
          font-family: var(--font-inter), sans-serif;
          font-size: 12.5px; font-weight: 600; letter-spacing: 0.16em;
          color: #dfe6ff;
          background: linear-gradient(180deg, rgba(217,228,252,0.12) 0%, rgba(120,143,214,0.08) 100%);
          border: 1px solid rgba(160,178,255,0.42);
          box-shadow:
            0 0 0 1px rgba(37,99,235,0.10),
            0 8px 24px -12px rgba(37,99,235,0.55),
            inset 0 1px 0 rgba(255,255,255,0.14);
          backdrop-filter: blur(6px);
        }
        .kids-badge-dot {
          width: 7px; height: 7px; border-radius: 999px;
          background: #7da0ff;
          box-shadow: 0 0 10px 2px rgba(125,160,255,0.9);
        }
        .kids-chip {
          display: inline-flex;
          align-items: center;
          padding: 7px 14px;
          border-radius: 999px;
          font-family: var(--font-inter), sans-serif;
          font-size: 13px; font-weight: 500;
          color: #dfe6ff;
          background: rgba(217,228,252,0.06);
          border: 1px solid rgba(160,178,255,0.28);
          backdrop-filter: blur(6px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .kids-chip:hover { border-color: rgba(160,178,255,0.5); background: rgba(217,228,252,0.1); }
        /* radial glow halo behind the rocket (mirrors .hero-glow recipe) */
        .kids-halo {
          position: absolute;
          width: clamp(320px, 40vw, 620px);
          height: clamp(320px, 40vw, 620px);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(37,99,235,0.34) 0%,
            rgba(37,99,235,0.12) 38%,
            rgba(37,99,235,0) 70%
          );
          pointer-events: none;
        }
        /* shimmering exhaust beam beneath the rocket */
        .kids-exhaust {
          position: absolute;
          bottom: clamp(-40px, -4vw, -10px);
          width: clamp(60px, 9vw, 120px);
          height: clamp(140px, 22vw, 300px);
          border-radius: 50%;
          background: radial-gradient(
            ellipse at top,
            rgba(125,160,255,0.55) 0%,
            rgba(37,99,235,0.28) 30%,
            rgba(37,99,235,0) 72%
          );
          filter: blur(6px);
          pointer-events: none;
        }
      `}</style>
    </HeroDark>
  );
}
```

- [ ] **Step 2: Create `app/kids/page.tsx`.**

```tsx
import type { Metadata } from "next";
import { KidsHero } from "@/components/kids/KidsHero";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "English for Kids | Clear, Calm, Structured Classes | Bridgeway",
  description:
    "English classes for kids that feel clear, calm, and worth trusting. Real structure, small groups, and stronger foundations from the start.",
};

export default function KidsPage() {
  return (
    <main className="page-stack">
      <KidsHero />
      <SiteFooter />
    </main>
  );
}
```

- [ ] **Step 3: Typecheck.**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors. (If `HeroDark`/`PageRail`/`Button`/`SiteFooter` import paths or prop names mismatch, fix the import/usage to match the real signatures listed under Interfaces.)

- [ ] **Step 4: Build.**

Run: `npm run build`
Expected: build succeeds; output lists the `/kids` route. No SSR/"use client" errors.

- [ ] **Step 5: Real-browser resting-state check.**

Run: `npm run dev`, open http://localhost:3000/kids.
Expected: hero renders on the dark starfield base; left column reads eyebrow → headline (with "worth trusting" in royal blue) → subhead → 5 chips → Get Started / Talk to Us → support line; rocket image on the right with a soft blue halo behind and an exhaust glow beneath; nothing clipped at narrow widths (resize down to ~360px — content stacks, rocket goes below). Chips caption toggles open on hover and on click. AA-legible text on navy.

- [ ] **Step 6: Commit.**

```bash
git add app/kids/page.tsx components/kids/KidsHero.tsx
git commit -m "feat(kids): static Kids hub hero — route + two-column composition

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

### Task 2: Entrance + rocket/exhaust/star motion (GSAP, matchMedia-gated)

Adds the single scoped `useGSAP`. Separated from Task 1 so a reviewer can confirm the static layout independently of the motion, and so a motion regression can't mask a layout error.

**Files:**
- Modify: `components/kids/KidsHero.tsx` (add imports + `useGSAP` block; add `data-rocket` / `data-exhaust` hooks + 2 star elements)

**Interfaces:**
- Consumes: `lib/motion.ts` — `registerGsap`, `gsap`, `ScrollTrigger`, `useGSAP`, `heroReveal`, `M`. `heroReveal(scope: HTMLElement, opts?)` reveals `[data-h1]` (SplitText line-mask) + `[data-reveal]` children and self-no-ops under reduced motion. `M` = `{ ease: "lux", dur, durSlow, stagger, dist, ... }`.
- Produces: nothing new exported; same `KidsHero` export, now animated.

- [ ] **Step 1: Add the motion imports + `registerGsap()` call** at the top of `components/kids/KidsHero.tsx` (after the existing imports):

```tsx
import { registerGsap, gsap, ScrollTrigger, useGSAP, heroReveal, M } from "@/lib/motion";

registerGsap();
```

- [ ] **Step 2: Add motion hooks to the rocket column markup.** Give the rocket `<Image>` `className` a `data-rocket` attribute and the exhaust div a `data-exhaust` attribute, and add two sparse decorative stars inside the rocket column wrapper (before `.kids-halo`):

```tsx
        {/* RIGHT — rocket */}
        <div className="relative flex items-center justify-center max-[899px]:order-last">
          <span data-star className="kids-star left-[12%] top-[18%]" aria-hidden />
          <span data-star className="kids-star right-[16%] top-[34%]" aria-hidden />
          <div className="kids-halo" aria-hidden />
          <div data-exhaust className="kids-exhaust" aria-hidden />
          <Image
            data-rocket
            src="/rocket_kid.png"
            alt="Bridgeway rocket ascending — the kids English course as a launch into orbit"
            width={520}
            height={640}
            priority
            className="kids-rocket relative z-[1] h-auto w-[clamp(220px,34vw,460px)]"
          />
        </div>
```

Add the star recipe to the `<style>` block (after `.kids-exhaust`):

```css
        .kids-star {
          position: absolute;
          width: 3px; height: 3px;
          border-radius: 50%;
          background: #cdd8ff;
          box-shadow: 0 0 6px 1px rgba(160,178,255,0.8);
          z-index: 0;
          pointer-events: none;
        }
```

- [ ] **Step 3: Add the `useGSAP` block** inside the component, before the `return`:

```tsx
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      // Entrance: line-mask headline + [data-reveal] stagger. Self-no-ops under
      // reduced motion (content rests visible).
      heroReveal(root);

      // Continuous/scroll motion only when motion is welcome.
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rocket = root.querySelector<HTMLElement>("[data-rocket]");
        const exhaust = root.querySelector<HTMLElement>("[data-exhaust]");
        const stars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-star]"));

        if (rocket) {
          // slow float + barely-there sway (one idea: gentle ascent loop)
          gsap.to(rocket, {
            y: -12,
            rotation: 1.5,
            duration: 3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
          // scrub parallax: drifts up/out on scroll
          gsap.to(rocket, {
            yPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (exhaust) {
          gsap.to(exhaust, {
            autoAlpha: 0.55,
            scaleY: 1.12,
            duration: 1.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            transformOrigin: "50% 0%",
          });
        }

        stars.forEach((star, i) => {
          gsap.to(star, {
            autoAlpha: 0.25,
            duration: 1.6 + i * 0.7,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: i * 0.5,
          });
        });
      });

      return () => mm.revert();
    },
    { scope },
  );
```

- [ ] **Step 4: Typecheck.**

Run: `npx tsc --noEmit`
Expected: exits 0. (Watch for unused-import errors — every one of `gsap`, `ScrollTrigger`, `useGSAP`, `heroReveal`, `M`, `registerGsap` should be referenced. `ScrollTrigger` is used implicitly via `scrollTrigger:` config; if TS flags it unused, drop it from the import — `registerGsap` already registers the plugin. `M` is used by `heroReveal` internally; if unused here, drop it from the import.)

- [ ] **Step 5: Build.**

Run: `npm run build`
Expected: build succeeds, `/kids` listed, no errors.

- [ ] **Step 6: Real-browser motion check.**

Run: `npm run dev`, open http://localhost:3000/kids.
Expected:
- On load, the headline reveals line-by-line (mask), and eyebrow/subhead/chips/CTAs/support stagger in beneath it; nothing stays hidden.
- Rocket floats slowly up/down with a faint sway; exhaust glow pulses softly; the two stars twinkle on offset loops.
- Scrolling the page drifts the rocket up/out (scrub).
- Toggle OS "reduce motion" and reload: content appears immediately with no float/parallax/shimmer/twinkle; layout identical at rest.
- No console errors; motion feels smooth (no visible jank).

- [ ] **Step 7: Commit.**

```bash
git add components/kids/KidsHero.tsx
git commit -m "feat(kids): hero motion — heroReveal entrance, rocket float + parallax, exhaust shimmer, star twinkle

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

---

## Self-Review

**1. Spec coverage:**
- Files (`app/kids/page.tsx`, `components/kids/KidsHero.tsx`) → Task 1. ✓
- Two-column layout, mobile stack, rocket-below → Task 1 (grid + `max-[899px]:order-last`). ✓
- Exact copy (eyebrow/headline/subhead/chips/CTAs/support/caption) → Task 1. ✓
- Two-tone headline as `<h1 data-h1>` with "worth trusting" royal blue → Task 1. ✓
- Spec chip-row + accessible caption (`aria-expanded`, real text, hover + tap) → Task 1. ✓
- Rocket via `next/image` + `priority` + alt + clamp sizing → Task 1. ✓
- Glow halo + exhaust beam → Task 1 (CSS), animated in Task 2. ✓
- `heroReveal` SplitText entrance + `[data-reveal]` stagger → Task 2. ✓
- Rocket float (~6s yoyo / ±12px / sine + ±1.5° sway) + ScrollTrigger parallax → Task 2. (Note: implemented as a 3s half-cycle yoyo = ~6s round trip, matching the spec's "~6s yoyo".) ✓
- Exhaust shimmer (~1.2s yoyo, opacity+scale) → Task 2. ✓
- Sparse decorative star twinkles (not a second full field) → Task 2. ✓
- `gsap.matchMedia()` gating + reduced-motion drop → Task 2. ✓
- Reused conventions (HeroDark, PageRail, Button, lib/motion, .hero-badge recipe, global Lenis/ButtonHoverInit) → both tasks. ✓
- No new deps/colors/fonts; transforms + autoAlpha only → Global Constraints + both tasks. ✓

**2. Placeholder scan:** No TBD/TODO; all code blocks complete; commands exact. ✓

**3. Type consistency:** `scope` ref shared across both tasks; `capOpen`/`setCapOpen` consistent; `data-rocket`/`data-exhaust`/`data-star`/`data-reveal`/`data-h1` hooks introduced in markup match the queries in the `useGSAP` block; import names match `lib/motion.ts` exports. ✓
