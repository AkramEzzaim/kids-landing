"use client";

import { useRef } from "react";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   BridgeLine — a thin accent-blue SVG segment that DRAWS itself
   (stroke-dashoffset) as its section scrolls past. Each section owns one
   segment; together they read as one continuous "bridge" threading the page.
   Shape vocabulary ties the drawing to the content:
     arc       — hero swoosh (start of the bridge)
     climb     — a route that rises then plateaus ("the right level")
     span      — the suspension span (the peak / "the system")
     waveform  — a 5-beat pulse ("5 classes a week")
     land      — a descending line that anchors the final CTA

   Color inverts per background (navy sections vs light). Decorative +
   aria-hidden, so it never affects reveal-safety or readability.
   ============================================================ */

type Shape = "arc" | "climb" | "span" | "waveform" | "land";

const PATHS: Record<Shape, string> = {
  // viewBox 0 0 1200 120
  arc: "M 0 96 Q 600 8 1200 72",
  climb: "M 0 104 C 320 104 360 40 640 40 L 1200 40",
  span: "M 0 60 L 240 60 L 360 20 L 600 86 L 840 20 L 960 60 L 1200 60",
  waveform: "M 0 60 L 120 60 L 180 18 L 240 102 L 360 60 L 420 18 L 480 102 L 600 60 L 660 18 L 720 102 L 840 60 L 900 18 L 960 102 L 1080 60 L 1200 60",
  land: "M 0 30 Q 600 30 1200 104",
};

export function BridgeLine({
  shape = "arc",
  /** Stroke color logic: `dark` section → light-blue line; `light` → royal. */
  on = "light",
  className = "",
}: {
  shape?: Shape;
  on?: "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const stroke = on === "dark" ? "#7da0ff" : "#2563eb";

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const path = root.querySelector<SVGPathElement>(".bridge-path");
      if (!path) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        const tween = gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
            end: "bottom 55%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(path, { clearProps: "strokeDasharray,strokeDashoffset" });
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={`pointer-events-none ${className}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full overflow-visible"
      >
        <path
          className="bridge-path"
          d={PATHS[shape]}
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
