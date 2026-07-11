"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";
import { FAQ_FINAL_CTA } from "./_faq-data";

export function FqFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <DarkBandStars density={0.9} />
      <PageRail className="relative z-[1] flex flex-col items-center text-center">
        <div data-reveal>
          <Eyebrow dark>FAQ · 09/09</Eyebrow>
        </div>
        <HedCursorEntry
          as="h2"
          align="center"
          tone="dark"
          lead="Still have"
          accent="questions?"
          size="clamp(32px, 5vw, 56px)"
          className="mt-5"
        />
        <p
          data-reveal
          className="mx-auto mt-4 max-w-[480px] font-[family-name:var(--font-inter)] text-[clamp(16px,2vw,19px)] leading-[1.6] text-[#aab2e0]"
        >
          {FAQ_FINAL_CTA.sub}
        </p>
        <div data-reveal className="mx-auto mt-6 flex max-w-[520px] flex-col gap-2">
          {FAQ_FINAL_CTA.body.map((line) => (
            <p
              key={line}
              className="m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.6] text-[#9aa0d8]"
            >
              {line}
            </p>
          ))}
        </div>
        <div
          data-reveal
          className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5"
        >
          <MagneticButton variant="primary">{FAQ_FINAL_CTA.ctas[0]}</MagneticButton>
          <MagneticButton variant="ghost" dark>
            {FAQ_FINAL_CTA.ctas[1]}
          </MagneticButton>
          <MagneticButton variant="ghost" dark>
            {FAQ_FINAL_CTA.ctas[2]}
          </MagneticButton>
        </div>
      </PageRail>
    </section>
  );
}
