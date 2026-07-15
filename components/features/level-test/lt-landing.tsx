"use client";

import { useRef, useState } from "react";
import { LuClock, LuSparkles, LuTarget } from "react-icons/lu";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { DarkBandStars } from "@/components/decor/dark-band-stars";
import {
  FloatingTextChips,
  type FloatPlacement,
  type TextChip,
} from "@/components/core/floating-stat-chips";
import { Eyebrow } from "@/components/core/eyebrow";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { useGSAP, heroReveal, useScrollReveal } from "@/lib/motion";
import { LT_COPY } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import { LtMobileChipRow } from "./lt-mobile-chips";
import { refreshLtScrollTriggers } from "./lt-motion";

const LT_FLOAT_CHIPS: TextChip[] = [
  { icon: LuClock, text: "5–10 min" },
  { icon: LuTarget, text: "CEFR-based" },
  { icon: LuSparkles, text: "Free" },
];

const LT_FLOAT_PLACEMENTS: FloatPlacement[] = [
  { placement: "top-[22%] left-[2%] min-[900px]:left-[6%]", rotate: "-rotate-[4deg]", depth: 0.5 },
  { placement: "top-[38%] right-[2%] min-[900px]:right-[8%]", rotate: "rotate-[5deg]", depth: 0.72 },
  { placement: "bottom-[28%] left-[4%] min-[900px]:left-[10%]", rotate: "rotate-[3deg]", depth: 0.6, hideMobile: true },
];

const LT_MOBILE_FLOAT_PLACEMENTS: FloatPlacement[] = [
  { placement: "top-[10%] left-[3%]", rotate: "-rotate-[3deg]", depth: 0.42 },
  { placement: "top-[14%] right-[3%]", rotate: "rotate-[3deg]", depth: 0.52 },
  { placement: "top-[52%] right-[6%]", rotate: "rotate-[2deg]", depth: 0.38 },
];

