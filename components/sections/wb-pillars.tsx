"use client";

import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";

type Pillar = {
  label: string;
  /** Human-readable; becomes the image alt at asset drop-in. Slot-ID mapping
      lives in docs/asset-handoffs/why-bridgeway-higgsfield.md. */
  slotLabel: string;
  /** Literal Tailwind classes; cell owns the aspect ratio. */
  cellClass: string;
};

const PILLARS: Pillar[] = [
  {
    label: "Right fit",
    slotLabel: "Pillar: a learner stepping onto the correct track",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
  },
  {
    label: "One system",
    slotLabel: "Pillar: separate elements locking into one mechanism",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
  },
  {
    label: "Between lessons",
    slotLabel: "Pillar: a continuous thread connecting two points",
    cellClass: "aspect-[16/10] min-[900px]:col-span-2 min-[900px]:aspect-auto min-[900px]:h-full",
  },
  {
    label: "Clear progress",
    slotLabel: "Pillar: ascending waypoints lighting in sequence",
    cellClass: "aspect-[16/10] min-[900px]:col-span-1 min-[900px]:aspect-[4/5]",
  },
];

export function WbPillars() {
  const ref = useScrollReveal<HTMLElement>();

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
              className={`relative overflow-hidden rounded-[22px] ${p.cellClass}`}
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
