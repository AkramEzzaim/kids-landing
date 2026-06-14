"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   MagneticButton — wraps the house Button and gives it a subtle
   cursor-follow (the button drifts toward the pointer, then springs back).
   Smooth lag via gsap.quickTo. Disabled on touch / reduced-motion, where it
   renders the plain Button unchanged. Reveal-safe by construction (it's an
   interaction, not an entrance — content is always visible).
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
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            xTo(dx * strength);
            yTo(dy * strength);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          return () => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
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
