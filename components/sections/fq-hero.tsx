"use client";

import { useRef, useState } from "react";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { Eyebrow } from "@/components/core/eyebrow";
import { MagneticButton } from "@/components/core/magnetic-button";
import { registerGsap, useGSAP, heroReveal } from "@/lib/motion";
import { FAQ_HERO, FAQ_CATEGORIES } from "./_faq-data";
import { FqSearchDropdown } from "./fq-search-dropdown";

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
  const searchRef = useRef<HTMLInputElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);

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

        <p
          data-reveal
          className="mx-auto mt-[26px] max-w-[640px] font-[family-name:var(--font-inter)] text-[clamp(16px,2vw,19px)] leading-[1.6] text-[#aab2e0]"
        >
          {FAQ_HERO.sub}
        </p>

        <div data-reveal className="relative z-[70] mt-[clamp(28px,4vw,40px)] w-full max-w-[620px]">
          <label htmlFor="faq-search" className="sr-only">
            Search the FAQ
          </label>
          <FqSearchDropdown
            query={query}
            onQueryChange={onQueryChange}
            inputRef={searchRef}
            entryCount={QUESTION_COUNT}
            onOpenChange={setSearchOpen}
          />
        </div>

        <p
          data-reveal
          className={`mx-auto mt-5 max-w-[620px] font-[family-name:var(--font-inter)] text-[14px] leading-[1.65] text-[#9aa0d8] transition-opacity duration-200 ${
            searchOpen ? "pointer-events-none opacity-30" : "opacity-100"
          }`}
        >
          {FAQ_HERO.body}
        </p>

        <div
          data-reveal
          className={`mt-[clamp(32px,4vw,42px)] flex flex-wrap justify-center gap-3.5 transition-opacity duration-200 ${
            searchOpen ? "pointer-events-none opacity-30" : "opacity-100"
          }`}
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
