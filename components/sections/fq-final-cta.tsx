"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { useScrollReveal } from "@/lib/motion";
import { FAQ_FINAL_CTA } from "./_faq-data";

export function FqFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(72px,10vw,120px)] text-white"
    >
      <DarkBandStars density={0.9} />
      <PageRail className="relative z-[1] flex flex-col items-center text-center">
        <HedCursorEntry
          as="h2"
          align="center"
          tone="dark"
          lead={FAQ_FINAL_CTA.lead}
          accent={FAQ_FINAL_CTA.accent}
          size="clamp(32px, 5vw, 56px)"
        />
        <p
          data-reveal
          className="mx-auto mt-4 max-w-[420px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.8vw,17px)] leading-[1.55] text-[#aab2e0]"
        >
          {FAQ_FINAL_CTA.sub}
        </p>
        <div
          data-reveal
          className="mt-[clamp(28px,4vw,36px)] flex flex-wrap justify-center gap-3.5"
        >
          <MagneticButton variant="primary">{FAQ_FINAL_CTA.ctas[0]}</MagneticButton>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            {FAQ_FINAL_CTA.ctas[1]}
          </Button>
        </div>
      </PageRail>
    </section>
  );
}
