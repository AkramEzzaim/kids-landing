"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import {
  FloatingTextChips,
  type FloatPlacement,
  type TextChip,
} from "@/components/core/floating-stat-chips";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import ScrollReveal from "@/components/core/scroll-reveal";
import { KEC_SPEC_CHIPS } from "@/components/features/kids-english-course/_kids-english-course-data";
import { useKidsRocketHeroMotion, KidsRocketHeroArt } from "@/components/features/kids-shared/kids-rocket-hero-art";
import { registerGsap, useGSAP, heroReveal } from "@/lib/motion";

registerGsap();

const FLOAT_CHIPS: TextChip[] = KEC_SPEC_CHIPS.map((c) => ({
  icon: c.icon,
  text: c.text,
}));

const FLOAT_PLACEMENTS: FloatPlacement[] = [
  { placement: "top-[20%] left-[1%] min-[900px]:left-[2%]", rotate: "-rotate-[4deg]", depth: 0.46, hideMobile: true },
  { placement: "top-[42%] left-[6%] min-[900px]:left-[12%]", rotate: "rotate-[3deg]", depth: 0.6 },
  { placement: "bottom-[24%] left-[1%] min-[900px]:left-[5%]", rotate: "-rotate-[2deg]", depth: 0.54, hideMobile: true },
  { placement: "top-[30%] right-[1%] min-[900px]:right-[4%]", rotate: "rotate-[5deg]", depth: 0.72 },
  { placement: "bottom-[12%] right-[3%] min-[900px]:right-[7%]", rotate: "-rotate-[3deg]", depth: 0.9 },
];

