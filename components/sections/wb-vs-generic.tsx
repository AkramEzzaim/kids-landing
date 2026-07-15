"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, useScrollReveal, useMotionMedia, scrubDrift } from "@/lib/motion";

registerGsap();

export function WbVsGeneric() {
  const ref = useScrollReveal<HTMLElement>();

  useMotionMedia(ref, {
    desktop: () =>
      scrubDrift(".wbv-media", {
        from: { yPercent: 5 },
        to: { yPercent: -5 },
        trigger: ref.current,
        scrub: 0.8,
      }),
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white"
    >
      <DarkBandStars />
      <PageRail className="relative z-[1]">
        <HedCursorEntry
          as="h2"
          tone="dark"
          lead="Built"
          accent="more carefully."
          size="clamp(32px, 4.5vw, 52px)"
        />
        <div data-reveal className="wbv-media mt-[clamp(32px,4vw,48px)]">
          <MediaSlot
            label="Scattered fragments assembling into one connected line"
            ratio="21/9"
          />
        </div>
      </PageRail>
    </section>
  );
}
