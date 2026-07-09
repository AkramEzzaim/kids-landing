"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import { useRef } from "react";

registerGsap();

/* One continuous path through the 5 waypoints; control points are collinear
   across joins so the curve is smooth (C1) at every node. */
const PATH_D =
  "M 60 270 C 150 265 240 235 330 210 C 420 185 510 200 600 190 C 690 180 780 170 870 140 C 960 110 1050 95 1140 70";

type Waypoint = {
  label: string;
  cx: number;
  cy: number;
  /** Desktop anchor: literal Tailwind classes, left = cx/1200, top = (cy+28)/340. */
  chipClass: string;
};

const WAYPOINTS: Waypoint[] = [
  { label: "Entry", cx: 60, cy: 270, chipClass: "min-[900px]:left-[5%] min-[900px]:top-[87%]" },
  { label: "Placement", cx: 330, cy: 210, chipClass: "min-[900px]:left-[27.5%] min-[900px]:top-[70%]" },
  { label: "Delivery", cx: 600, cy: 190, chipClass: "min-[900px]:left-[50%] min-[900px]:top-[64%]" },
  { label: "Continuity", cx: 870, cy: 140, chipClass: "min-[900px]:left-[72.5%] min-[900px]:top-[49%]" },
  { label: "Progression", cx: 1140, cy: 70, chipClass: "min-[900px]:left-[95%] min-[900px]:top-[29%]" },
];

/* Timeline positions per waypoint: fraction of the path draw at which the
   node sits (nodes are evenly spaced along x, so even fractions read true). */
const NODE_AT = [0.02, 0.24, 0.47, 0.7, 0.9];

export function WbPath() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      /* Motion only on desktop without reduced motion. Everything is visible
         by default; the from() tweens below hide-then-reveal ONLY inside this
         branch, and mm.revert() restores visibility if the branch exits. */
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const nodes = gsap.utils.toArray<SVGGElement>(".wbp-node", root);
        const chips = gsap.utils.toArray<HTMLElement>(".wbp-chip", root);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            end: "center 50%",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          [".wbp-line-soft", ".wbp-line"],
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 1, ease: "none" },
          0,
        );

        /* Depth: the soft underlay drifts slightly against the crisp line.
           Nodes/chips stay anchored; only the shadow layer moves. */
        tl.fromTo(".wbp-line-soft", { y: 6 }, { y: -6, ease: "none", duration: 1 }, 0);

        nodes.forEach((node, i) => {
          tl.from(node, { scale: 0, transformOrigin: "50% 50%", autoAlpha: 0, duration: 0.06 }, NODE_AT[i]);
        });
        chips.forEach((chip, i) => {
          tl.from(chip, { autoAlpha: 0, y: 10, duration: 0.08 }, NODE_AT[i]);
        });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[var(--color-bg)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail>
        <div className="flex justify-center">
          <Eyebrow>The connected path</Eyebrow>
        </div>

        <div className="relative mt-[clamp(40px,6vw,64px)]">
          <svg
            viewBox="0 0 1200 340"
            fill="none"
            aria-hidden
            className="block h-auto w-full overflow-visible"
          >
            <path
              className="wbp-line-soft"
              d={PATH_D}
              stroke="#2563EB"
              strokeOpacity="0.16"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              className="wbp-line"
              d={PATH_D}
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {WAYPOINTS.map((w) => (
              <g key={w.label} className="wbp-node">
                <circle cx={w.cx} cy={w.cy} r="10" fill="#ffffff" stroke="#2563EB" strokeWidth="1.5" />
                <circle cx={w.cx} cy={w.cy} r="4" fill="#2563EB" />
              </g>
            ))}
          </svg>

          {/* Same chips serve both layouts: static wrapped row on mobile,
              absolutely anchored to the nodes on desktop. Real DOM text. */}
          <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2 p-0 min-[900px]:absolute min-[900px]:inset-0 min-[900px]:mt-0 min-[900px]:block">
            {WAYPOINTS.map((w) => (
              <li
                key={w.label}
                className={`wbp-chip inline-flex rounded-full border border-[rgba(10,15,76,0.15)] bg-white/70 px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] min-[900px]:absolute min-[900px]:-translate-x-1/2 ${w.chipClass}`}
              >
                {w.label}
              </li>
            ))}
          </ul>
        </div>
      </PageRail>
    </section>
  );
}
