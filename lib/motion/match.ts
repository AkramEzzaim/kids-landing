"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";
import { MQ } from "./constants";

type Cleanup = void | (() => void);

export type MotionMediaBranches = {
  /** ≥900px AND motion allowed — the animated experience. */
  desktop?: () => Cleanup;
  /**
   * ≥1200px AND motion allowed — for compositions that need more room than
   * the 900px line (fanned decks, wide stages). Independent of `desktop`;
   * 900–1199px simply keeps the CSS resting layout when only `wide` is set.
   */
  wide?: () => Cleanup;
  /**
   * <1200px AND motion allowed — the counterpart of `wide` for sections whose
   * wide-stage choreography needs a different treatment on narrow viewports
   * (e.g. a fanned deck becoming a pinned pile). Independent of the others.
   */
  compact?: () => Cleanup;
  /**
   * Any viewport AND motion allowed. Prefer this when mobile should keep the
   * same pin/scrub/hover motion as desktop (Why Bridgeway, etc.).
   * When set, `static` only runs under prefers-reduced-motion.
   */
  motion?: () => Cleanup;
  /** Static / reduced-motion fallback (resting readable state). */
  static?: () => Cleanup;
};

/**
 * The one matchMedia skeleton. Wires gsap.matchMedia inside a scoped useGSAP,
 * standardizes the house queries (MQ), and reverts on unmount. Selector
 * strings used inside branches are scoped to `scope` (gsap.matchMedia
 * inherits the surrounding context's scope).
 *
 * House rule enforced by convention, checked in review: nothing may be
 * pre-hidden outside the animated branch.
 */
export function useMotionMedia(
  scope: RefObject<HTMLElement | null>,
  branches: MotionMediaBranches,
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      if (!scope.current) return;
      const mm = gsap.matchMedia();
      if (branches.motion) {
        mm.add(MQ.motionOk, () => branches.motion!());
        if (branches.static) mm.add(MQ.reduced, () => branches.static!());
      } else {
        if (branches.desktop) mm.add(MQ.desktop, () => branches.desktop!());
        if (branches.static) mm.add(MQ.staticFallback, () => branches.static!());
      }
      if (branches.wide) mm.add(MQ.wide, () => branches.wide!());
      if (branches.compact) mm.add(MQ.compact, () => branches.compact!());
      return () => mm.revert();
    },
    { scope, dependencies: deps },
  );
}
