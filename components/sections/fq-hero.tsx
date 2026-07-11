"use client";

import { useRef } from "react";
import { LuSearch } from "react-icons/lu";
import { HeroDark } from "@/components/hero-dark";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Eyebrow } from "@/components/ui/eyebrow";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { registerGsap, useGSAP, heroReveal } from "@/lib/motion";
import { FAQ_HERO, FAQ_CATEGORIES } from "./_faq-data";
import { LABEL } from "./fq-ui";

registerGsap();

const QUESTION_COUNT = FAQ_CATEGORIES.reduce((n, c) => n + c.questions.length, 0);

export function FqHero({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!, { h1: false });
    },
    { scope },
  );

  return (
    <HeroDark id="faq-hero" minHeight={680} bottomRounded>
      <div
        ref={scope}
        className="mx-auto flex w-full max-w-[1000px] flex-col items-center px-[clamp(20px,5vw,80px)] pb-[clamp(80px,10vw,120px)] pt-[clamp(64px,9vw,110px)] text-center"
      >
        <div data-reveal>
          <Eyebrow dark>
            {FAQ_HERO.eyebrow} · {QUESTION_COUNT} answers indexed
          </Eyebrow>
        </div>

        <HedCursorEntry
          className="mt-[30px] max-w-[880px]"
          as="h1"
          align="center"
          tone="dark"
          immediate
          lead="Clear answers"
          accent="before you start"
          size="clamp(40px, 7vw, 76px)"
          style={{ lineHeight: 1.02, letterSpacing: "-0.03em", textWrap: "balance" }}
        />

        <div className="mt-[26px] max-w-[640px]">
          <ScrollReveal
            as="div"
            baseOpacity={0.1}
            enableBlur
            baseRotation={3}
            blurStrength={4}
            size="clamp(16px, 2vw, 19px)"
            color="#aab2e0"
            textClassName="!font-normal !leading-[1.6] text-center"
          >
            {FAQ_HERO.sub}
          </ScrollReveal>
        </div>

        {/* command bar — house pill (ghost-dark button skin) */}
        <div data-reveal className="mt-[clamp(28px,4vw,40px)] w-full max-w-[620px]">
          <label htmlFor="faq-search" className="sr-only">
            Search the FAQ
          </label>
          <div className="flex h-[54px] items-center gap-3 rounded-full border border-[rgba(197,200,236,0.45)] bg-[rgba(217,228,252,0.1)] px-6 backdrop-blur-sm transition-colors focus-within:border-[#7da0ff] focus-within:ring-2 focus-within:ring-[rgba(37,99,235,0.55)]">
            <LuSearch aria-hidden className="size-4 shrink-0 text-[#9aa0d8]" strokeWidth={2} />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search: levels, prices, schedule"
              className="w-full bg-transparent font-[family-name:var(--font-inter)] text-[15px] text-[#f3f6ff] outline-none [caret-color:#2563eb] placeholder:text-[#9aa0d8]"
            />
            <span
              className={`${LABEL} hidden shrink-0 text-[#9aa0d8] tabular-nums min-[900px]:block`}
            >
              {QUESTION_COUNT} entries
            </span>
          </div>
        </div>

        <p
          data-reveal
          className="mx-auto mt-5 max-w-[620px] font-[family-name:var(--font-inter)] text-[14px] leading-[1.65] text-[#9aa0d8]"
        >
          {FAQ_HERO.body}
        </p>

        <div
          data-reveal
          className="mt-[clamp(32px,4vw,42px)] flex flex-wrap justify-center gap-3.5"
        >
          <MagneticButton variant="primary">{FAQ_HERO.ctas[0]}</MagneticButton>
          <MagneticButton variant="ghost" dark>
            {FAQ_HERO.ctas[1]}
          </MagneticButton>
        </div>
      </div>
    </HeroDark>
  );
}
