"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  KidsStarShineStyles,
  MissionBadge,
  SparkleDoodle,
  SpaceStarfield,
} from "@/components/features/kids-shared/kids-space-decor";
import { KSC_SPEC_CHIPS } from "@/components/features/kids-speaking-club/_kids-speaking-club-data";
import { registerGsap, gsap, useGSAP, heroReveal, M, MQ } from "@/lib/motion";

registerGsap();

function SpeakingClubHeroArt() {
  return (
    <div className="relative flex h-full min-h-[clamp(380px,58vw,720px)] w-full items-end justify-center overflow-visible px-[clamp(8px,2vw,16px)] pb-[clamp(8px,2vw,20px)]">
      <Image
        src="/character_speakingclub.png"
        alt=""
        width={920}
        height={1150}
        priority
        sizes="(max-width: 899px) 92vw, min(58vw, 620px)"
        className="relative z-[1] h-[min(78vh,720px)] w-auto max-w-[min(100%,620px)] object-contain object-bottom drop-shadow-[0_40px_80px_rgba(30,64,175,0.42)] max-[899px]:h-[min(62vh,520px)] max-[899px]:max-w-[min(100%,480px)]"
      />

      <SparkleDoodle className="pointer-events-none absolute right-[8%] top-[18%] z-[2] size-6 rotate-12 text-[#bfdbfe]/85" />
    </div>
  );
}

function SpecChipScroll() {
  return (
    <div
      data-reveal
      className="ksc-spec-scroll relative mt-[clamp(22px,3vw,32px)] w-full max-[899px]:-mx-[clamp(20px,5vw,80px)] max-[899px]:w-[calc(100%+2*clamp(20px,5vw,80px))]"
    >
      <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden max-[899px]:snap-x max-[899px]:snap-mandatory max-[899px]:px-[clamp(20px,5vw,80px)] min-[900px]:flex-wrap min-[900px]:overflow-visible">
        {KSC_SPEC_CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <div
              key={chip.text}
              className="kids-chip shrink-0 snap-start max-[899px]:first:ml-0"
            >
              <Icon className="size-[15px] shrink-0 text-[#bfdbfe]" aria-hidden strokeWidth={2.2} />
              <span>{chip.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function KidsSpeakingClubHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const hero = root.closest(".hero-dark") as HTMLElement | null;
      if (!hero) return;

      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        heroReveal(root);
        const art = root.querySelector("[data-ksc-art]");
        if (art) {
          gsap.from(art, {
            autoAlpha: 0,
            y: 32,
            scale: 0.96,
            duration: M.dur,
            ease: M.ease,
            delay: 0.35,
          });
        }
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <HeroDark minHeight={820} bottomRounded className="ksc-hero--light" starDensity={1.1}>
      <KidsStarShineStyles />
      <SpaceStarfield density={0.9} sparkles palette="blue" shine className="opacity-50" />

      <PageRail
        ref={scope}
        className="relative z-[2] grid items-end gap-[clamp(28px,4vw,48px)] py-[clamp(48px,6vw,88px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[900px]:items-center"
      >
        <div className="flex min-w-0 flex-col items-start text-left max-[899px]:items-center max-[899px]:text-center">
          <div data-reveal className="mb-5 flex w-full flex-wrap items-center gap-3 max-[899px]:justify-center">
            <MissionBadge>Kids Speaking Club</MissionBadge>
            <Link
              href="/kids"
              className="inline-flex max-w-[min(100%,320px)] items-center rounded-full border border-white/35 bg-white/12 px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-medium leading-snug text-[#e0f2fe] backdrop-blur-sm transition-colors hover:border-white/55 hover:bg-white/20"
            >
              Works best alongside the Kids English Course
            </Link>
          </div>

          <HedCursorEntry
              className="ksc-hero-title w-full min-w-0 max-[899px]:[&_.hce-title]:text-center"
              as="h1"
              align="left"
              tone="dark"
              immediate
              lead="More speaking practice,"
              accent="so English stays active"
              size="clamp(30px, 4.4vw, 56px)"
              style={{
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                fontWeight: 900,
              }}
              onComplete={() => setSubPlay(true)}
            />

          <div className="mt-[clamp(18px,2.4vw,28px)] w-full max-w-[46ch]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.15}
              baseRotation={2}
              blurStrength={3}
              size="clamp(16px, 1.7vw, 19px)"
              color="#e0e7ff"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62] text-left max-[899px]:text-center"
            >
              A structured club for children who want more confidence, more live speaking time, and more regular use of English.
            </ScrollReveal>
          </div>

          <div
            data-reveal
            className="mt-[clamp(24px,3vw,36px)] flex flex-wrap gap-3.5 max-[899px]:justify-center"
          >
            <Button variant="primary">Enroll Now</Button>
            <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
              Take Free Level Test
            </Button>
          </div>

          <SpecChipScroll />
        </div>

        <div data-ksc-art className="relative flex items-end justify-center overflow-visible">
          <SpeakingClubHeroArt />
        </div>
      </PageRail>

      <style>{`
        .ksc-hero--light.hero-dark {
          background:
            radial-gradient(ellipse 120% 90% at 50% -12%, rgba(255,255,255,0.5) 0%, rgba(191,219,254,0.35) 40%, transparent 62%),
            linear-gradient(168deg, #2563eb 0%, #3b82f6 42%, #60a5fa 78%, #93c5fd 100%);
        }
        .ksc-hero-title {
          margin-bottom: 0;
        }
        .ksc-hero-title .hce-line {
          display: block;
          max-width: 100%;
          white-space: nowrap;
        }
        .ksc-hero-title .hce-line--lead {
          margin-bottom: 0.06em;
        }
        .ksc-hero-title .hce-line--accent {
          margin-top: 0;
        }
        .ksc-hero-title .hce-char--lead,
        .ksc-hero-title .hce-char--accent {
          color: #ffffff;
          text-shadow:
            0 2px 18px rgba(15, 23, 42, 0.28),
            0 0 32px rgba(191, 219, 254, 0.18);
        }
        .ksc-hero-title .hce-char--accent {
          color: #e0f2fe;
        }
        .ksc-hero-title .hce-cursor--lead,
        .ksc-hero-title .hce-cursor--accent {
          background: linear-gradient(180deg, #f8fafc 0%, #93c5fd 100%);
          box-shadow: 0 0 20px rgba(147, 197, 253, 0.45);
        }
        @media (max-width: 899px) {
          .ksc-hero-title .hce-title {
            font-size: clamp(22px, 5.6vw, 34px) !important;
          }
          .ksc-hero-title .hce-line {
            white-space: nowrap;
          }
        }
        .kids-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 15px;
          border-radius: 999px;
          font-family: var(--font-inter), sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #f8fafc;
          background: rgba(255,255,255,0.22);
          border: 1px solid rgba(255,255,255,0.42);
          box-shadow: 0 6px 22px -8px rgba(30, 58, 138, 0.28);
          backdrop-filter: blur(8px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .kids-chip:hover {
          border-color: rgba(255,255,255,0.62);
          background: rgba(255,255,255,0.32);
        }
      `}</style>
    </HeroDark>
  );
}
