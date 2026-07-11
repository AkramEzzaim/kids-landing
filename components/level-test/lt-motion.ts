"use client";

import { registerGsap, gsap, ScrollTrigger, useGSAP, heroReveal, M } from "@/lib/motion";

registerGsap();

/** Refresh ScrollTrigger after level-test layout shifts (mobile chrome, step changes). */
export function refreshLtScrollTriggers() {
  if (typeof window === "undefined") return;
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/** Hero [data-reveal] entrance for level-test sections outside HeroDark. */
export function useLtHeroReveal(scopeRef: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const tl = heroReveal(scope, { h1: false });
      tl.eventCallback("onComplete", refreshLtScrollTriggers);
      refreshLtScrollTriggers();
    },
    { scope: scopeRef },
  );
}

/** Stagger reveal for quiz question blocks on each step. */
export function useLtQuestionReveal(
  scopeRef: React.RefObject<HTMLElement | null>,
  stepKey: string,
) {
  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const items = gsap.utils.toArray<HTMLElement>(
        scope.querySelectorAll("[data-lt-q-reveal]"),
      );
      if (!items.length) return;

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: M.distSm },
        {
          autoAlpha: 1,
          y: 0,
          duration: M.durFast,
          stagger: M.staggerTight,
          ease: M.ease,
        },
      );
    },
    { scope: scopeRef, dependencies: [stepKey] },
  );
}

/** Floating idle loop for mascot / badge elements — runs on mobile too. */
export function useLtFloatLoop(
  targetRef: React.RefObject<HTMLElement | null>,
  opts: { y?: number; rotate?: number; enabled?: boolean; delay?: number } = {},
) {
  const { y = -10, rotate = 3, enabled = true, delay = 1.2 } = opts;

  useGSAP(
    () => {
      const el = targetRef.current;
      if (!el || !enabled) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.to(el, {
        y,
        rotate,
        duration: 2.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay,
      });
    },
    { scope: targetRef, dependencies: [enabled, y, rotate, delay] },
  );
}
