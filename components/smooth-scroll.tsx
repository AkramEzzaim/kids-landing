"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/motion";

/**
 * Smooth scrolling via Lenis, driven from GSAP's single ticker so ScrollTrigger
 * stays in perfect sync (no competing rAF loops = no jank). This is what makes
 * pinned + scrubbed sections (e.g. the diagonal step cascade) feel right.
 * Disabled under prefers-reduced-motion. Ported from the wiam processus setup.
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

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
