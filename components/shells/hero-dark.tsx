"use client";

import { useRef } from "react";
import { Starfield, type Pointer } from "@/components/decor/starfield";
import { SiteHeader } from "@/components/layout/site-header";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/**
 * Dark starfield hero base — the world all three hero variants live in.
 * Owns: navy gradient bg, canvas starfield, a cursor-following glow (smooth
 * the safe-reveal flag (adds `.gsap-ready` so children only hide once GSAP is
 * confirmed running — content is visible by default otherwise).
 *
 * Children receive nothing; they just render their composition and tag
 * elements with [data-reveal] / [data-h1] for their own entrance timelines.
 */
export function HeroDark({
  id,
  minHeight = 760,
  header = true,
  bottomRounded = false,
  fullViewport = false,
  className = "",
  starDensity = 1,
  children,
}: {
  id?: string;
  minHeight?: number;
  header?: boolean;
  /** Round all section corners (clips the starfield/glow with overflow:hidden). */
  bottomRounded?: boolean;
  /** Lock hero to a fixed viewport height with top-aligned content. */
  fullViewport?: boolean;
  className?: string;
  starDensity?: number;
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0, nx: 0, ny: 0 });

  useGSAP(
    () => {
      const el = root.current!;

      // center the glow initially
      const rect = el.getBoundingClientRect();
      gsap.set(glowRef.current, { x: rect.width / 2, y: rect.height * 0.32 });

      // smooth cursor-follow for the glow (quickTo reuses one tween → cheap)
      const xTo = gsap.quickTo(glowRef.current, "x", {
        duration: 0.7,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(glowRef.current, "y", {
        duration: 0.7,
        ease: "power3.out",
      });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        xTo(x);
        yTo(y);
        // normalized -1..1 for the starfield parallax
        pointer.current = {
          x,
          y,
          nx: (x / r.width) * 2 - 1,
          ny: (y / r.height) * 2 - 1,
        };
      };
      el.addEventListener("pointermove", onMove);

      // gentle intro: glow fades up
      gsap.from(glowRef.current, {
        autoAlpha: 0,
        scale: 0.85,
        duration: 1.6,
        ease: "power2.out",
      });

      return () => el.removeEventListener("pointermove", onMove);
    },
    { scope: root },
  );

  return (
    <div
      id={id}
      ref={root}
      className={[
        "hero-dark flex flex-col",
        fullViewport && "min-h-[110vh] h-[110vh]",
        bottomRounded && "hero-dark--rounded-bottom",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        // Non-fullViewport heroes: at least a full viewport tall (house rule),
        // but never shorter than their content floor. 100svh avoids mobile
        // URL-bar height jumps. fullViewport heroes own their height via class.
        minHeight: fullViewport ? undefined : `max(${minHeight}px, 100svh)`,
      }}
    >
      <Starfield pointer={pointer} density={starDensity} />
      <div ref={glowRef} className="hero-glow" />
      {header && <div className="relative z-50 shrink-0"><SiteHeader /></div>}
      <div
        className={
          fullViewport
            ? "relative z-[2] flex flex-1 flex-col justify-start"
            : // Non-fullViewport heroes are now ≥100svh; center content vertically
              // in the remaining space so it doesn't hug the top with a gap below.
              "relative z-[2] flex flex-1 flex-col justify-center"
        }
      >
        {children}
      </div>
    </div>
  );
}
