"use client";

import { useRef } from "react";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";

registerGsap();

/** Quiet step entrance — adults-style fade + rise, one idea per step. */
export function LtStepTransition({
  stepKey,
  children,
  className = "",
}: {
  stepKey: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: M.distSm },
          { autoAlpha: 1, y: 0, duration: M.dur, ease: M.ease },
        );
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [stepKey] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
