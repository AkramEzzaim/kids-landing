"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/core/button";
import { MagneticButton } from "@/components/core/magnetic-button";
import { PageRail } from "@/components/core/page-rail";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import ScrollReveal from "@/components/core/scroll-reveal";
import { Starfield, type Pointer } from "@/components/decor/starfield";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";
import { getIntensiveContent } from "@/components/features/intensive/_intensive-data";
import type { PageSegment } from "@/lib/page-segment";

registerGsap();

/* ============================================================
   Final CTA — navy, accent-flooded. Caret headline + blur subline +
   CTAs + foot line. Calmer starfield + cursor glow (matches hero).
   ============================================================ */

export function IeFinalCta({ segment = "adults" }: { segment?: PageSegment }) {
  const finalCta = getIntensiveContent(segment).finalCta;
  const root = useRef<HTMLElement>(null);
  const scope = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0, nx: 0, ny: 0 });
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const el = root.current!;
      const rect = el.getBoundingClientRect();
      gsap.set(glowRef.current, { x: rect.width / 2, y: rect.height * 0.32 });

      const xTo = gsap.quickTo(glowRef.current, "x", {
        duration: 0.7,
        ease: M.easeOut,
      });
      const yTo = gsap.quickTo(glowRef.current, "y", {
        duration: 0.7,
        ease: M.easeOut,
      });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        xTo(x);
        yTo(y);
        pointer.current = {
          x,
          y,
          nx: (x / r.width) * 2 - 1,
          ny: (y / r.height) * 2 - 1,
        };
      };
      el.addEventListener("pointermove", onMove);

      gsap.from(glowRef.current, {
        autoAlpha: 0,
        scale: 0.85,
        duration: 1.6,
        ease: "power2.out",
      });

      return () => el.removeEventListener("pointermove", onMove);
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(110px,14vw,180px)] text-[#eaeefc]"
    >
      {/* full-bleed backdrop + navy scrim for legibility */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0a0f4c_0%,#101a5e_48%,#1d3fd6_100%)] opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,76,0.82)_0%,rgba(0,5,62,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_120%,rgba(37,99,235,0.4)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]" />
      </div>

      <Starfield pointer={pointer} density={0.55} />
      <div ref={glowRef} className="hero-glow" aria-hidden />

      <PageRail ref={scope} className="relative z-[2] flex flex-col items-center text-center">
        <HedCursorEntry
          as="h2"
          align="center"
          tone="dark"
          lead={finalCta.lead}
          accent={finalCta.accent}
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
            {finalCta.sub}
          </ScrollReveal>
        </div>

        <div className="mt-[clamp(32px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5">
          <MagneticButton variant="primary" strength={0.5}>
            Enroll Now
          </MagneticButton>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Take Free Level Test
          </Button>
        </div>

        <p className="mt-[clamp(28px,4vw,48px)] font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] text-[#7d85b8]">
          {finalCta.support}
        </p>
      </PageRail>
    </section>
  );
}
