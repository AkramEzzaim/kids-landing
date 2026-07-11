"use client";

import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

export function WbVsGeneric() {
  const ref = useScrollReveal<HTMLElement>();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          ".wbv-media",
          { yPercent: 5 },
          {
            yPercent: -5,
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
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white"
    >
      <DarkBandStars />
      <PageRail className="relative z-[1]">
        <HedCursorEntry
          as="h2"
          tone="dark"
          lead="Built"
          accent="more carefully."
          size="clamp(32px, 4.5vw, 52px)"
        />
        <div data-reveal className="wbv-media mt-[clamp(32px,4vw,48px)]">
          <MediaSlot
            label="Scattered fragments assembling into one connected line"
            ratio="21/9"
          />
        </div>
      </PageRail>
    </section>
  );
}
