"use client";

import { useRef } from "react";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbSectionHead, WbCtaRow, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import { useWbScrollFx, convergeReveal } from "./wb-motion";
import { useMotionMedia } from "@/lib/motion";

function PhotoCard({ label }: { label: string }) {
  return (
    <figure
      className="wb-prog-card overflow-hidden rounded-[18px] border border-white/40 bg-white/35 p-3 shadow-[0_20px_50px_-24px_rgba(10,15,76,0.4)] backdrop-blur-sm"
    >
      <MediaSlot label={label} ratio="4/5" rounded={12} />
      <figcaption className="px-2 py-3 font-[family-name:var(--font-gotham)] text-[clamp(15px,1.4vw,18px)] font-bold leading-[1.2] text-navy">
        {label}
      </figcaption>
    </figure>
  );
}

function ChipCard({ label }: { label: string }) {
  return (
    <div
      className="wb-prog-card rounded-[18px] border border-white/50 bg-white/25 px-6 py-7 shadow-[0_16px_40px_-24px_rgba(10,15,76,0.35)] backdrop-blur-md"
    >
      <p className="font-[family-name:var(--font-gotham)] text-[clamp(16px,1.5vw,20px)] font-bold leading-[1.25] text-navy">
        {label}
      </p>
    </div>
  );
}

export function WbProgress() {
  const ref = useWbScrollFx<HTMLElement>();
  const grid = useRef<HTMLDivElement>(null);

  // Outcome tiles converge in from the bottom-left / bottom-right as the scatter
  // scrolls into view. Motion-ok on any viewport. Reduced-motion: static grid.
  useMotionMedia(ref, {
    motion: () => (grid.current ? convergeReveal(grid.current, ".wb-prog-card") : undefined),
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] py-[clamp(80px,10vw,120px)] text-navy [background:linear-gradient(180deg,#ffffff_0%,#ffffff_26%,#7fa0ff_72%,#5b83ff_100%)]"
    >
      <PageRail className="flex flex-col gap-[clamp(48px,7vw,80px)]">
        <WbSectionHead
          tagline="A clearer sense of progress"
          title={
            <CaretScrub
              lead="Progress should"
              once
              accent="not feel vague"
              size="clamp(38px,6vw,72px)"
              style={{ lineHeight: 1.0 }}
            />
          }
          body={
            <CaretScrub
              as="p"
              lead="Bridgeway does not rely on inflated claims or artificial urgency. It gives learners something better: a clearer sense of where they are, how they are moving, and what the next step is."
              once
              size={WB_SUBTITLE_SIZE}
              color="var(--color-navy)"
              style={WB_SUBTITLE_STYLE}
            />
          }
          cta={<WbCtaRow secondary="test-level" />}
        />

        {/* Dashboard strip */}
        <div data-reveal data-fx="drift" data-fx-amt="5">
          <MediaSlot
            label="Progress dashboard showing level, live class, group size, and a rising score"
            ratio="21/6"
            rounded={18}
          />
        </div>

        {/* Staggered scatter of outcomes — cards converge in from the sides */}
        <div ref={grid} className="grid grid-cols-1 gap-6 min-[700px]:grid-cols-3">
          <div className="flex flex-col gap-6">
            <PhotoCard label="Clearer starting placement" />
            <PhotoCard label="Structured checkpoints by stage" />
          </div>
          <div className="flex flex-col gap-6 min-[700px]:mt-[10%]">
            <ChipCard label="Ongoing in-class observation" />
            <PhotoCard label="A clearer sense of readiness for the next level" />
          </div>
          <div className="flex flex-col gap-6 min-[700px]:mt-[20%]">
            <PhotoCard label="Level-based progression" />
            <ChipCard label="Better visibility for learners and parents" />
          </div>
        </div>
      </PageRail>
    </section>
  );
}
