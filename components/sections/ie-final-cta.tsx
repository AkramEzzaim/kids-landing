"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { BridgeLine } from "@/components/patterns/bridge-line";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   Final CTA — navy, accent-flooded. Caret headline + blur subline +
   CTAs + foot line. Phase 1 reveal-safe (caret on enter, blur scrubbed).
   Phase 2: magnetic button + accent sweep.
   ============================================================ */

export function IeFinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  // Scrubbed scale: the section grows in toward full as it reaches center,
  // then shrinks back down as it leaves the viewport. Subtle (0.92 → 1 → 0.92),
  // transforms-only. Resting/SSR state stays scale:1, so content is always
  // visible; reduced-motion/touch get no scrub at all.
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            section,
            { scale: 0.92, transformOrigin: "center center", force3D: true },
            { scale: 1 },
          )
          .to(section, { scale: 0.92 });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(110px,14vw,180px)] text-[#eaeefc] will-change-transform"
    >
      {/* full-bleed media backdrop + navy scrim for legibility */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <MediaSlot
          label="Final CTA backdrop"
          ratio="21/9"
          tone="dark"
          rounded={0}
          className="absolute inset-0 h-full w-full opacity-40"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,76,0.82)_0%,rgba(0,5,62,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_120%,rgba(37,99,235,0.4)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]" />
      </div>

      <PageRail ref={scope} className="relative z-[1] flex flex-col items-center text-center">
        <HedCursorEntry
          as="h2"
          align="center"
          tone="dark"
          lead="Ready for"
          accent="the faster route?"
          size="clamp(32px, 5vw, 60px)"
          style={{ lineHeight: 1.06, letterSpacing: "-0.03em", textWrap: "balance" }}
          onComplete={() => setSubPlay(true)}
        />

        <div className="mx-auto mt-6 max-w-[560px]">
          <ScrollReveal
            play={subPlay}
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
            If the rhythm fits, this is where momentum starts.
          </ScrollReveal>
        </div>

        <div className="mt-[clamp(32px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5">
          <MagneticButton variant="primary" strength={0.5}>
            Enroll Now
          </MagneticButton>
          <Button variant="ghost" dark>
            Take Free Level Test
          </Button>
        </div>

        {/* bridge lands here */}
        <BridgeLine
          shape="land"
          on="dark"
          className="mt-[clamp(28px,4vw,48px)] h-[56px] w-full max-w-[720px]"
        />

        <p className="mt-[clamp(20px,2.5vw,32px)] font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] text-[#7d85b8]">
          5 weeks · 5 classes/week · groups of 5–8 · 4490 MDL
        </p>
      </PageRail>
    </section>
  );
}
