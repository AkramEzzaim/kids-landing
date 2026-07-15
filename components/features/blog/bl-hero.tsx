"use client";

import { useRef, useState } from "react";
import { LuBookOpen, LuLayers, LuSparkles } from "react-icons/lu";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { Button } from "@/components/core/button";
import {
  FloatingStatChips,
  FloatingTextChips,
  type FloatPlacement,
} from "@/components/core/floating-stat-chips";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { useGSAP, heroReveal } from "@/lib/motion";
import { BLOG_HERO, BLOG_SNAPSHOT } from "@/components/features/blog/_blog-data";

const BL_FLOAT_PLACEMENTS: FloatPlacement[] = [
  {
    placement: "top-[12%] left-[2%] min-[1200px]:left-[5%]",
    rotate: "-rotate-[4deg]",
    depth: 0.45,
    hideMobile: true,
  },
  {
    placement: "top-[8%] right-[2%] min-[1200px]:right-[5%]",
    rotate: "rotate-[3deg]",
    depth: 0.82,
  },
  {
    placement: "top-[38%] left-[1%] min-[1200px]:left-[3%]",
    rotate: "rotate-[2deg]",
    depth: 0.58,
    hideMobile: true,
  },
  {
    placement: "bottom-[30%] right-[3%] min-[1200px]:right-[6%]",
    rotate: "-rotate-[3deg]",
    depth: 0.72,
  },
];

const BL_TEXT_CHIPS = [
  { icon: LuBookOpen, text: "Levels & CEFR" },
  { icon: LuLayers, text: "Course choice" },
  { icon: LuSparkles, text: "Speaking confidence" },
];

export function BlHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      heroReveal(scope.current!, { h1: false });
    },
    { scope },
  );

  const scrollToArticles = () => {
    document.getElementById("blog-featured")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <HeroDark minHeight={760} bottomRounded>
      <div className="relative flex-1 w-full">
        <FloatingStatChips chips={[...BLOG_SNAPSHOT]} placements={BL_FLOAT_PLACEMENTS} />

        <PageRail
          ref={scope}
          className="relative z-[2] flex flex-col items-center pt-[clamp(48px,7vw,96px)] pb-[clamp(36px,5vw,56px)] text-center"
        >
          <span data-reveal className="hero-badge">
            <span className="hero-badge-dot" />
            {BLOG_HERO.badge}
          </span>

          <HedCursorEntry
            className="mt-[clamp(26px,4vw,40px)] max-w-[900px]"
            as="h1"
            align="center"
            tone="dark"
            immediate
            lead={BLOG_HERO.lead}
            accent={BLOG_HERO.accent}
            size="clamp(40px, 6.6vw, 74px)"
            style={{ lineHeight: 1.06, letterSpacing: "-0.03em", textWrap: "balance" }}
            onComplete={() => setSubPlay(true)}
          />

          <div className="mx-auto mt-[clamp(22px,3vw,32px)] max-w-[620px]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.1}
              baseRotation={3}
              blurStrength={4}
              size="clamp(17px, 1.9vw, 20px)"
              color="#aab2e0"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.58] text-center"
            >
              {BLOG_HERO.sub}
            </ScrollReveal>
          </div>

          <div data-reveal className="mt-[clamp(28px,3.5vw,36px)]">
            <FloatingTextChips
              chips={BL_TEXT_CHIPS}
              chipClassName="inline-flex items-center gap-2 rounded-full border border-[rgba(160,178,255,0.28)] bg-[rgba(217,228,252,0.1)] px-4 py-2 font-[family-name:var(--font-inter)] text-[12px] font-medium text-[#dfe6ff] backdrop-blur-[8px]"
              depths={[0.42, 0.55, 0.48]}
            />
          </div>

          <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5">
            <Button variant="primary" className="min-w-[160px]" onClick={scrollToArticles}>
              {BLOG_HERO.ctas[0]}
            </Button>
            <Button variant="ghost" dark>
              {BLOG_HERO.ctas[1]}
            </Button>
          </div>

          <p
            data-reveal
            className="mt-[clamp(22px,2.5vw,28px)] text-[13.5px] tracking-[0.05em] text-[#7d85b8]"
          >
            {BLOG_HERO.support}
          </p>

          <MediaSlot
            label={BLOG_HERO.mediaLabel}
            ratio="21/8"
            rounded={22}
            priority
            className="mt-[clamp(28px,4vw,44px)] w-full max-w-[980px] border border-[rgba(160,178,255,0.22)] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.6)]"
          />
        </PageRail>
      </div>

      <style>{`
        .hero-badge {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 18px 8px 14px;
          border-radius: 999px;
          overflow: hidden;
          font-family: var(--font-inter), sans-serif;
          font-size: 12.5px; font-weight: 600; letter-spacing: 0.16em;
          color: #dfe6ff;
          background: linear-gradient(180deg, rgba(217,228,252,0.12) 0%, rgba(120,143,214,0.08) 100%);
          border: 1px solid rgba(160,178,255,0.42);
          box-shadow:
            0 0 0 1px rgba(37,99,235,0.10),
            0 8px 24px -12px rgba(37,99,235,0.55),
            inset 0 1px 0 rgba(255,255,255,0.14);
          backdrop-filter: blur(6px);
        }
        .hero-badge-dot {
          width: 7px; height: 7px; border-radius: 999px;
          background: #7da0ff;
          box-shadow: 0 0 10px 2px rgba(125,160,255,0.9);
          animation: hero-badge-pulse 2.2s ease-in-out infinite;
        }
        @keyframes hero-badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.55; transform: scale(0.82); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-badge-dot { animation: none; }
        }
      `}</style>
    </HeroDark>
  );
}
