"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/motion";

/**
 * Smooth scrolling via Lenis, driven from GSAP's single ticker so ScrollTrigger
 * stays in perfect sync (no competing rAF loops = no jank). Disabled under
 * prefers-reduced-motion. Ported from the wiam setup.
 */
export default function SmoothScroll() {
  useEffect(() => {
    registerGsap();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // NOTE: no ScrollTrigger.scrollerProxy here. Lenis scrolls natively, so the
    // official integration is just the update hook + ticker above. Registering a
    // proxy for documentElement after page sections mount splices the viewport
    // scroll funcs those triggers hold out of GSAP's scroller registry, so every
    // ScrollTrigger.refresh() (resize, accordion re-measure) zeroes the window
    // scroll during pinned measurement and never restores it.

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
