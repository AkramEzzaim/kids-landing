"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { PageRail } from "@/components/ui/page-rail";
import { TEENS_INTENSIVE_CTAS } from "@/components/teens/_teens-data";
import { useScrollReveal } from "@/lib/motion";

export function TieFinalCta() {
  const ref = useScrollReveal<HTMLElement>();
  const { primary, secondary } = TEENS_INTENSIVE_CTAS;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <DarkBandStars density={0.9} />
      <PageRail className="relative z-[1] flex flex-col items-center text-center">
        <HedCursorEntry
          as="h2"
          align="center"
          tone="dark"
          lead="Faster route. "
          accent="Right fit first."
          size="clamp(32px, 5vw, 56px)"
        />
        <p
          data-reveal
          className="mx-auto mt-4 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(16px,2vw,19px)] leading-[1.6] text-[#aab2e0]"
        >
          For teens ready for a stronger weekly rhythm. Faster progress from structure, not weaker promises.
        </p>
        <div
          data-reveal
          className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5"
        >
          <MagneticButton variant="primary">{primary}</MagneticButton>
          <MagneticButton variant="ghost" dark>
            {secondary}
          </MagneticButton>
        </div>
        <p
          data-reveal
          className="mt-[clamp(22px,2.6vw,30px)] text-[13.5px] tracking-[0.05em] text-[#7d85b8]"
        >
          5-week course · 5 live classes per week · groups of 5–8 · 4490 MDL
        </p>
      </PageRail>
    </section>
  );
}
