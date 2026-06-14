"use client";

import { useId, useRef } from "react";
import type { ReactNode } from "react";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   BridgeLine — advanced, layered SVG artwork that threads the
   Intensive-Adults page as one continuous "bridge". Each section
   owns one shape; together they read as arc → climb → span →
   waveform → land. NOT a single stroke: every shape combines
   layered <g> depth groups, gradients, a glow filter, masks, and
   repeated texture (ties / nodes), then animates on scroll with
   DrawSVG / MorphSVG / MotionPath.

   Render model: a STRETCHED connector SVG (preserveAspectRatio
   "none", carries cables/deck/ties full-bleed) + a NON-STRETCHED
   overlay SVG (xMidYMid, carries round detail — nodes, tower caps,
   traveler dot — so circles never smear). Color inverts per
   background (on="dark" → light-blue, on="light" → royal). Whole
   thing is decorative + aria-hidden; resting state = final state.
   ============================================================ */

type Shape = "arc" | "climb" | "span" | "waveform" | "land";
type On = "light" | "dark";

/** What a shape contributes + how to animate it. */
type ShapeArt = {
  /** Stretched layer (preserveAspectRatio="none"). */
  connector: ReactNode;
  /** Non-stretched overlay (round detail). Optional. */
  overlay?: ReactNode;
  anim: {
    /** Selectors DrawSVG-drawn in order (each gets a timeline segment). */
    draw?: string[];
    /** [fromSelector, toSelector] for a MorphSVG morph (visible el → hidden target). */
    morph?: [string, string];
    /**
     * Morph the VISIBLE path from a flat `d` to its own (active) `d` on scrub,
     * while its resting `d` stays active. `{ el, flatD }`: el = visible path
     * selector, flatD = the flat morph-source path `d`. Used by waveform so the
     * static resting state is the finished wave, not a flat line.
     */
    morphFromFlat?: { el: string; flatD: string };
    /** Path id for a MotionPath traveler + the traveler selector. */
    route?: { path: string; traveler: string };
    /** Node selectors that pulse (scale + glow) on reveal. */
    nodes?: string[];
  };
};

/** Palette per background. */
function palette(on: On) {
  return on === "dark"
    ? { cabA: "#7da0ff", cabB: "#2d5bff", ink: "#0a0f4c", glow: "#4d7cff", soft: "#3a5bd0" }
    : { cabA: "#2563eb", cabB: "#1d3fd6", ink: "#0a0f4c", glow: "#2d5bff", soft: "#7da0ff" };
}

/** Shared <defs>. `uid` namespaces ids so multiple instances never collide. */
function Defs({ uid, on }: { uid: string; on: On }) {
  const p = palette(on);
  return (
    <defs>
      <linearGradient id={`${uid}-cab`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={p.cabA} />
        <stop offset="1" stopColor={p.cabB} />
      </linearGradient>
      <linearGradient id={`${uid}-cab-soft`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={p.soft} stopOpacity="0.55" />
        <stop offset="1" stopColor={p.cabB} stopOpacity="0.2" />
      </linearGradient>
      <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor={p.glow} stopOpacity="0.35" />
        <stop offset="1" stopColor={p.glow} stopOpacity="0" />
      </radialGradient>
      <filter id={`${uid}-glow`} x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation="3.2" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <pattern
        id={`${uid}-ties`}
        width="34"
        height="120"
        patternUnits="userSpaceOnUse"
      >
        <line x1="17" y1="0" x2="17" y2="120" stroke={p.cabB} strokeWidth="1.2" opacity="0.4" />
      </pattern>
    </defs>
  );
}

/** Geometry registry — filled in Tasks 3 & 4. */
function shapeArt(shape: Shape, uid: string, on: On): ShapeArt {
  const p = palette(on);
  void p; // used by entries added in T3/T4
  switch (shape) {
    default:
      // Placeholder until T3/T4 — a visible cable so the component never blanks.
      return {
        connector: (
          <path
            className="bl-draw"
            d="M0 96 Q600 8 1200 72"
            fill="none"
            stroke={`url(#${uid}-cab)`}
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ),
        anim: { draw: [".bl-draw"] },
      };
  }
}

export function BridgeLine({
  shape = "arc",
  on = "light",
  className = "",
}: {
  shape?: Shape;
  on?: On;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Stable per-instance id namespace. useId() is SSR-safe and unique per
  // instance, so the same shape+on rendering twice (climb appears twice) never
  // collides on gradient/filter/path ids. Sanitize the ":" React puts in ids
  // since they'd break url(#...) references.
  const rawId = useId();
  const uid = `bl-${rawId.replace(/:/g, "")}`;
  const art = shapeArt(shape, uid, on);

  useGSAP(() => {
    // Timeline wired in Task 6.
  }, { scope: ref });

  return (
    <div ref={ref} className={`pointer-events-none relative ${className}`} aria-hidden>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full overflow-visible"
      >
        <Defs uid={uid} on={on} />
        {art.connector}
      </svg>
      {art.overlay ? (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          className="pointer-events-none absolute inset-0 block h-full w-full overflow-visible"
        >
          <Defs uid={`${uid}-o`} on={on} />
          {art.overlay}
        </svg>
      ) : null}
    </div>
  );
}
