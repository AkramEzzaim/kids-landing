"use client";

import { useRef, useState } from "react";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { KIP_PLATFORM_GAINS } from "@/components/features/kids-individual/_kids-individual-data";
import {
  KidsIndividualSpaceBg,
  KIP_SPACE_SECTION,
  SectionEyebrow,
  SoftBubbleList,
} from "@/components/features/kids-shared/kids-individual-ui";
import {
  MissionBadge,
  OrbitRing,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

function SoloBeaconArt() {
  const artRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const art = artRef.current;
      if (!art) return;
      gsap.to(art, { rotation: 360, duration: 56, repeat: -1, ease: "none" });
    },
    { scope: artRef },
  );

  return (
    <div ref={artRef} className="relative mx-auto aspect-square w-full max-w-[min(100%,280px)] min-[900px]:max-w-none" aria-hidden>
      <OrbitRing className="absolute inset-0 text-white/25" />
      <svg className="h-full w-full" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="72" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.5" />
        <circle cx="100" cy="100" r="28" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        <circle cx="100" cy="52" r="10" fill="#fde047" className="drop-shadow-[0_0_12px_rgba(253,224,71,0.9)]" />
        <path d="M100 78V64" stroke="#fde047" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      </svg>
      <SparkleDoodle className="pointer-events-none absolute right-0 top-[10%] size-5 text-[#fde047]/85" />
    </div>
  );
}

export function KidsIndividualPlatform() {
  const root = useScrollReveal<HTMLElement>();
  const [subPlay, setSubPlay] = useState(false);

  return (
    <section ref={root} className={KIP_SPACE_SECTION}>
      <KidsIndividualSpaceBg />

      <PageRail className="relative z-[1] grid grid-cols-1 items-center gap-[clamp(40px,6vw,64px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(220px,320px)]">
        <div>
          <div data-reveal className="mb-4"><MissionBadge>The platform</MissionBadge></div>
          <div data-reveal>
            <HedCursorEntry as="h2" tone="dark" lead="Personal, but" accent="never improvised" size="clamp(28px, 4.2vw, 48px)" onComplete={() => setSubPlay(true)} />
          </div>
          <div className="mt-5 max-w-[46ch]">
            <ScrollReveal play={subPlay} as="div" enableBlur baseOpacity={0.15} blurStrength={3} size="clamp(16px,1.7vw,19px)" color="#dbeafe" containerClassName="w-full" textClassName="!font-normal !leading-[1.62]">
              One-to-one should still feel organised.
            </ScrollReveal>
          </div>
          <div data-reveal className="mt-6 mb-3 flex items-center gap-3">
            <SectionEyebrow>What parents gain</SectionEyebrow>
            <SparkleDoodle className="size-4 text-[#bfdbfe]" />
          </div>
          <div data-reveal>
            <SoftBubbleList items={KIP_PLATFORM_GAINS} />
          </div>
        </div>
        <div data-reveal className="relative"><SoloBeaconArt /></div>
      </PageRail>
    </section>
  );
}
