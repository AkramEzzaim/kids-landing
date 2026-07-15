"use client";

import { useEffect, useRef } from "react";
import { Starfield, type Pointer } from "@/components/decor/starfield";

/* ============================================================
   DarkBandStars — the hero's canvas starfield for dark content
   bands. Owns the Pointer ref and listens for pointermove on its
   PARENT element (the host <section>; this wrapper itself is
   pointer-events-none), replicating HeroDark's contract
   (hero-dark.tsx: nx/ny normalized -1..1 over the host rect) so
   stars shift opposite the cursor inside the band. Host must be
   `relative`; band content must sit above via `relative z-[1]`.
   ============================================================ */

export function DarkBandStars({
  density = 0.7,
  className = "",
}: {
  /** 1 = hero density; bands default sparser so text stays calm. */
  density?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0, nx: 0, ny: 0 });

  useEffect(() => {
    const host = wrapRef.current?.parentElement;
    if (!host) return;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      pointer.current = {
        x,
        y,
        nx: (x / r.width) * 2 - 1,
        ny: (y / r.height) * 2 - 1,
      };
    };
    host.addEventListener("pointermove", onMove);
    return () => host.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <Starfield pointer={pointer} density={density} />
    </div>
  );
}
