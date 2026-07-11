"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { TIE_OFFERS } from "@/components/teens/intensive/_teens-intensive-data";
import { TEENS_DARK_SECTION, TEENS_GLASS, TeensIntensiveCtas } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TieOffers() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className={TEENS_DARK_SECTION}>
      <DarkBandStars density={0.7} />
      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[720px]">
          <Eyebrow dark>What it offers</Eyebrow>
          <HedCursorEntry
            className="mt-5"
            as="h2"
            tone="dark"
            align="left"
            lead="More contact. "
            accent="Stronger rhythm."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[#aab2e0]">
            Same structure, faster pace. More momentum over a shorter cycle.
          </p>
        </div>

        <div className="mt-[clamp(40px,5vw,56px)] grid gap-3.5 min-[700px]:grid-cols-2">
          {TIE_OFFERS.map((item) => (
            <article
              key={item.title}
              data-reveal
              className={`${TEENS_GLASS} p-[clamp(22px,2.6vw,28px)]`}
            >
              <IconBadge icon={item.icon} tone="navy" size={44} />
              <h3 className="mt-4 m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] text-[#9aa0d8]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-8 max-w-[720px]">
          <ScrollReveal
            as="div"
            enableBlur
            baseOpacity={0.1}
            baseRotation={2}
            blurStrength={3}
            size="clamp(17px,1.8vw,20px)"
            color="#eef2ff"
            textClassName="!font-[family-name:var(--font-gotham)] !font-bold !leading-[1.35] !tracking-[-0.02em]"
          >
            Rhythm matters more than speed alone.
          </ScrollReveal>
        </div>

        <TeensIntensiveCtas dark />
      </PageRail>
    </section>
  );
}