export function KidsEnglishCourseHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [supportPlay, setSupportPlay] = useState(false);

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    heroReveal(root, { h1: false });
  }, { scope });

  useKidsRocketHeroMotion(scope);

  return (
    <HeroDark minHeight={760} bottomRounded className="kids-hero--bright" starDensity={1.15}>
      <div className="relative w-full flex-1">
        <FloatingTextChips chips={FLOAT_CHIPS} placements={FLOAT_PLACEMENTS} chipClassName="kids-chip" />
        <div className="kids-planet" aria-hidden />

        <PageRail
          ref={scope}
          className="relative z-[2] grid items-center gap-[clamp(40px,6vw,72px)] py-[clamp(48px,6vw,88px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
        >
          <div className="relative z-[2] flex min-w-0 flex-col items-start text-left max-[899px]:items-center max-[899px]:text-center">
            <span data-reveal className="kids-badge">
              <span className="kids-badge-dot" />
              Kids English Course
            </span>

            <HedCursorEntry
              className="kids-hero-title mt-[clamp(22px,3.4vw,34px)] w-full min-w-0 max-[899px]:[&_.hce-title]:text-center"
              as="h1"
              align="left"
              tone="dark"
              immediate
              lead="Online English classes that give children the"
              accent="right start"
              size="clamp(32px, 4.6vw, 56px)"
              style={{ lineHeight: 1.08, letterSpacing: "-0.03em", textWrap: "balance", fontWeight: 900 }}
              onComplete={() => setSubPlay(true)}
            />

            <div className="mt-[clamp(20px,2.6vw,30px)] w-full max-w-[48ch]">
              <ScrollReveal
                play={subPlay}
                as="div"
                enableBlur
                baseOpacity={0.1}
                baseRotation={3}
                blurStrength={4}
                size="clamp(16px, 1.8vw, 19px)"
                color="#e0e7ff"
                containerClassName="w-full"
                textClassName="!font-normal !leading-[1.6] text-left max-[899px]:text-center"
                onComplete={() => setSupportPlay(true)}
              >
                A structured group course built for stronger foundations, real confidence, and a weekly rhythm parents can trust.
              </ScrollReveal>
            </div>

            <div data-reveal className="mt-[clamp(28px,3.4vw,40px)] flex flex-wrap gap-3.5 max-[899px]:justify-center">
              <Button variant="primary">Enroll Now</Button>
              <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
                Take Free Level Test
              </Button>
            </div>

            <div className="mt-[clamp(22px,2.6vw,30px)] w-full max-w-[48ch]">
              <ScrollReveal
                play={supportPlay}
                as="div"
                enableBlur
                baseOpacity={0.1}
                baseRotation={3}
                blurStrength={4}
                size="13.5px"
                color="#dbeafe"
                containerClassName="w-full"
                textClassName="!font-normal !tracking-[0.04em] text-left max-[899px]:text-center"
              >
                Small groups • 8-week structure • clear foundations from the start
              </ScrollReveal>
            </div>
          </div>

          <KidsRocketHeroArt
            alt="A child riding a toy rocket, giving English the right start as a launch into learning"
            optionalCompanion={
              <Image
                src="/small-astronaut.png"
                alt=""
                width={120}
                height={160}
                className="absolute -bottom-[4%] -left-[6%] z-[4] hidden w-[clamp(72px,12vw,108px)] -rotate-[12deg] drop-shadow-[0_12px_24px_rgba(37,99,235,0.35)] min-[520px]:block"
                aria-hidden
              />
            }
          />
        </PageRail>
      </div>

      <style>{`
        .kids-hero--bright.hero-dark {
          background:
            radial-gradient(ellipse 130% 95% at 50% -18%, rgba(255, 255, 255, 0.55) 0%, rgba(191, 219, 254, 0.45) 38%, transparent 62%),
            radial-gradient(ellipse 70% 55% at 92% 8%, rgba(253, 224, 71, 0.14) 0%, transparent 58%),
            radial-gradient(ellipse 60% 50% at 8% 72%, rgba(196, 181, 253, 0.2) 0%, transparent 55%),
            linear-gradient(168deg, #1d4ed8 0%, #2563eb 32%, #3b82f6 58%, #60a5fa 82%, #93c5fd 100%);
        }
        .kids-hero--bright .hero-glow {
          width: 880px; height: 880px; margin: -440px 0 0 -440px;
          background: radial-gradient(circle, rgba(255,255,255,0.38) 0%, rgba(191,219,254,0.42) 22%, rgba(96,165,250,0.22) 42%, rgba(37,99,235,0) 72%);
        }
        .kids-planet {
          position: absolute; right: -6%; bottom: 10%;
          width: clamp(120px, 18vw, 240px); height: clamp(120px, 18vw, 240px);
          border-radius: 50%;
          background: radial-gradient(circle at 38% 32%, rgba(255,255,255,0.35) 0%, rgba(191,219,254,0.22) 38%, rgba(96,165,250,0.08) 58%, rgba(37,99,235,0) 72%);
          opacity: 0.55; pointer-events: none; z-index: 1;
        }
        @media (max-width: 899px) { .kids-planet { display: none; } }
        .kids-badge {
          position: relative; display: inline-flex; align-items: center; gap: 9px;
          padding: 8px 18px 8px 14px; border-radius: 999px; overflow: hidden;
          font-family: var(--font-inter), sans-serif; font-size: 12.5px; font-weight: 600; letter-spacing: 0.08em;
          color: #f8fafc;
          background: linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 100%);
          border: 1px solid rgba(255,255,255,0.45);
          box-shadow: 0 0 0 1px rgba(255,255,255,0.12), 0 10px 28px -10px rgba(30,58,138,0.35), inset 0 1px 0 rgba(255,255,255,0.35);
          backdrop-filter: blur(6px);
        }
        .kids-badge-dot {
          width: 7px; height: 7px; border-radius: 999px; background: #7da0ff;
          box-shadow: 0 0 10px 2px rgba(125,160,255,0.9);
          animation: kids-badge-pulse 2.2s ease-in-out infinite;
        }
        .kids-badge::after {
          content: ""; position: absolute; top: 0; left: -130%; width: 60%; height: 100%;
          background: linear-gradient(100deg, transparent 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0) 70%, transparent 100%);
          transform: skewX(-18deg); animation: kids-badge-sheen 3.6s ease-in-out infinite;
        }
        @keyframes kids-badge-sheen { 0% { left: -130%; } 55% { left: 130%; } 100% { left: 130%; } }
        @keyframes kids-badge-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.55; transform: scale(0.82); } }
        .kids-chip {
          display: inline-flex; align-items: center; gap: 8px; padding: 8px 15px; border-radius: 999px;
          font-family: var(--font-inter), sans-serif; font-size: 13px; font-weight: 500; color: #f8fafc;
          background: rgba(255,255,255,0.22); border: 1px solid rgba(255,255,255,0.42);
          box-shadow: 0 6px 22px -8px rgba(30,58,138,0.28); backdrop-filter: blur(8px);
        }
        .kids-hero-title { margin-bottom: 0; }
        .kids-hero-title .hce-line { max-width: 100%; }
        @media (prefers-reduced-motion: reduce) { .kids-badge::after, .kids-badge-dot { animation: none; } }
      `}</style>
    </HeroDark>
  );
}
