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
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

let registered = false;

/** Register every plugin once, and define the signature "lux" ease. */
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

  // Signature reveal curve — a calm, weighted ease-out with a long tail.
  // Confident settle, no overshoot. Used for headline + hero reveals.
  CustomEase.create("lux", "0.16, 1, 0.3, 1");

  registered = true;
}

/**
 * `?nofx` in the URL → skip entrance animations, render the final visible state.
 * Useful for clean static screenshots (and for verifying layout without waiting
 * on a timeline). The interactive glow/starfield still run.
 */
export function prefersStatic() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("nofx");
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

  // Static mode → no entrance at all; content stays in its visible resting state.
  if (prefersStatic()) {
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

/**
 * Scroll-reveal for content sections. Returns a ref to attach to the section
 * root; on enter, [data-reveal] children fade + rise (staggered). Content is
 * visible by default — reveals only hide just-in-time, and reduced-motion or a
 * missing GSAP shows everything immediately. One ScrollTrigger per section.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const items = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-reveal]"),
      );
      if (!items.length) return;

      // ?nofx → render the final visible state, no entrance (matches heroReveal).
      if (prefersStatic()) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(items, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return ref;
}

export { gsap, ScrollTrigger, SplitText, CustomEase, useGSAP };
