"use client";

import { useCallback } from "react";
import Link from "next/link";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";
import { LT_COPY } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import { getLevelMeaning, getRecommendation } from "./_lt-scoring";
import {
  LtResultsDetailKids,
  LtResultsFinalKids,
  LtResultsWhyKids,
} from "./lt-results-detail-kids";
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
  const meaning = getLevelMeaning(level);
  const isKids = audience === "kids";
  const detailRef = useScrollReveal<HTMLElement>();
  const whyRef = useScrollReveal<HTMLElement>();
  const finalRef = useScrollReveal<HTMLElement>();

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
      />

      <section
        id="lt-results-detail"
        ref={detailRef}
        className="rounded-[var(--radius-section)] bg-[var(--color-bg)] py-[clamp(56px,8vw,120px)] text-navy"
      >
        <PageRail className="grid grid-cols-1 gap-[clamp(32px,5vw,64px)] min-[900px]:grid-cols-2">
          <div>
            <HedCursorEntry
              as="h2"
              lead={copy.meaningLead}
              accent={copy.meaningAccent}
              size="clamp(28px, 3.8vw, 40px)"
            />
            <p data-reveal className="mt-4 font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-[var(--color-text-muted)]">
              {copy.meaningSub}
            </p>
            <p data-reveal className="mt-6 font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,18px)] leading-[1.65] text-navy">
              {meaning}
            </p>
            <p data-reveal className="mt-6 font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-[var(--color-text-muted)]">
              {copy.meaningClose}
            </p>
          </div>

          <div
            data-reveal
            className="rounded-[22px] border-[3px] border-white bg-white p-[clamp(24px,3vw,32px)] shadow-[0_8px_0_#dbeafe]"
          >
            <HedCursorEntry
              as="h3"
              lead={copy.recLead}
              accent={copy.recAccent}
              size="clamp(24px, 3vw, 32px)"
            />
            <p className="mt-3 font-[family-name:var(--font-inter)] text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
              {copy.recSub}
            </p>
            <dl className="mt-6 flex flex-col gap-4">
              {[
                [copy.cardLabels.path, rec.path],
                [copy.cardLabels.level, rec.recommendedLevel],
                [copy.cardLabels.why, rec.why],
                [copy.cardLabels.helps, rec.helps],
                [copy.cardLabels.action, rec.action],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-[family-name:var(--font-inter)] text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                    {label}
                  </dt>
                  <dd className="mt-1 font-[family-name:var(--font-inter)] text-[15px] leading-[1.55] text-navy">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className={`mt-8 flex flex-col gap-3 min-[640px]:flex-row min-[640px]:flex-wrap ${LT_MOBILE.ctaStack}`}>
              <Button variant="primary" href={rec.href} className="w-full min-[640px]:w-auto">
                {copy.viewCourse}
              </Button>
              <Button variant="ghost" href="#" className="w-full min-[640px]:w-auto">
                {copy.getStarted}
              </Button>
            </div>
          </div>
        </PageRail>
      </section>

      <section
        ref={whyRef}
        className="rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(64px,8vw,96px)] text-navy"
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
        className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white"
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
          <div data-reveal className={`mt-8 flex flex-col gap-3 min-[640px]:flex-row min-[640px]:justify-center ${LT_MOBILE.ctaStack}`}>
            <Button variant="primary" href={rec.href} className="w-full min-[640px]:w-auto">
              {copy.viewCourse}
            </Button>
            <Button variant="ghost" dark href="#" className="w-full min-[640px]:w-auto">
              {copy.getStarted}
            </Button>
          </div>
          <button
            type="button"
            data-reveal
            onClick={onRetake}
            className="mt-6 border-none bg-transparent font-[family-name:var(--font-inter)] text-[14px] font-medium text-[#9aa0d8] underline-offset-2 hover:text-white hover:underline"
          >
            {copy.retake}
          </button>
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
