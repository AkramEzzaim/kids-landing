"use client";

import { useId, type RefObject } from "react";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   FAQ "The Index" — shared register primitives.
   No glow anywhere: depth = hairlines, hard edge-lines, grain.
   ============================================================ */

export const HAIRLINE = "rgba(140,156,220,0.20)";
export const INK_300 = "#AAB2E0";

/** Mono/tabular label register — numbering, counts, matrix values. */
export const MONO =
  "font-mono text-[12px] font-medium uppercase tracking-[0.14em] tabular-nums";

/** 6% film grain overlay — engineered texture. Parent must be positioned. */
export function FqGrain({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] ${className}`}
    >
      <filter id={id}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="2"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

/** Cursor parallax — [data-drift] children ease toward the pointer, ≤ maxPx. */
export function useCursorDrift(
  scope: RefObject<HTMLElement | null>,
  selector = "[data-drift]",
  maxPx = 14,
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)",
        () => {
          const els = gsap.utils.toArray<HTMLElement>(selector, scope.current!);
          if (!els.length) return;
          const setters = els.map((el) => ({
            x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" }),
            y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" }),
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
