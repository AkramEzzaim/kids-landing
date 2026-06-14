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

/** A glowing milestone/anchor node: outer ring + core, both true circles. */
function Node({
  cx,
  cy,
  uid,
  color,
  r = 5,
}: {
  cx: number;
  cy: number;
  uid: string;
  color: string;
  r?: number;
}) {
  return (
    <g className="bl-node" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
      <circle cx={cx} cy={cy} r={r} fill={color} filter={`url(#${uid}-o-glow)`} />
    </g>
  );
}

/** Geometry registry — filled in Tasks 3 & 4. */
function shapeArt(shape: Shape, uid: string, on: On): ShapeArt {
  const p = palette(on);
  const cab = `url(#${uid}-cab)`;
  const cabSoft = `url(#${uid}-cab-soft)`;
  const halo = `url(#${uid}-halo)`;
  const glow = `url(#${uid}-glow)`;
  const ties = `url(#${uid}-ties)`;

  switch (shape) {
    // ---- ARC: brand arc → suspension bridge -------------------------------
    case "arc":
      return {
        connector: (
          <>
            <ellipse cx="600" cy="70" rx="560" ry="60" fill={halo} />
            {/* deck + ties (revealed by morph/draw) */}
            <g className="bl-struct" opacity="0">
              <rect x="120" y="74" width="960" height="3" fill={ties} />
              <line x1="120" y1="76" x2="1080" y2="76" stroke={p.cabB} strokeWidth="2" opacity="0.5" />
            </g>
            {/* morph: #...-arc -> #...-deck (comparable 4-point cubics) */}
            <path
              id={`${uid}-arc`}
              className="bl-draw bl-arc"
              d="M40 92 C320 36 880 36 1160 78"
              fill="none"
              stroke={cab}
              strokeWidth="3.2"
              strokeLinecap="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
            <path
              id={`${uid}-deck`}
              className="bl-deck"
              d="M40 78 C320 78 880 78 1160 78"
              fill="none"
              stroke="none"
            />
          </>
        ),
        overlay: (
          <g className="bl-struct-o" opacity="0">
            {/* tower verticals (variable width) + caps as true circles */}
            <line x1="240" y1="36" x2="240" y2="100" stroke={palette(on).cabA} strokeWidth="4" strokeLinecap="round" />
            <line x1="960" y1="36" x2="960" y2="100" stroke={palette(on).cabA} strokeWidth="4" strokeLinecap="round" />
            <Node cx={240} cy={36} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={960} cy={36} uid={uid} color={palette(on).glow} r={3.5} />
          </g>
        ),
        anim: {
          draw: [`#${uid}-arc`],
          morph: [`#${uid}-arc`, `#${uid}-deck`],
          nodes: [".bl-node"],
        },
      };

    // ---- CLIMB: level path, climb → plateau -------------------------------
    case "climb":
      return {
        connector: (
          <>
            <ellipse cx="860" cy="44" rx="380" ry="40" fill={halo} />
            {/* echo offset ~4px below primary for depth — intentional */}
            <path
              d="M0 108 C300 108 340 52 620 52 L1200 52"
              fill="none"
              stroke={cabSoft}
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.5"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="bl-draw bl-climb"
              d="M0 104 C300 104 340 44 620 44 L1200 44"
              fill="none"
              stroke={cab}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
          </>
        ),
        overlay: (
          <>
            <Node cx={300} cy={92} uid={uid} color={palette(on).glow} r={4} />
            <Node cx={620} cy={44} uid={uid} color={palette(on).glow} r={4.5} />
            <Node cx={1080} cy={44} uid={uid} color={palette(on).glow} r={4} />
          </>
        ),
        anim: { draw: [".bl-climb"], nodes: [".bl-node"] },
      };

    // ---- SPAN: suspension span + traveler ---------------------------------
    case "span":
      return {
        connector: (
          <>
            <ellipse cx="600" cy="60" rx="600" ry="56" fill={halo} />
            <rect x="120" y="58" width="960" height="3" fill={ties} />
            {/* secondary cable: anchors offset from primary (220/980 vs 240/960) for a depth illusion — intentional, not a copy of the primary */}
            <path
              d="M0 60 L220 60 L360 22 L600 84 L840 22 L980 60 L1200 60"
              fill="none"
              stroke={cabSoft}
              strokeWidth="6"
              opacity="0.45"
              vectorEffect="non-scaling-stroke"
            />
            {/* primary cable */}
            <path
              className="bl-draw bl-span"
              d="M0 60 L240 60 L360 20 L600 86 L840 20 L960 60 L1200 60"
              fill="none"
              stroke={cab}
              strokeWidth="3.4"
              strokeLinejoin="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
            {/* clean motion route (un-styled-for-motion, invisible) */}
            <path
              id={`${uid}-route`}
              d="M0 60 L240 60 L360 20 L600 86 L840 20 L960 60 L1200 60"
              fill="none"
              stroke="none"
            />
          </>
        ),
        overlay: (
          // Rests at the route's final point (1200,60) so the static state reads
          // as "crossing complete". MotionPath overrides this during scrub.
          <g
            className="bl-traveler"
            transform="translate(1200 60)"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <circle cx="0" cy="0" r="9" fill={palette(on).glow} opacity="0.25" filter={`url(#${uid}-o-glow)`} />
            <circle cx="0" cy="0" r="4.5" fill={palette(on).cabA} />
          </g>
        ),
        anim: {
          draw: [".bl-span"],
          route: { path: `#${uid}-route`, traveler: ".bl-traveler" },
        },
      };

    // ---- WAVEFORM: calm 5-beat pulse --------------------------------------
    case "waveform":
      return {
        connector: (
          <>
            <ellipse cx="600" cy="60" rx="600" ry="48" fill={halo} />
            {/* ticked baseline (variable weight, not a hairline) */}
            <line x1="0" y1="60" x2="1200" y2="60" stroke={p.cabB} strokeWidth="1.4" strokeDasharray="2 10" opacity="0.5" />
            {/* faint echo wave */}
            <path
              className="bl-wave-echo"
              d="M0 60 L120 60 L180 22 L240 98 L360 60 L420 22 L480 98 L600 60 L660 22 L720 98 L840 60 L900 22 L960 98 L1080 60 L1200 60"
              fill="none"
              stroke={cabSoft}
              strokeWidth="5"
              opacity="0.4"
              vectorEffect="non-scaling-stroke"
            />
            {/* VISIBLE primary = the ACTIVE wave (resting state = finished wave).
                Same 15-point structure as the flat source so morph is clean. */}
            <path
              id={`${uid}-wave`}
              className="bl-wave"
              d="M0 60 L120 60 L180 18 L240 102 L360 60 L420 18 L480 102 L600 60 L660 18 L720 102 L840 60 L900 18 L960 102 L1080 60 L1200 60"
              fill="none"
              stroke={cab}
              strokeWidth="3.2"
              strokeLinejoin="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
          </>
        ),
        overlay: (
          <>
            <Node cx={180} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={420} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={660} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={900} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
            <Node cx={1140} cy={18} uid={uid} color={palette(on).glow} r={3.5} />
          </>
        ),
        anim: {
          // Morph the visible wave from flat → active on scrub; rest stays active.
          morphFromFlat: {
            el: `#${uid}-wave`,
            flatD:
              "M0 60 L120 60 L180 60 L240 60 L360 60 L420 60 L480 60 L600 60 L660 60 L720 60 L840 60 L900 60 L960 60 L1080 60 L1200 60",
          },
          nodes: [".bl-node"],
        },
      };

    // ---- LAND: descent into anchor ----------------------------------------
    case "land":
      return {
        connector: (
          <>
            <ellipse cx="1080" cy="92" rx="260" ry="48" fill={halo} />
            {/* dashed guy-line accent (depth) */}
            <path
              className="bl-draw bl-land-guy"
              d="M40 24 Q620 24 1120 96"
              fill="none"
              stroke={cabSoft}
              strokeWidth="2"
              strokeDasharray="3 8"
              opacity="0.6"
              vectorEffect="non-scaling-stroke"
            />
            {/* ties fading out as the deck ends */}
            <rect x="40" y="22" width="560" height="3" fill={ties} opacity="0.5" />
            {/* primary descent — variable weight via two stacked strokes */}
            <path
              className="bl-draw bl-land"
              d="M40 28 Q620 28 1120 96"
              fill="none"
              stroke={cab}
              strokeWidth="3.4"
              strokeLinecap="round"
              filter={glow}
              vectorEffect="non-scaling-stroke"
            />
          </>
        ),
        overlay: (
          <g>
            <circle cx="1120" cy="96" r="14" fill="none" stroke={palette(on).glow} strokeWidth="1.5" opacity="0.4" />
            <Node cx={1120} cy={96} uid={uid} color={palette(on).glow} r={5} />
          </g>
        ),
        anim: { draw: [".bl-land-guy", ".bl-land"], nodes: [".bl-node"] },
      };

    default:
      return { connector: null, anim: {} };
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
