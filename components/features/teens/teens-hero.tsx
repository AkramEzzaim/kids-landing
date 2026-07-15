"use client";

import Link from "next/link";
import { useRef } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { TEENS_PATHS } from "@/components/features/teens/_teens-data";
import { TeensHeroBadge } from "@/components/features/teens/teens-ui";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { useGSAP, heroReveal } from "@/lib/motion";

export function TeensHero() {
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
        className="flex flex-col items-center pt-[clamp(48px,6vw,88px)] pb-[clamp(32px,4vw,56px)] text-center"
      >
        <TeensHeroBadge>TEENS ENGLISH</TeensHeroBadge>

        <HedCursorEntry
          className="ag-hero-title mt-[clamp(28px,4vw,40px)] max-w-[880px]"
          as="h1"
          align="center"
          tone="dark"
          immediate
          lead="English they can"
          accent="actually use."
          size="clamp(40px, 6.8vw, 76px)"
          style={{ lineHeight: 1.08, letterSpacing: "-0.03em", textWrap: "balance" }}
        />

        <p
          data-reveal
          className="mx-auto mt-[clamp(20px,2.6vw,28px)] max-w-[620px] text-[clamp(17px,1.8vw,20px)] leading-[1.6] text-[#aab2e0]"
        >
          Stronger speaking, more confidence, and a clearer path from passive knowledge to real communication.
        </p>

        <p
          data-reveal
          className="mx-auto mt-4 max-w-[640px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[#8f97c8]"
        >
          Many teens study English for years without feeling ready to use it. Bridgeway fixes level fit, live teaching, and structured progression from the start.
        </p>

        <div
          data-reveal
          className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5"
        >
          <Button variant="primary">Get Started</Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Test Your Level
          </Button>
        </div>

        <p
          data-reveal
          className="mt-[clamp(20px,2.5vw,26px)] text-[13.5px] tracking-[0.05em] text-[#7d85b8]"
        >
          Better speaking · better confidence · better structure
        </p>

        <div
          data-reveal
          className="mt-[clamp(40px,5vw,56px)] grid w-full max-w-[1040px] gap-4 text-left min-[900px]:grid-cols-3"
        >
          {TEENS_PATHS.map((path) => (
            <Link
              key={path.title}
              href={path.href}
              className={`group relative flex flex-col gap-3 overflow-hidden rounded-[var(--radius-card)] border p-[clamp(20px,2.4vw,26px)] transition-colors duration-300 ${
                path.featured
                  ? "border-[rgba(160,178,255,0.45)] bg-[linear-gradient(160deg,rgba(37,99,235,0.28)_0%,rgba(13,22,90,0.55)_100%)] shadow-[0_20px_50px_-24px_rgba(37,99,235,0.55)]"
                  : "border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.06)] hover:border-[rgba(160,178,255,0.32)] hover:bg-[rgba(255,255,255,0.09)]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(16px,1.6vw,19px)] font-bold leading-snug text-[#eef2ff]">
                  {path.title}
                </h2>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.08)] text-[#b4c4ff] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <LuArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
              <p className="m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[#9aa0d8]">
                {path.specs}
              </p>
              {path.note ? (
                <p className="m-0 font-[family-name:var(--font-inter)] text-[12.5px] leading-[1.5] text-[#7d85b8]">
                  {path.note}
                </p>
              ) : null}
            </Link>
          ))}
        </div>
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
