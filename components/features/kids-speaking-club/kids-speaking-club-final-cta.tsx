"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  KidsStarShineStyles,
  MissionBadge,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

function SpeechOrbitArt() {
  const artRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const art = artRef.current;
      if (!art) return;
      gsap.to(art, {
        rotation: 360,
        duration: 48,
        repeat: -1,
        ease: "none",
      });
    },
    { scope: artRef },
  );

  const stops = [0, 90, 180, 270];

  return (
    <div
      ref={artRef}
      className="relative mx-auto aspect-square w-full max-w-[min(100%,320px)] min-[900px]:max-w-none"
      aria-hidden
    >
      <svg className="h-full w-full" viewBox="0 0 200 200" fill="none">
        <ellipse
          cx="100"
          cy="100"
          rx="78"
          ry="34"
          stroke="#bfdbfe"
          strokeWidth="2"
          strokeDasharray="5 7"
          opacity="0.45"
          transform="rotate(-14 100 100)"
        />
        {stops.map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 100 + 78 * Math.cos(rad);
          const cy = 100 + 34 * Math.sin(rad);
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r="10" fill="#2563eb" opacity="0.35" />
              <circle cx={cx} cy={cy} r="5" fill="#fde047" />
            </g>
          );
        })}
        <circle cx="100" cy="100" r="22" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        <path
          d="M100 82V72M100 128V138M82 100H72M128 100H138"
          stroke="#fde047"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <SparkleDoodle className="pointer-events-none absolute -right-2 top-[8%] size-5 text-[#fde047]/85" />
      <SparkleDoodle className="pointer-events-none absolute bottom-[12%] left-0 size-4 rotate-12 text-[#bfdbfe]/80" />
    </div>
  );
}

export function KidsSpeakingClubFinalCta() {
  const root = useScrollReveal<HTMLElement>();
  const [subPlay, setSubPlay] = useState(false);

  return (
    <section
      ref={root}
      id="enroll"
      className="relative flex min-h-[80svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#070f24_0%,#0c1f4a_22%,#1e3a8a_52%,#2563eb_78%,#3b82f6_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <KidsStarShineStyles />
      <SpaceStarfield density={1.3} sparkles palette="blue" shine className="opacity-60" />

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_70%_at_50%_0%,rgba(219,234,254,0.2)_0%,transparent_55%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1] grid grid-cols-1 items-center gap-[clamp(40px,6vw,72px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(240px,360px)]">
        <div data-reveal className="min-w-0 text-center min-[900px]:text-left">
          <div className="mb-5 flex justify-center min-[900px]:justify-start">
            <MissionBadge>Ready when you are</MissionBadge>
          </div>

          <HedCursorEntry
            as="h2"
            tone="dark"
            lead="Give your child more confidence"
            accent="using English"
            size="clamp(30px, 4.6vw, 54px)"
            style={{ lineHeight: 1.08, letterSpacing: "-0.03em", textWrap: "balance" }}
            onComplete={() => setSubPlay(true)}
          />

          <div className="mx-auto mt-6 max-w-[520px] min-[900px]:mx-0">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.2}
              baseRotation={2}
              blurStrength={3}
              size="clamp(16px, 1.7vw, 19px)"
              color="#dbeafe"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62] text-center min-[900px]:!text-left"
            >
              If your child already has some base and would benefit from more live speaking practice, start here.
            </ScrollReveal>
          </div>

          <div className="mt-[clamp(32px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5 min-[900px]:justify-start">
            <Button variant="primary">Enroll Now</Button>
            <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
              Take Free Level Test
            </Button>
          </div>
        </div>

        <div data-reveal className="relative">
          <SpeechOrbitArt />
        </div>
      </PageRail>

      <p
        data-reveal
        className="relative z-[1] mt-[clamp(36px,5vw,56px)] text-center font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] text-[#bfdbfe]/85"
      >
        4 sessions per month · groups by age and level · 790 MDL / month
      </p>
    </section>
  );
}
