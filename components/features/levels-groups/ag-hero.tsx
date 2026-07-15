"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { useGSAP, heroReveal } from "@/lib/motion";
import type { PageSegment } from "@/lib/page-segment";
import { getLevelsGroupsContent } from "@/components/features/levels-groups/_levels-groups-data";

export function AgHero({ segment = "adults" }: { segment?: PageSegment }) {
  const hero = getLevelsGroupsContent(segment).hero;
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!, { h1: false });
    },
    { scope },
  );

  return (
    <HeroDark fullViewport bottomRounded>
      <PageRail
        ref={scope}
        className="flex flex-col items-center pt-[clamp(48px,6vw,88px)] pb-[clamp(24px,4vw,48px)] text-center"
      >
        <span data-reveal className="hero-badge">
          <span className="hero-badge-dot" />
          {hero.badge}
        </span>

        <HedCursorEntry
          className="ag-hero-title mt-[clamp(28px,4vw,40px)] max-w-[880px]"
          as="h1"
          align="center"
          tone="dark"
          immediate
          lead={hero.lead}
          accent={hero.accent}
          size="clamp(40px, 6.8vw, 76px)"
          style={{ lineHeight: 1.08, letterSpacing: "-0.03em", textWrap: "balance" }}
        />

        <p
          data-reveal
          className="mx-auto mt-[clamp(24px,3vw,32px)] max-w-[600px] text-[clamp(17px,1.8vw,20px)] leading-[1.6] text-[#aab2e0]"
        >
          {hero.sub}
        </p>

        <div
          data-reveal
          className="mt-[clamp(36px,4vw,48px)] flex flex-wrap justify-center gap-3.5"
        >
          <Button variant="primary">
            Enroll Now
          </Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Take Free Level Test
          </Button>
        </div>

        <p
          data-reveal
          className="mt-[clamp(22px,2.5vw,28px)] text-[13.5px] tracking-[0.05em] text-[#7d85b8]"
        >
          {hero.support}
        </p>
      </PageRail>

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
          background:
            linear-gradient(180deg, rgba(217,228,252,0.12) 0%, rgba(120,143,214,0.08) 100%);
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
        .hero-badge::after {
          content: "";
          position: absolute;
          top: 0; left: -130%;
          width: 60%; height: 100%;
          background: linear-gradient(
            100deg,
            transparent 0%,
            rgba(255,255,255,0.0) 30%,
            rgba(255,255,255,0.38) 50%,
            rgba(255,255,255,0.0) 70%,
            transparent 100%
          );
          transform: skewX(-18deg);
          animation: hero-badge-sheen 3.6s ease-in-out infinite;
        }
        @keyframes hero-badge-sheen {
          0%   { left: -130%; }
          55%  { left: 130%; }
          100% { left: 130%; }
        }
        @keyframes hero-badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.55; transform: scale(0.82); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-badge::after, .hero-badge-dot { animation: none; }
        }
        .ag-hero-title { margin-bottom: 0; }
      `}</style>
    </HeroDark>
  );
}