export function LtLanding({ onStart }: { onStart: () => void }) {
  const heroScope = useRef<HTMLDivElement>(null);
  const [playSub, setPlaySub] = useState(false);
  const tilesRef = useScrollReveal<HTMLElement>({ start: LT_MOBILE.scrollRevealStart });
  const ctaRef = useScrollReveal<HTMLElement>({ start: LT_MOBILE.scrollRevealStart });

  useGSAP(
    () => {
      const tl = heroReveal(heroScope.current!, { h1: false });
      tl.call(() => setPlaySub(true), undefined, 0.28);
      tl.eventCallback("onComplete", refreshLtScrollTriggers);
      refreshLtScrollTriggers();
    },
    { scope: heroScope },
  );

  const copy = LT_COPY;

  return (
    <>
      <HeroDark
        minHeight={0}
        header
        className={`${LT_MOBILE.sectionHero} justify-center`}
      >
        <div className="relative">
          <div className="hidden min-[900px]:block">
            <FloatingTextChips
              chips={LT_FLOAT_CHIPS}
              placements={LT_FLOAT_PLACEMENTS}
              chipClassName="inline-flex items-center gap-2 rounded-full border border-[rgba(160,178,255,0.32)] bg-[rgba(217,228,252,0.1)] px-4 py-2 font-[family-name:var(--font-inter)] text-[12px] font-semibold text-[#dfe6ff] backdrop-blur-[8px]"
            />
          </div>
          <div className="min-[900px]:hidden">
            <FloatingTextChips
              chips={LT_FLOAT_CHIPS}
              placements={LT_MOBILE_FLOAT_PLACEMENTS}
              chipClassName="inline-flex items-center gap-1.5 rounded-full border border-[rgba(160,178,255,0.32)] bg-[rgba(217,228,252,0.1)] px-3 py-1.5 font-[family-name:var(--font-inter)] text-[11px] font-semibold text-[#dfe6ff] backdrop-blur-[8px]"
            />
          </div>
          <div
            ref={heroScope}
            className="relative z-[1] mx-auto flex max-w-[920px] flex-col items-center px-[clamp(16px,4vw,80px)] pb-[clamp(56px,8vw,100px)] pt-[clamp(48px,8vw,110px)] text-center"
          >
            <div data-reveal>
              <Eyebrow dark>{copy.hero.eyebrow}</Eyebrow>
            </div>

            <HedCursorEntry
              className="mt-[30px] max-w-[780px]"
              as="h1"
              align="center"
              tone="dark"
              immediate
              lead={copy.hero.lead}
              accent={copy.hero.accent}
              size="clamp(32px, 8vw, 72px)"
              style={{ lineHeight: 1.04, letterSpacing: "-0.03em", textWrap: "balance" }}
            />

            <div className="mt-[26px] max-w-[520px]">
              <ScrollReveal
                as="div"
                play={playSub}
                baseOpacity={0.1}
                enableBlur
                baseRotation={3}
                blurStrength={4}
                size="clamp(16px, 2vw, 20px)"
                color="#aab2e0"
                textClassName="!font-normal !leading-[1.6] text-center"
              >
                {copy.hero.sub}
              </ScrollReveal>
            </div>

            <div data-reveal className="mt-6 flex w-full max-w-[420px] flex-col items-stretch gap-3 min-[640px]:flex-row min-[640px]:justify-center">
              <Button variant="primary" onClick={onStart} className="w-full min-[640px]:w-auto">
                {copy.hero.cta}
              </Button>
            </div>

            <LtMobileChipRow chips={LT_FLOAT_CHIPS} />

            <p data-reveal className="mt-[22px] text-[13px] tracking-[0.06em] text-[#7d85b8]">
              {copy.hero.support}
            </p>
          </div>
        </div>
      </HeroDark>

      <section
        ref={tilesRef}
        className={`${LT_MOBILE.sectionCenter} bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(56px,8vw,88px)] text-navy`}
      >
        <PageRail>
          <div className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-3">
            {copy.tiles.map((tile, i) => (
              <div
                key={tile.title}
                data-reveal
                className={`relative overflow-hidden rounded-[24px] border-[3px] border-white bg-white p-6 shadow-[0_8px_0_#dbeafe,0_24px_48px_-32px_rgba(37,99,235,0.35)] transition-transform duration-300 hover:-translate-y-1 ${
                  i === 1 ? "min-[700px]:-mt-2" : ""
                }`}
              >
                <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#eef3ff] font-[family-name:var(--font-gotham)] text-[18px] font-bold text-primary">
                  {i + 1}
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.2vw,24px)] font-bold text-navy">
                  {tile.title}
                </h2>
                <p className="mt-2 font-[family-name:var(--font-inter)] text-[15px] leading-[1.55] text-[var(--color-text-muted)]">
                  {tile.body}
                </p>
              </div>
            ))}
          </div>
        </PageRail>
      </section>

      <section
        ref={ctaRef}
        className={`${LT_MOBILE.sectionCenter} bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(72px,10vw,120px)] text-white`}
      >
        <DarkBandStars density={0.85} />
        <PageRail className="relative z-[1] flex flex-col items-center text-center">
          <HedCursorEntry
            as="h2"
            align="center"
            tone="dark"
            lead={copy.mainCta.lead}
            accent={copy.mainCta.accent}
            size="clamp(32px, 5vw, 52px)"
          />
          <p data-reveal className="mx-auto mt-4 max-w-[42ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[#aab2e0]">
            {copy.mainCta.sub}
          </p>
          <div data-reveal className="mt-8 flex w-full max-w-[420px] flex-col items-stretch gap-3 min-[640px]:max-w-none min-[640px]:flex-row min-[640px]:justify-center">
            <Button variant="primary" onClick={onStart} className="w-full min-[640px]:w-auto">
              {copy.mainCta.primary}
            </Button>
            <Button variant="ghost" dark href="#" className="w-full min-[640px]:w-auto">
              {copy.mainCta.secondary}
            </Button>
          </div>
        </PageRail>
      </section>
    </>
  );
}
