"use client";

import { DarkBandStars } from "@/components/decor/dark-band-stars";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { MagneticButton } from "@/components/core/magnetic-button";
import { PageRail } from "@/components/core/page-rail";
import { TEENS_CTAS } from "@/components/features/teens/_teens-data";
import { useScrollReveal } from "@/lib/motion";

export function TeensFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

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
          lead="A more useful path "
          accent="in English."
          size="clamp(32px, 5vw, 56px)"
        />
        <p
          data-reveal
          className="mx-auto mt-4 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(16px,2vw,19px)] leading-[1.6] text-[#aab2e0]"
        >
          Stronger speaking, better confidence, and a course that feels structured from the start.
        </p>
        <p
          data-reveal
          className="mx-auto mt-3 max-w-[560px] font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-[#8f97c8]"
        >
          For teen learners who need English to become more usable, more consistent, and clearly connected to real progress.
        </p>
        <div
          data-reveal
          className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5"
        >
          <MagneticButton variant="primary">{TEENS_CTAS.primary}</MagneticButton>
          <MagneticButton variant="ghost" dark>
            {TEENS_CTAS.secondary}
          </MagneticButton>
        </div>
        <p
          data-reveal
          className="mt-[clamp(22px,2.6vw,30px)] text-[13.5px] tracking-[0.05em] text-[#7d85b8]"
        >
          8-week course · groups of 5–8 · 4190 MDL · 14-day refund policy
        </p>
      </PageRail>
    </section>
  );
}
