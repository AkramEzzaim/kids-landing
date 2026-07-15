"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "@/components/core/button";
import { registerGsap, gsap, useGSAP, hoverTilt } from "@/lib/motion";

registerGsap();

/* ============================================================
   MagneticButton — wraps the house Button and gives it a subtle
   cursor-follow (the button drifts toward the pointer, then springs back).
   Smooth lag via gsap.quickTo, through hoverTilt's "drift" mode. Disabled on
   touch / reduced-motion, where it renders the plain Button unchanged.
   Reveal-safe by construction (it's an interaction, not an entrance —
   content is always visible).
   ============================================================ */

export function MagneticButton({
  children,
  variant = "primary",
  dark = false,
  strength = 0.4,
}: {
  children: ReactNode;
  variant?: "primary" | "ghost";
  dark?: boolean;
  /** 0..1 — how far the button drifts toward the pointer. */
  strength?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrap.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      // Only on fine pointers (mouse) with motion allowed — never on touch.
      // Capability query, not a motion/layout breakpoint (hover/pointer type
      // is independent of viewport width), so this stays a direct
      // gsap.matchMedia rather than useMotionMedia's width-gated
      // {desktop, static} pair.
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          // hoverTilt's "drift" mode reproduces the exact prior formula:
          // nx * r.width * strength * 0.5 === e.clientX - (r.left + r.width/2)
          // (distance from element center), same duration/ease.
          const cleanup = hoverTilt(el, { mode: "drift", strength, duration: 0.5 });
          return () => {
            cleanup();
            gsap.set(el, { x: 0, y: 0 });
          };
        },
      );
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className="inline-block will-change-transform">
      <Button variant={variant} dark={dark}>
        {children}
      </Button>
    </div>
  );
}
