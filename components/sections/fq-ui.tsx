"use client";

import { useId } from "react";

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
