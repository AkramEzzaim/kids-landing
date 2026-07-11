"use client";

/* ============================================================
   BRIDGEWAY MOTION SYSTEM — quiet luxury
   Shared constants + signature ease. Each variant echoes the
   constants it uses at the top of its own file so we can tune
   live; this is the canonical reference + the CustomEase home.

   Rules: transforms + autoAlpha only · one idea per section ·
   nothing bounces or spins · 60fps.
   ============================================================ */

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

let registered = false;

/** Register every plugin once, and define the signature "lux" ease. */
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(
    ScrollTrigger,
    ScrollToPlugin,
    SplitText,
    CustomEase,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    useGSAP,
  );

  // Signature reveal curve — a calm, weighted ease-out with a long tail.
  // Confident settle, no overshoot. Used for headline + hero reveals.
  CustomEase.create("lux", "0.16, 1, 0.3, 1");

  registered = true;
}

/** Tuning constants — durations 0.8–1.4s, staggers 0.06–0.12s, small distances. */
export const M = {
  // durations
  durFast: 0.6,
  dur: 1.0,
  durSlow: 1.3,
  // eases
  ease: "lux", // signature CustomEase (registered above)
  easeOut: "power3.out",
  easeExpo: "expo.out",
  easeInOut: "power2.inOut",
  // staggers
  stagger: 0.09,
  staggerTight: 0.06,
  staggerLoose: 0.12,
  // distances (px)
  dist: 28,
  distSm: 18,
  distLg: 40,
} as const;

/**
 * Standard hero entrance timeline. Reveals [data-reveal] elements (and the
 * masked [data-h1] lines) in order. Content is visible by default; the scope's
 * `.gsap-ready` class (added by HeroDark) is what hides them just-in-time, so a
 * failed/absent timeline never leaves the hero blank.
 */
export function heroReveal(
  scope: HTMLElement,
  opts: { h1?: boolean; extra?: (tl: gsap.core.Timeline) => void } = {},
) {
  const h1 = opts.h1 === false ? null : scope.querySelector<HTMLElement>("[data-h1]");
  const items = gsap.utils.toArray<HTMLElement>(
    scope.querySelectorAll("[data-reveal]"),
  );

  // Reduced motion → no entrance; content stays in its visible resting state.
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return gsap.timeline();
  }

  // Body reveal: built immediately so it ticks right away.
  const bodyTl = gsap.timeline({ defaults: { ease: M.ease } });
  bodyTl.from(
    items,
    { autoAlpha: 0, y: M.dist, duration: M.dur, stagger: M.stagger },
    h1 ? 0.5 : 0,
  );
  opts.extra?.(bodyTl);

  // Headline: use autoSplit so SplitText re-measures + re-runs once the real
  // Gotham font loads (otherwise lines are measured against the fallback and
  // the mask clips the glyphs). The animation lives INSIDE onSplit and is
  // returned so SplitText syncs/cleans it up across re-splits. Crucially this
  // is created synchronously, so it ticks immediately and on every re-split.
  if (h1) {
    try {
      SplitText.create(h1, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.1,
            ease: M.ease,
            delay: 0.1,
          }),
      });
    } catch {
      // SplitText unavailable → reveal the H1 as one block, never leave hidden
      gsap.from(h1, { autoAlpha: 0, y: M.dist, duration: M.dur, ease: M.ease });
    }
  }

  return bodyTl;
}

export type ScrollRevealMode = "once" | "inOut";

export type ScrollRevealOptions = {
  /** `once` = fade in on first enter. `inOut` = scrub in while entering, out while leaving. */
  mode?: ScrollRevealMode;
  /** ScrollTrigger start position for `once` mode. */
  start?: string;
};

const SCROLL_IN_END = 0.38;
const SCROLL_OUT_START = 0.62;

/** Scrub-linked enter + exit for `[data-reveal]` children inside a section root. */
export function scrollRevealInOut(
  root: HTMLElement,
  items: HTMLElement[],
  opts: { scrub?: number; start?: string; end?: string } = {},
) {
  const n = items.length;
  const enterSlice = SCROLL_IN_END / Math.max(n, 1);
  const exitSlice = (1 - SCROLL_OUT_START) / Math.max(n, 1);

  gsap.set(items, { autoAlpha: 0, y: M.dist, x: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: opts.start ?? "top 88%",
      end: opts.end ?? "bottom 12%",
      scrub: opts.scrub ?? 0.65,
      invalidateOnRefresh: true,
    },
  });

  items.forEach((item, i) => {
    const exitY = i % 2 === 0 ? -M.distSm : M.distSm * 0.65;
    const exitX = i % 3 === 0 ? -M.distSm * 0.75 : i % 3 === 1 ? M.distSm * 0.75 : 0;

    tl.fromTo(
      item,
      { autoAlpha: 0, y: M.dist, x: 0 },
      { autoAlpha: 1, y: 0, x: 0, ease: "none", duration: enterSlice * 0.9 },
      i * enterSlice,
    );
    tl.to(
      item,
      { autoAlpha: 0, y: exitY, x: exitX, ease: "none", duration: exitSlice * 0.9 },
      SCROLL_OUT_START + i * exitSlice,
    );
  });

  return tl;
}

/**
 * Scroll-reveal for content sections. Returns a ref to attach to the section
 * root; on enter, [data-reveal] children fade + rise (staggered). Content is
 * visible by default — reveals only hide just-in-time, and reduced-motion or a
 * missing GSAP shows everything immediately. One ScrollTrigger per section.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {},
) {
  const ref = useRef<T>(null);
  const mode = options.mode ?? "once";
  const start = options.start ?? "top 80%";

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const items = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-reveal]"),
      );
      if (!items.length) return;

      const refresh = () => ScrollTrigger.refresh();

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (mode === "inOut") {
          const tl = scrollRevealInOut(root, items);
          refresh();
          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        }

        gsap.from(items, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: {
            trigger: root,
            start,
            once: true,
            invalidateOnRefresh: true,
          },
        });
        refresh();
      });

      const onViewportChange = () => refresh();
      window.addEventListener("orientationchange", onViewportChange);
      window.visualViewport?.addEventListener("resize", onViewportChange);

      return () => {
        window.removeEventListener("orientationchange", onViewportChange);
        window.visualViewport?.removeEventListener("resize", onViewportChange);
        mm.revert();
      };
    },
    { scope: ref, dependencies: [mode, start] },
  );

  return ref;
}

export {
  gsap,
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  CustomEase,
  DrawSVGPlugin,
  MorphSVGPlugin,
  MotionPathPlugin,
  useGSAP,
};
