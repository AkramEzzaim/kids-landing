"use client";

import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";

export function WbVsGeneric() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white"
    >
      <PageRail>
        <HedCursorEntry
          as="h2"
          tone="dark"
          lead="Built"
          accent="more carefully."
          size="clamp(32px, 4.5vw, 52px)"
        />
        <div data-reveal className="mt-[clamp(32px,4vw,48px)]">
          <MediaSlot
            label="Scattered fragments assembling into one connected line"
            ratio="21/9"
          />
        </div>
      </PageRail>
    </section>
  );
}
