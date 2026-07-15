"use client";

import { useCallback } from "react";
import Link from "next/link";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { useScrollReveal } from "@/lib/motion";
import { LT_COPY } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import { getRecommendation } from "./_lt-scoring";
import {
  LtResultsDetailKids,
  LtResultsFinalKids,
  LtResultsWhyKids,
} from "./lt-results-detail-kids";
import { LtResultsDetailAdults } from "./lt-results-detail-adults";
import { LtResultsHero } from "./lt-results-hero";
import type { CEFRLevel, LtAudience } from "./_lt-types";

export function LtResults({
  level,
  audience,
  skippedEmail,
  firstName,
  onRetake,
}: {
  level: CEFRLevel;
  audience: LtAudience;
  skippedEmail?: boolean;
  firstName?: string;
  onRetake: () => void;
}) {
  const copy = LT_COPY.results;
  const rec = getRecommendation(audience, level);
  const isKids = audience === "kids";
  const whyRef = useScrollReveal<HTMLElement>({ start: LT_MOBILE.scrollRevealStart });
  const finalRef = useScrollReveal<HTMLElement>({ start: LT_MOBILE.scrollRevealStart });

  const scrollToDetails = useCallback(() => {
    document.getElementById("lt-results-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  if (isKids) {
    return (
      <>
        <LtResultsHero
          level={level}
          audience={audience}
          firstName={firstName}
          skippedEmail={skippedEmail}
          courseHref={rec.href}
          onScrollToDetails={scrollToDetails}
          onTryAnother={onRetake}
        />
        <LtResultsDetailKids level={level} rec={rec} courseHref={rec.href} />
        <LtResultsWhyKids />
        <LtResultsFinalKids courseHref={rec.href} onRetake={onRetake} />
      </>
    );
  }

  return (
    <>
      <LtResultsHero
        level={level}
        audience={audience}
        firstName={firstName}
        skippedEmail={skippedEmail}
        courseHref={rec.href}
        onScrollToDetails={scrollToDetails}
        onTryAnother={onRetake}
      />

      <LtResultsDetailAdults
        level={level}
        rec={rec}
        courseHref={rec.href}
        onRetake={onRetake}
      />

      <section
        ref={whyRef}
        className={`${LT_MOBILE.sectionCenter} bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] text-navy`}
      >
        <PageRail>
          <HedCursorEntry as="h2" lead={copy.whyLead} accent={copy.whyAccent} size="clamp(28px, 3.8vw, 40px)" />
          <p data-reveal className="mt-4 max-w-[56ch] font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-[var(--color-text-muted)]">
            {copy.whySub}
          </p>
          <ul data-reveal className="mt-8 grid list-none grid-cols-1 gap-3 p-0 min-[700px]:grid-cols-2">
            {copy.whyBullets.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[14px] border border-[rgba(10,15,76,0.08)] bg-white/70 px-4 py-3 font-[family-name:var(--font-inter)] text-[14px] text-navy before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
              >
                {item}
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-8 max-w-[60ch] font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-navy">
            {copy.whyClose}
          </p>
        </PageRail>
      </section>

      <section
        ref={finalRef}
        className={`${LT_MOBILE.sectionCenter} bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] text-white`}
      >
        <DarkBandStars density={0.85} />
        <PageRail className="relative z-[1] flex flex-col items-center text-center">
          <HedCursorEntry
            as="h2"
            align="center"
            tone="dark"
            lead={copy.finalLead}
            accent={copy.finalAccent}
            size="clamp(32px, 5vw, 56px)"
          />
          <p data-reveal className="mx-auto mt-5 max-w-[56ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[#aab2e0]">
            {copy.finalSub}
          </p>
          <div data-reveal className={`mt-8 flex w-full max-w-[420px] flex-col gap-3 ${LT_MOBILE.ctaStack}`}>
            <Button variant="primary" href={rec.href} className="w-full min-[640px]:w-auto">
              {copy.viewCourse}
            </Button>
            <Button variant="ghost" dark href="#" className="w-full min-[640px]:w-auto">
              {copy.getStarted}
            </Button>
            <Button variant="ghost" dark onClick={onRetake} className="w-full min-[640px]:w-auto">
              {copy.retake}
            </Button>
          </div>
          <p data-reveal className="mt-6 text-[13px] tracking-[0.04em] text-[#7d85b8]">
            {copy.support}
          </p>
          <p data-reveal className="mt-8">
            <Link href="/" className="font-[family-name:var(--font-inter)] text-[14px] text-[#9aa0d8] underline-offset-2 hover:text-white hover:underline">
              Back to Home
            </Link>
          </p>
        </PageRail>
      </section>
    </>
  );
}
