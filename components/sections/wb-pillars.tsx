"use client";

import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useScrollReveal, useMotionMedia, scrubDrift } from "@/lib/motion";

registerGsap();

type Pillar = {
  label: string;
  /** Human-readable; becomes the image alt at asset drop-in. Slot-ID mapping
      lives in docs/asset-handoffs/why-bridgeway-higgsfield.md. */
  slotLabel: string;
  /** Literal Tailwind classes; cell owns the aspect ratio. */
  cellClass: string;
  /** GSAP parallax hook (no styling): a = narrow 4/5 cells, b = wide cells. */
  hookClass: "wbpl-cell-a" | "wbpl-cell-b";
};

const PILLARS: Pillar[] = [
  {
    label: "Right fit",
    slotLabel: "Pillar: a learner stepping onto the correct track",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
    hookClass: "wbpl-cell-a",
  },
  {
    label: "One system",
    slotLabel: "Pillar: separate elements locking into one mechanism",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
    hookClass: "wbpl-cell-b",
  },
  {
    label: "Between lessons",
    slotLabel: "Pillar: a continuous thread connecting two points",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
    hookClass: "wbpl-cell-b",
  },
  {
    label: "Clear progress",
    slotLabel: "Pillar: ascending waypoints lighting in sequence",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
    hookClass: "wbpl-cell-a",
  },
];

export function WbPillars() {
  const ref = useScrollReveal<HTMLElement>();

  useMotionMedia(ref, {
    desktop: () => {
      const root = ref.current;
      if (!root) return;

      /* Scroll parallax: narrow cells drift more than wide cells (locked to
         the same trigger/start/end/scrub, so they stay in step). */
      const driftCleanups = [
        scrubDrift(".wbpl-cell-a", {
          from: { yPercent: 6 },
          to: { yPercent: -6 },
          trigger: root,
          scrub: 0.8,
        }),
        scrubDrift(".wbpl-cell-b", {
          from: { yPercent: 3 },
          to: { yPercent: -3 },
          trigger: root,
          scrub: 0.8,
        }),
      ];

      /* Hover lift: quiet quickTo rise + micro-scale per cell. */
      const cells = gsap.utils.toArray<HTMLElement>(".wbpl-cell-a, .wbpl-cell-b", root);
      const hoverCleanups = cells.map((cell) => {
        const yTo = gsap.quickTo(cell, "y", { duration: 0.4, ease: "lux", overwrite: "auto" });
        const sTo = gsap.quickTo(cell, "scale", { duration: 0.4, ease: "lux", overwrite: "auto" });
        const enter = () => {
          yTo(-6);
          sTo(1.015);
        };
        const leave = () => {
          yTo(0);
          sTo(1);
        };
        cell.addEventListener("pointerenter", enter);
        cell.addEventListener("pointerleave", leave);
        return () => {
          cell.removeEventListener("pointerenter", enter);
          cell.removeEventListener("pointerleave", leave);
        };
      });

      return () => {
        driftCleanups.forEach((fn) => fn());
        hoverCleanups.forEach((fn) => fn());
      };
    },
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail>
        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-3">
          {PILLARS.map((p) => (
            <div
              key={p.label}
              data-reveal
              className={`${p.hookClass} relative overflow-hidden rounded-[22px] ${p.cellClass}`}
            >
              <MediaSlot label={p.slotLabel} className="!absolute !inset-0" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] bg-[linear-gradient(180deg,transparent_0%,rgba(10,15,76,0.72)_100%)] px-5 pb-4 pt-14 font-[family-name:var(--font-gotham)] text-[clamp(18px,2vw,24px)] font-bold text-white">
                {p.label}
              </span>
            </div>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
