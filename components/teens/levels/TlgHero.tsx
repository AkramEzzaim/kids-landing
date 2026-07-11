"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/hero-dark";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import {
  FloatingTextChips,
  type FloatPlacement,
  type TextChip,
} from "@/components/patterns/floating-stat-chips";
import { TLG_SPEC_CHIPS } from "@/components/teens/levels/_teens-levels-data";
import { TEENS_COURSE_CTAS } from "@/components/teens/_teens-data";
import { TeensHeroBadge } from "@/components/teens/teens-ui";
import { Button } from "@/components/ui/button";
import { useGSAP, heroReveal } from "@/lib/motion";

const FLOAT_CHIPS: TextChip[] = TLG_SPEC_CHIPS.map((c) => ({
  icon: c.icon,
  text: c.text,
}));

const FLOAT_PLACEMENTS: FloatPlacement[] = [
  { placement: "top-[18%] left-[2%]", rotate: "-rotate-[3deg]", depth: 0.5, hideMobile: true },
  { placement: "top-[38%] left-[8%]", rotate: "rotate-[2deg]", depth: 0.62 },
  { placement: "bottom-[28%] left-[3%]", rotate: "-rotate-[2deg]", depth: 0.55, hideMobile: true },
  { placement: "top-[26%] right-[2%]", rotate: "rotate-[4deg]", depth: 0.7 },
  { placement: "bottom-[16%] right-[5%]", rotate: "-rotate-[3deg]", depth: 0.85 },
  { placement: "top-[52%] right-[12%]", rotate: "rotate-[2deg]", depth: 0.58, hideMobile: true },
];

export function TlgHero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!, { h1: false });
    },
    { scope },
  );

  const { primary, secondary, primaryHint, secondaryHint } = TEENS_COURSE_CTAS;

  return (
    <HeroDark fullViewport bottomRounded>
      <div className="relative w-full flex-1">
        <FloatingTextChips chips={FLOAT_CHIPS} placements={FLOAT_PLACEMENTS} />

        <PageRail
          ref={scope}
          className="relative z-[2] flex flex-col items-center pt-[clamp(48px,6vw,88px)] pb-[clamp(32px,4vw,56px)] text-center"
        >
          <TeensHeroBadge>Teens English Course</TeensHeroBadge>

          <HedCursorEntry
            className="ag-hero-title mt-[clamp(28px,4vw,40px)] max-w-[920px]"
            as="h1"
            align="center"
            tone="dark"
            immediate
            lead="English that becomes "
            accent="usable."
            size="clamp(40px, 6.8vw, 76px)"
            style={{ lineHeight: 1.08, letterSpacing: "-0.03em", textWrap: "balance" }}
          />

          <p
            data-reveal
            className="mx-auto mt-[clamp(20px,2.6vw,28px)] max-w-[600px] text-[clamp(17px,1.8vw,20px)] leading-[1.6] text-[#aab2e0]"
          >
            Structured groups for stronger speaking, better confidence, and a clearer level path.
          </p>

          <p
            data-reveal
            className="mx-auto mt-4 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[#8f97c8]"
          >
            Main teen course for learners who hesitate when it is time to speak.
          </p>

          <div
            data-reveal
            className="mt-[clamp(32px,4vw,44px)] flex flex-col items-center gap-3"
          >
            <div className="flex flex-wrap justify-center gap-3.5">
              <Button variant="primary">{primary}</Button>
              <Button variant="ghost" dark>
                {secondary}
              </Button>
            </div>
            <p className="m-0 max-w-[640px] font-[family-name:var(--font-inter)] text-[12.5px] leading-[1.55] text-[#7d85b8]">
              <span className="text-[#aab2e0]">{primary}:</span> {primaryHint}
              <span className="mx-2 text-[rgba(255,255,255,0.15)]" aria-hidden>
                ·
              </span>
              <span className="text-[#aab2e0]">{secondary}:</span> {secondaryHint}
            </p>
          </div>

          <p
            data-reveal
            className="mt-[clamp(20px,2.5vw,26px)] text-[13.5px] tracking-[0.05em] text-[#7d85b8]"
          >
            Small groups · level fit · stronger speaking over time
          </p>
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
          font-size: 12.5px; font-weight: 600; letter-spacing: 0.12em;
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
