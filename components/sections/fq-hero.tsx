"use client";

import { useRef } from "react";
import { LuSearch } from "react-icons/lu";
import { SiteHeader } from "@/components/site-header";
import { PageRail } from "@/components/ui/page-rail";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { FqHeroMedia } from "@/components/sections/fq-hero-media";
import { registerGsap, useGSAP, heroReveal } from "@/lib/motion";
import { FAQ_HERO, FAQ_CATEGORIES } from "./_faq-data";
import { MONO, useCursorDrift } from "./fq-ui";

registerGsap();

const QUESTION_COUNT = FAQ_CATEGORIES.reduce((n, c) => n + c.questions.length, 0);

export function FqHero({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!);
    },
    { scope },
  );
  useCursorDrift(scope);

  return (
    <section
      ref={scope}
      className="relative flex min-h-[92svh] flex-col overflow-hidden border-b border-[rgba(140,156,220,0.20)]"
    >
      <FqHeroMedia />
      <div className="relative z-50 shrink-0">
        <SiteHeader />
      </div>

      {/* engineered accents — hairline rules, drift targets for Task 8 */}
      <div
        aria-hidden
        data-drift
        className="absolute left-[8%] top-[30%] hidden h-px w-[120px] bg-[rgba(140,156,220,0.20)] min-[900px]:block"
      />
      <div
        aria-hidden
        data-drift
        className="absolute bottom-[22%] right-[10%] hidden h-[120px] w-px bg-[rgba(140,156,220,0.20)] min-[900px]:block"
      />

      <div className="relative z-[2] flex flex-1 flex-col justify-center">
        <PageRail className="max-w-[880px] pb-[clamp(72px,9vw,110px)] pt-[clamp(40px,6vw,72px)] text-center">
          <p data-reveal className={`${MONO} text-[#AAB2E0]`}>
            {FAQ_HERO.eyebrow} · 09 categories · {QUESTION_COUNT} answers indexed
          </p>

          <h1
            data-h1
            className="mx-auto mt-6 max-w-[780px] font-[family-name:var(--font-gotham)] text-[clamp(38px,6.5vw,72px)] font-bold leading-[1.04] tracking-[-0.03em] text-[#EAEEFC] [text-wrap:balance]"
          >
            Clear <span className="text-primary">answers</span> before you start
          </h1>

          <p
            data-reveal
            className="mx-auto mt-5 max-w-[640px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.8vw,18px)] leading-[1.65] text-[#AAB2E0]"
          >
            {FAQ_HERO.sub}
          </p>

          {/* command bar — hairline, mono placeholder, royal caret */}
          <div data-reveal className="mx-auto mt-[clamp(28px,4vw,44px)] w-full max-w-[640px]">
            <label htmlFor="faq-search" className="sr-only">
              Search the FAQ
            </label>
            <div className="flex items-center gap-3 border border-[rgba(140,156,220,0.20)] bg-[rgba(10,15,76,0.25)] px-5 py-4 transition-colors focus-within:border-[rgba(140,156,220,0.45)]">
              <LuSearch aria-hidden className="size-4 shrink-0 text-[#AAB2E0]" strokeWidth={1.5} />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search the index: levels, prices, schedule"
                className="w-full bg-transparent font-mono text-[14px] tracking-[0.02em] text-[#EAEEFC] outline-none [caret-color:#2563EB] placeholder:text-[#5A5F8A]"
              />
              <span className={`${MONO} hidden shrink-0 text-[#5A5F8A] min-[900px]:block`}>
                {QUESTION_COUNT} entries
              </span>
            </div>
          </div>

          <p
            data-reveal
            className="mx-auto mt-5 max-w-[620px] font-[family-name:var(--font-inter)] text-[14px] leading-[1.65] text-[#5A5F8A]"
          >
            {FAQ_HERO.body}
          </p>

          <div data-reveal className="mt-[38px] flex flex-wrap justify-center gap-3.5">
            <MagneticButton variant="primary">{FAQ_HERO.ctas[0]}</MagneticButton>
            <MagneticButton variant="ghost" dark>
              {FAQ_HERO.ctas[1]}
            </MagneticButton>
          </div>
        </PageRail>
      </div>
    </section>
  );
}
