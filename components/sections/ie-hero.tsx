"use client";

import { useRef, useState } from "react";
import { HeroDark } from "@/components/hero-dark";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { CountUp } from "@/components/patterns/count-up";
import { BridgeLine } from "@/components/patterns/bridge-line";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { INTENSIVE_SNAPSHOT } from "@/components/sections/_intensive-data";

/* ============================================================
   Intensive Adults — Hero. Navy starfield, caret headline (reveals on
   mount, like every other Bridgeway hero), blur-word subtitle, snapshot
   chips, CTAs. Phase 1: count-up chips render as static (reveal-safe);
   Phase 2 adds the count-up animation.
   ============================================================ */

export function IeHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  return (
    <HeroDark minHeight={720} bottomRounded>
      <PageRail
        ref={scope}
        className="flex flex-col items-center pt-[clamp(48px,7vw,96px)] pb-[clamp(40px,6vw,72px)] text-center"
      >
        <span className="hero-badge">
          <span className="hero-badge-dot" />
          INTENSIVE ENGLISH · ADULTS
        </span>

        <HedCursorEntry
          className="mt-[clamp(26px,4vw,40px)] max-w-[900px]"
          as="h1"
          align="center"
          tone="dark"
          immediate
          lead="Real momentum"
          accent="in five weeks."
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
            An intensive English course for adults who want the language active almost
            every day — inside a structure that keeps the pace clear, not chaotic.
          </ScrollReveal>
        </div>

        {/* snapshot chips */}
        <ul className="mt-[clamp(30px,4vw,44px)] m-0 flex flex-wrap items-center justify-center gap-2.5 p-0">
          {INTENSIVE_SNAPSHOT.map((chip) => (
            <li
              key={chip.label}
              className="ie-stat inline-flex items-center gap-2 rounded-full border border-[rgba(160,178,255,0.32)] bg-[rgba(217,228,252,0.08)] px-4 py-2 backdrop-blur-sm"
            >
              <chip.icon className="size-[15px] text-[#7da0ff]" aria-hidden />
              <CountUp
                value={chip.value}
                className="font-[family-name:var(--font-gotham)] text-[15px] font-bold text-[#eaeefc]"
              />
              <span className="font-[family-name:var(--font-inter)] text-[12.5px] text-[#9aa0d8]">
                {chip.label}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-[family-name:var(--font-inter)] text-[13px] text-[#7d85b8]">
          pay in 2 instalments
        </p>

        <div className="mt-[clamp(30px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5">
          <MagneticButton variant="primary">Enroll Now</MagneticButton>
          <Button variant="ghost" dark>
            Take Free Level Test
          </Button>
        </div>

        {/* bridge starts here — the arc/swoosh */}
        <BridgeLine
          shape="arc"
          on="dark"
          className="mt-[clamp(32px,4vw,52px)] h-[56px] w-full max-w-[760px]"
        />

        {/* hero showcase image */}
        <MediaSlot
          label="Hero — adult learner in a live class"
          ratio="21/8"
          tone="blue"
          rounded={22}
          priority
          className="mt-[clamp(28px,4vw,44px)] w-full max-w-[980px] border border-[rgba(160,178,255,0.22)] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.6)]"
        />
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
