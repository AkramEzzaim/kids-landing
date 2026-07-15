"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";
import { MQ } from "./constants";

type Cleanup = void | (() => void);

export type MotionMediaBranches = {
  /** ≥900px AND motion allowed — the animated experience. */
  desktop?: () => Cleanup;
  /** <900px OR reduced motion — static work (rarely needed: resting = final). */
  static?: () => Cleanup;
};

/**
 * The one matchMedia skeleton. Wires gsap.matchMedia inside a scoped useGSAP,
 * standardizes the house queries (MQ), and reverts on unmount. Selector
 * strings used inside branches are scoped to `scope` (gsap.matchMedia
 * inherits the surrounding context's scope).
 *
 * House rule enforced by convention, checked in review: nothing may be
 * pre-hidden outside the desktop branch.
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
      if (branches.desktop) mm.add(MQ.desktop, () => branches.desktop!());
      if (branches.static) mm.add(MQ.staticFallback, () => branches.static!());
      return () => mm.revert();
    },
    { scope, dependencies: deps },
  );
}
