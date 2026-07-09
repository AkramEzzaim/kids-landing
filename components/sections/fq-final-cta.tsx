"use client";

import { PageRail } from "@/components/ui/page-rail";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { useScrollReveal } from "@/lib/motion";
import { FAQ_FINAL_CTA } from "./_faq-data";
import { MONO } from "./fq-ui";

export function FqFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="py-[clamp(72px,10vw,130px)]">
      <PageRail className="max-w-[880px]">
        <div className="border border-[rgba(140,156,220,0.20)] px-[clamp(24px,5vw,72px)] py-[clamp(48px,7vw,88px)] text-center shadow-[0_-1px_0_rgba(140,156,220,0.35)]">
          <p data-reveal className={`${MONO} text-[#5A5F8A]`}>
            End of index · 09/09
          </p>
          <h2
            data-reveal
            className="mx-auto mt-5 max-w-[560px] font-[family-name:var(--font-gotham)] text-[clamp(30px,4.5vw,52px)] font-bold leading-[1.06] tracking-[-0.02em] text-[#EAEEFC]"
          >
            Still have <span className="text-primary">questions?</span>
          </h2>
          <p
            data-reveal
            className="mx-auto mt-4 max-w-[480px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.8vw,18px)] leading-[1.65] text-[#AAB2E0]"
          >
            {FAQ_FINAL_CTA.sub}
          </p>
          <div data-reveal className="mx-auto mt-6 flex max-w-[520px] flex-col gap-2">
            {FAQ_FINAL_CTA.body.map((line) => (
              <p
                key={line}
                className="m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.6] text-[#5A5F8A]"
              >
                {line}
              </p>
            ))}
          </div>
          <div data-reveal className="mt-9 flex flex-wrap justify-center gap-3.5">
            <MagneticButton variant="primary">{FAQ_FINAL_CTA.ctas[0]}</MagneticButton>
            <MagneticButton variant="ghost" dark>
              {FAQ_FINAL_CTA.ctas[1]}
            </MagneticButton>
            <MagneticButton variant="ghost" dark>
              {FAQ_FINAL_CTA.ctas[2]}
            </MagneticButton>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
