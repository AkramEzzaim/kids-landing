"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";
import { BLOG_FINAL_CTA } from "@/components/sections/_blog-data";

registerGsap();

export function BlFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          ".blf-content",
          { yPercent: 4 },
          {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <DarkBandStars density={0.85} />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_120%,rgba(37,99,235,0.35)_0%,transparent_60%)]"
        aria-hidden
      />
      <PageRail className="relative z-[1] flex flex-col items-center text-center">
        <div className="blf-content flex flex-col items-center">
          <HedCursorEntry
            as="h2"
            align="center"
            tone="dark"
            lead={BLOG_FINAL_CTA.lead}
            accent={BLOG_FINAL_CTA.accent}
            size="clamp(32px, 5vw, 56px)"
          />
          <div className="mx-auto mt-5 max-w-[520px]">
            <ScrollReveal
              as="div"
              enableBlur
              baseOpacity={0.1}
              baseRotation={3}
              blurStrength={4}
              size="clamp(16px, 1.8vw, 19px)"
              color="#aab2e0"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.58] text-center"
            >
              {BLOG_FINAL_CTA.sub}
            </ScrollReveal>
          </div>
          <div
            data-reveal
            className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5"
          >
            <MagneticButton variant="primary" strength={0.5}>
              {BLOG_FINAL_CTA.ctas[0]}
            </MagneticButton>
            <MagneticButton variant="ghost" dark>
              {BLOG_FINAL_CTA.ctas[1]}
            </MagneticButton>
          </div>
          <p
            data-reveal
            className="mt-[clamp(24px,3vw,32px)] text-[13.5px] tracking-[0.05em] text-[#7d85b8]"
          >
            {BLOG_FINAL_CTA.support}
          </p>
        </div>
      </PageRail>
    </section>
  );
}
