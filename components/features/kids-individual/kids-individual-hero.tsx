"use client";

import Link from "next/link";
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
import { KIP_SPEC_CHIPS } from "@/components/features/kids-individual/_kids-individual-data";
import { KidsPipHeroArt, useKidsPipHeroMotion } from "@/components/features/kids-shared/kids-pip-hero-art";
import { MissionBadge } from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, heroReveal, M, MQ } from "@/lib/motion";

registerGsap();

const FLOAT_CHIPS: TextChip[] = KIP_SPEC_CHIPS.map((c) => ({
  icon: c.icon,
  text: c.text,
}));

const FLOAT_PLACEMENTS: FloatPlacement[] = [
  { placement: "top-[24%] left-[2%] min-[900px]:left-[4%]", rotate: "-rotate-[3deg]", depth: 0.5 },
  { placement: "top-[48%] left-[8%] min-[900px]:left-[14%]", rotate: "rotate-[4deg]", depth: 0.65, hideMobile: true },
  { placement: "top-[32%] right-[2%] min-[900px]:right-[6%]", rotate: "rotate-[5deg]", depth: 0.78 },
  { placement: "bottom-[18%] right-[4%] min-[900px]:right-[10%]", rotate: "-rotate-[2deg]", depth: 0.58, hideMobile: true },
];

export function KidsIndividualHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [supportPlay, setSupportPlay] = useState(false);

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    heroReveal(root, { h1: false });
  }, { scope });

  useGSAP(
    () => {
      const hero = heroRef.current;
      const content = scope.current;
      if (!hero || !content) return;

      // Raw matchMedia kept: single width-independent motion-only branch
      // (the scroll-out runs on mobile too) — useMotionMedia's desktop
      // branch is width-gated. Multi-target scrubbed exit timeline, not a
      // scrubDrift/pinnedTimeline shape.
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", content);
        const chips = gsap.utils.toArray<HTMLElement>(".kids-chip", hero);
        const art = hero.querySelector<HTMLElement>(".kip-hero-art");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        if (items.length) {
          tl.to(
            items,
            { autoAlpha: 0, y: -M.dist, stagger: 0.02, ease: "none", duration: 0.42 },
            0.48,
          );
        }
        if (chips.length) {
          tl.to(
            chips,
            { autoAlpha: 0, y: -M.distSm, scale: 0.92, stagger: 0.03, ease: "none", duration: 0.35 },
            0.52,
          );
        }
        if (art) {
          tl.to(
            art,
            { autoAlpha: 0, x: "18vw", y: "-12vh", rotation: 10, scale: 0.88, ease: "none", duration: 0.38 },
            0.5,
          );
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  useKidsPipHeroMotion(scope);

  return (
    <div ref={heroRef}>
      <HeroDark minHeight={760} bottomRounded className="kids-hero--bright" starDensity={1.1}>
      <div className="relative w-full flex-1">
        <FloatingTextChips chips={FLOAT_CHIPS} placements={FLOAT_PLACEMENTS} chipClassName="kids-chip" />
        <div className="kids-planet" aria-hidden />

        <PageRail
          ref={scope}
          className="relative z-[2] grid items-center gap-[clamp(40px,6vw,72px)] py-[clamp(48px,6vw,88px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
        >
          <div className="relative z-[2] flex min-w-0 flex-col items-start text-left max-[899px]:items-center max-[899px]:text-center">
            <div data-reveal className="mb-5 flex w-full flex-wrap items-center gap-3 max-[899px]:justify-center">
              <MissionBadge className="!border-white/40 !bg-white/18 !text-white [&_.size-2]:!bg-[#fde047]">
                Kids Private Lessons
              </MissionBadge>
              <Link
                href="/kids"
                className="inline-flex max-w-[min(100%,340px)] items-center rounded-full border border-white/35 bg-white/12 px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-medium leading-snug text-[#e0f2fe] backdrop-blur-sm transition-colors hover:border-white/55 hover:bg-white/20"
              >
                vs. Kids English Course
              </Link>
            </div>

            <HedCursorEntry
              className="kids-hero-title mt-[clamp(18px,2.8vw,28px)] w-full min-w-0 max-[899px]:[&_.hce-title]:text-center"
              as="h1"
              align="left"
              tone="dark"
              immediate
              lead="One-to-one English,"
              accent="built around your child"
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
                Flexible lessons, personal attention, at your child&apos;s pace.
              </ScrollReveal>
            </div>

            <div data-reveal className="mt-[clamp(28px,3.4vw,40px)] flex flex-wrap gap-3.5 max-[899px]:justify-center">
              <Button variant="primary">Enroll Now</Button>
              <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
                Take Free Level Test
              </Button>
            </div>

            <p data-reveal className="mt-4 font-[family-name:var(--font-inter)] text-[13px] text-[#dbeafe]/90 max-[899px]:text-center">
              <Link href="#" className="underline-offset-2 hover:underline">
                Not sure? Get Started
              </Link>
            </p>

            <div className="mt-[clamp(18px,2.4vw,26px)] w-full max-w-[48ch]">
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
                1:1 attention • flexible pace • personal focus
              </ScrollReveal>
            </div>
          </div>

          <KidsPipHeroArt />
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
        .kids-chip {
          display: inline-flex; align-items: center; gap: 8px; padding: 8px 15px; border-radius: 999px;
          font-family: var(--font-inter), sans-serif; font-size: 13px; font-weight: 500; color: #f8fafc;
          background: rgba(255,255,255,0.22); border: 1px solid rgba(255,255,255,0.42);
          box-shadow: 0 6px 22px -8px rgba(30,58,138,0.28); backdrop-filter: blur(8px);
        }
        .kids-hero-title { margin-bottom: 0; }
        .kids-hero-title .hce-line { max-width: 100%; }
      `}</style>
      </HeroDark>
    </div>
  );
}
