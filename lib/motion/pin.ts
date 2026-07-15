"use client";

import gsap from "gsap";
import { M } from "./constants";

export type PinnedTimelineOpts = {
  trigger: HTMLElement;
  start?: string;
  /** Pins must state their scroll distance explicitly (e.g. "+=1600"). */
  end: string | (() => string);
  scrub?: number | boolean;
  anticipatePin?: number;
  /**
   * Extra ScrollTrigger config (e.g. `onUpdate`, `snap`, `onLeave`,
   * `onEnterBack`, `onRefresh`), merged in AFTER the fixed options above —
   * those stay owned by this primitive and can't be overridden here.
   */
  vars?: Omit<
    ScrollTrigger.Vars,
    "trigger" | "pin" | "start" | "end" | "scrub" | "anticipatePin" | "invalidateOnRefresh"
  >;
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
  vars,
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
      ...vars,
    },
  });
  build(tl);
  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}
