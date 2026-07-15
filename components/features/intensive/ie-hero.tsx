"use client";

import { useRef, useState } from "react";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { Button } from "@/components/core/button";
import { MagneticButton } from "@/components/core/magnetic-button";
import {
  FloatingStatChips,
  type FloatPlacement,
} from "@/components/core/floating-stat-chips";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import {
  getIntensiveContent,
  getIntensiveSnapshot,
} from "@/components/features/intensive/_intensive-data";
import type { PageSegment } from "@/lib/page-segment";

/** Scattered hero positions — organic, avoids the headline column. */
const IE_FLOAT_PLACEMENTS: FloatPlacement[] = [
  {
    placement: "top-[10%] left-[3%] min-[1200px]:left-[6%]",
    rotate: "-rotate-[4deg]",
    depth: 0.42,
    hideMobile: true,
  },
  {
    placement: "top-[7%] right-[2%] min-[1200px]:right-[5%]",
    rotate: "rotate-[3deg]",
    depth: 0.88,
  },
  {
    placement: "top-[36%] left-[1%] min-[1200px]:left-[3%]",
    rotate: "rotate-[2deg]",
    depth: 0.58,
    hideMobile: true,
  },
  {
    placement: "top-[30%] right-[1%] min-[1200px]:right-[4%]",
    rotate: "-rotate-[3deg]",
    depth: 0.72,
  },
  {
    placement: "bottom-[26%] left-[5%] min-[1200px]:left-[9%]",
    rotate: "rotate-[5deg]",
    depth: 0.95,
  },
];

/* ============================================================
   Intensive Adults — Hero. Navy starfield, caret headline (reveals on
   mount, like every other Bridgeway hero), blur-word subtitle, snapshot
   chips, CTAs. Phase 1: count-up chips render as static (reveal-safe);
   Phase 2 adds the count-up animation.
   ============================================================ */

export function IeHero({ segment = "adults" }: { segment?: PageSegment }) {
  const hero = getIntensiveContent(segment).hero;
  const snapshot = getIntensiveSnapshot(segment);
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  return (
    <HeroDark minHeight={720} bottomRounded>
      <div className="relative flex-1 w-full">
        <FloatingStatChips
          chips={snapshot}
          placements={IE_FLOAT_PLACEMENTS}
        />

        <PageRail
          ref={scope}
          className="relative z-[2] flex flex-col items-center pt-[clamp(48px,7vw,96px)] pb-[clamp(40px,6vw,72px)] text-center"
        >
        <span className="hero-badge">
          <span className="hero-badge-dot" />
          {hero.badge}
        </span>

        <HedCursorEntry
          className="mt-[clamp(26px,4vw,40px)] max-w-[900px]"
          as="h1"
          align="center"
          tone="dark"
          immediate
          lead={hero.lead}
          accent={hero.accent}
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
            {hero.sub}
          </ScrollReveal>
        </div>

        <p className="mt-[clamp(30px,4vw,44px)] font-[family-name:var(--font-inter)] text-[13px] text-[#7d85b8]">
          pay in 2 instalments
        </p>

        <div className="mt-[clamp(22px,3vw,32px)] flex flex-wrap items-center justify-center gap-3.5">
          <MagneticButton variant="primary">Enroll Now</MagneticButton>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Take Free Level Test
          </Button>
        </div>

        {/* hero showcase image */}
        <MediaSlot
          label={hero.mediaLabel}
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
