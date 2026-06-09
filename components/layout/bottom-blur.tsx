"use client";

import { GradualBlur } from "@/components/effects/gradual-blur";

/** Viewport-bottom edge blur — same settings as azertex-ai landing scroll shell. */
export function BottomBlur() {
  return (
    <GradualBlur
      target="page"
      position="bottom"
      height="7rem"
      strength={2}
      divCount={5}
      curve="bezier"
      exponential
      opacity={1}
      zIndex={900}
      className="motion-reduce:hidden"
    />
  );
}
