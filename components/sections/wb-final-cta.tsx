"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

export function WbFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          ".wbf-content",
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
      <DarkBandStars density={0.9} />
      <PageRail className="relative z-[1] flex flex-col items-center text-center">
        <div className="wbf-content flex flex-col items-center">
          <HedCursorEntry
            as="h2"
            align="center"
            tone="dark"
            lead="Choose the"
            accent="system."
            size="clamp(32px, 5vw, 56px)"
          />
          <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5">
            <Button variant="primary">Get Started</Button>
            <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
              Test Your Level
            </Button>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
