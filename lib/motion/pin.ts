"use client";

import gsap from "gsap";
import { M } from "./constants";

export type PinnedTimelineOpts = {
  trigger: HTMLElement;
  start?: string;
  /** Pins must state their scroll distance explicitly (e.g. "+=1600"). */
  end: string;
  scrub?: number;
  anticipatePin?: number;
  build: (tl: gsap.core.Timeline) => void;
};

/**
 * Pinned scrubbed timeline. Call inside a desktop motion branch; returns a
 * cleanup. Sections using this MUST leave their content readable without it
 * (content visible by default) or provide a `static` branch that does.
 */
export function pinnedTimeline({
  trigger,
  start = "top top",
  end,
  scrub = M.scrub,
  anticipatePin = 1,
  build,
}: PinnedTimelineOpts) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger,
      start,
      end,
      pin: true,
      scrub,
      anticipatePin,
      invalidateOnRefresh: true,
    },
  });
  build(tl);
  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
