"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { registerGsap, useScrollReveal, useMotionMedia, scrubDrift } from "@/lib/motion";

registerGsap();

export function WbFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  useMotionMedia(ref, {
    desktop: () =>
      scrubDrift(".wbf-content", {
        from: { yPercent: 4 },
        to: { yPercent: -4 },
        trigger: ref.current,
        scrub: 0.8,
      }),
  });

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
