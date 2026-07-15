"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { MissionBadge, SparkleDoodle } from "@/components/features/kids-shared/kids-space-decor";
import {
  KidsIndividualSpaceBg,
  KIP_SPACE_SECTION,
  SectionEyebrow,
  SoftBubbleList,
} from "@/components/features/kids-shared/kids-individual-ui";
import { KIP_FORMAT_CARDS } from "@/components/features/kids-individual/_kids-individual-data";
import { useScrollReveal } from "@/lib/motion";

const FORMAT_LIST = KIP_FORMAT_CARDS.map((c) => ({
  label: c.label,
  detail: c.hint,
  icon: c.icon,
}));

export function KidsIndividualFormat() {
  const revealRef = useScrollReveal<HTMLElement>();
  const [subPlay, setSubPlay] = useState(false);
  const triggerSub = useCallback(() => setSubPlay(true), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setSubPlay(true);
  }, []);

  return (
    <section ref={revealRef} className={KIP_SPACE_SECTION}>
      <KidsIndividualSpaceBg />

      <PageRail className="relative z-[1]">
        <div className="max-w-[640px]">
          <div data-reveal className="mb-5"><MissionBadge>The format</MissionBadge></div>
          <div data-reveal>
            <HedCursorEntry lead="A more individual route," accent="still properly structured" tone="dark" size="clamp(30px, 4.5vw, 52px)" onComplete={triggerSub} />
          </div>
          <div className="mt-5 max-w-[52ch]">
            <ScrollReveal play={subPlay} as="div" enableBlur baseOpacity={0.1} baseRotation={2} blurStrength={4} size="clamp(16px, 1.7vw, 19px)" color="#dbeafe" containerClassName="w-full" textClassName="!font-normal !leading-[1.62]">
              Live online private lessons, 60 minutes, placed by age and level, with a timetable agreed by availability and fit.
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,56px)]">
          <div data-reveal className="mb-4 flex items-center justify-between gap-4">
            <SectionEyebrow>Format & pricing</SectionEyebrow>
            <SparkleDoodle className="size-4 shrink-0 text-[#bfdbfe]/80" />
          </div>
          <div data-reveal className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:items-start">
            <SoftBubbleList items={FORMAT_LIST} />
            <div className="pointer-events-none mx-auto w-[clamp(120px,16vw,168px)] shrink-0 max-[899px]:hidden" aria-hidden>
              <Image src="/small-astronaut.png" alt="" width={168} height={220} className="h-auto w-full drop-shadow-[0_20px_40px_rgba(8,24,68,0.45)]" style={{ height: "auto" }} />
            </div>
          </div>
        </div>

        <p data-reveal className="mt-[clamp(36px,5vw,52px)] max-w-[48ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] leading-[1.62] text-[#dbeafe]/90">
          The Bridgeway standard, with more personal focus.
        </p>
      </PageRail>
    </section>
  );
}
