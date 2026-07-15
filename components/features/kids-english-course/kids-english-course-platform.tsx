"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { KidsPlatformBackdrop } from "@/components/features/kids-shared/kids-platform-backdrop";
import { KidsLabelDetailReveal } from "@/components/features/kids-shared/kids-label-detail-reveal";
import { MissionBadge, KidsStarShineStyles, SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";
import { KEC_PLATFORM_GAINS } from "@/components/features/kids-english-course/_kids-english-course-data";
import { registerGsap, gsap, useGSAP, useScrollReveal, scrubDrift, MQ } from "@/lib/motion";

registerGsap();

export function KidsEnglishCoursePlatform() {
  const scopeRef = useScrollReveal<HTMLElement>();
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      // Raw matchMedia kept: single width-independent motion-only branch
      // (the viewport drift runs on mobile too) — useMotionMedia's desktop
      // branch is width-gated. The drift itself is scrubDrift (start/end
      // equal its defaults).
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const viewport = root.querySelector<HTMLElement>("[data-kec-viewport]");
        if (!viewport) return;

        return scrubDrift(viewport, {
          from: { y: 24, scale: 0.94 },
          to: { y: -12, scale: 1 },
          trigger: root,
          scrub: 0.8,
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <section
      ref={scopeRef}
      id="the-platform"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#070f24_0%,#0c1f4a_22%,#1e3a8a_52%,#2563eb_78%,#3b82f6_100%)] py-[clamp(80px,11vw,128px)] text-white"
    >
      <KidsPlatformBackdrop sectionRef={scopeRef} />
      <KidsStarShineStyles />
      <SpaceStarfield density={1.4} sparkles palette="blue" shine className="opacity-60" />

      <PageRail className="relative z-[1] grid grid-cols-1 items-center gap-[clamp(40px,6vw,56px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(280px,400px)]">
        <div>
          <div data-reveal className="mb-5">
            <MissionBadge>The platform</MissionBadge>
          </div>
          <div data-reveal>
            <HedCursorEntry lead="A course you can follow," accent="not guess at" tone="dark" size="clamp(28px, 4.2vw, 48px)" onComplete={() => setSubPlay(true)} />
          </div>
          <div className="mt-5 max-w-[42ch]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.15}
              blurStrength={3}
              size="clamp(16px,1.7vw,19px)"
              color="#dbeafe"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62]"
            >
              It shouldn&apos;t disappear between lessons.
            </ScrollReveal>
          </div>

          <p data-reveal className="mt-[clamp(32px,4vw,44px)] mb-3 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
            Gains
          </p>
          <KidsLabelDetailReveal items={KEC_PLATFORM_GAINS} tone="dark" />
        </div>

        <div
          data-kec-viewport
          data-reveal
          className="relative mx-auto aspect-square w-full max-w-[min(100%,380px)] will-change-transform"
        >
          <div className="absolute inset-[4%] rounded-full border border-[#93c5fd]/25 shadow-[0_0_80px_20px_rgba(59,130,246,0.2)]" aria-hidden />
          <div className="kp-viewport-lens relative h-full w-full rounded-full p-[5px] shadow-[0_32px_80px_-20px_rgba(8,24,68,0.65)] [background:linear-gradient(145deg,rgba(255,255,255,0.85)_0%,rgba(191,219,254,0.6)_38%,rgba(96,165,250,0.45)_100%)]">
            <div className="h-full w-full overflow-hidden rounded-full shadow-[inset_0_0_64px_rgba(15,40,120,0.45)]">
              <Image
                src="/kids/illustrations/planet.png"
                alt="Earth through a mission viewport, keeping the course visible between lessons"
                width={800}
                height={532}
                sizes="(max-width: 899px) 72vw, 380px"
                className="h-full w-full scale-[1.08] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
