"use client";

import type { RefObject } from "react";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";

registerGsap();

/* ============================================================
   FAQ — shared register primitives (house language).
   ============================================================ */

/** House small-label register (footer/kids idiom): Inter, bold, uppercase, tracked. */
export const LABEL =
  "font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em]";

/** Cursor parallax — [data-drift] children ease toward the pointer, ≤ maxPx. */
export function useCursorDrift(
  scope: RefObject<HTMLElement | null>,
  selector = "[data-drift]",
  maxPx = 14,
) {
  useGSAP(
    () => {
      // Kept as a direct gsap.matchMedia (not useMotionMedia): the extra
      // `(pointer: fine)` clause deliberately excludes touch devices from the
      // cursor-follow drift — folding onto MQ.desktop (no such clause) would
      // enable it for touch-capable desktop-width devices too.
      const mm = gsap.matchMedia();
      mm.add(
        "(pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const els = gsap.utils.toArray<HTMLElement>(selector, scope.current!);
          if (!els.length) return;
          const setters = els.map((el) => ({
            x: gsap.quickTo(el, "x", { duration: M.durFast, ease: "power3" }),
            y: gsap.quickTo(el, "y", { duration: M.durFast, ease: "power3" }),
          }));
          const onMove = (event: PointerEvent) => {
            const dx = event.clientX / window.innerWidth - 0.5;
            const dy = event.clientY / window.innerHeight - 0.5;
            setters.forEach((s) => {
              s.x(dx * maxPx);
              s.y(dy * maxPx);
            });
          };
          window.addEventListener("pointermove", onMove);
          return () => {
            window.removeEventListener("pointermove", onMove);
            gsap.set(els, { x: 0, y: 0 });
          };
        },
      );
      return () => mm.revert();
    },
    { scope },
  );
}
