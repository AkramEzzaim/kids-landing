"use client";

import gsap from "gsap";
import { M } from "./constants";

export type ScrubDriftOpts = {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  /** Defaults to the tween targets. */
  trigger?: Element | string | null;
  start?: string;
  end?: string;
  scrub?: number;
};

/**
 * Scrubbed parallax drift: one fromTo linked to a viewport-transit
 * ScrollTrigger. Call inside a motion branch; returns a cleanup.
 */
export function scrubDrift(
  targets: gsap.DOMTarget,
  {
    from,
    to,
    trigger,
    start = "top bottom",
    end = "bottom top",
    scrub = M.scrub,
  }: ScrubDriftOpts,
) {
  const tween = gsap.fromTo(targets, from, {
    ...to,
    ease: "none",
    scrollTrigger: {
      trigger: (trigger ?? undefined) as Element | string | undefined,
      start,
      end,
      scrub,
      invalidateOnRefresh: true,
    },
  });
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
