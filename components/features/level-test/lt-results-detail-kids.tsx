"use client";

import Link from "next/link";
import Image from "next/image";
import { PlayfulStar, SpaceStarfield, KidsStarShineStyles } from "@/components/features/kids-shared/kids-space-decor";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { useScrollReveal } from "@/lib/motion";
import { LT_COPY, LT_LEVEL_KIDS_MEANINGS } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import type { CEFRLevel, LtRecommendation } from "./_lt-types";

function KidsTile({
  emoji,
  label,
  value,
}: {
  emoji: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-[20px] border-[3px] border-[#dbeafe] bg-white p-3.5 shadow-[0_5px_0_#bfdbfe] transition-transform duration-200 hover:-translate-y-0.5 min-[480px]:rounded-[22px] min-[480px]:p-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#eef3ff] text-[20px] min-[480px]:size-11 min-[480px]:text-[22px]" aria-hidden>
        {emoji}
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="font-[family-name:var(--font-gotham)] text-[10px] font-bold uppercase tracking-[0.14em] text-primary min-[480px]:text-[11px]">
          {label}
        </p>
        <p className="mt-1 break-words font-[family-name:var(--font-inter)] text-[14px] font-semibold leading-[1.45] text-navy min-[480px]:text-[15px]">
          {value}
        </p>
      </div>
    </div>
  );
}

export function LtResultsDetailKids({
  level,
  rec,
  courseHref,
}: {
  level: CEFRLevel;
  rec: LtRecommendation;
  courseHref: string;
}) {
  const copy = LT_COPY.kidsDetail;
  const meaning = LT_LEVEL_KIDS_MEANINGS[level];
  const sectionRef = useScrollReveal<HTMLElement>({ start: LT_MOBILE.scrollRevealStart });

  const tiles = [
    { ...copy.tiles.path, value: rec.path },
    { ...copy.tiles.level, value: rec.recommendedLevel },
    { ...copy.tiles.why, value: rec.why },
    { ...copy.tiles.helps, value: rec.helps },
    { ...copy.tiles.action, value: rec.action },
  ];

  return (
    <section
      id="lt-results-detail"
      ref={sectionRef}
      className={`${LT_MOBILE.sectionCenter} overflow-x-hidden bg-[linear-gradient(180deg,#eef7ff_0%,#dbeafe_55%,#e0f2fe_100%)] py-[clamp(48px,8vw,96px)] text-navy`}
    >
      <div className="pointer-events-none absolute inset-0">
        <KidsStarShineStyles />
        <SpaceStarfield density={0.85} sparkles shine palette="blue" />
        <PlayfulStar className="absolute left-[6%] top-[10%] size-6 text-[#fde047] opacity-80" />
        <PlayfulStar className="absolute right-[8%] top-[16%] size-5 text-[#93c5fd] opacity-70 [animation-delay:0.5s]" />
        <PlayfulStar className="absolute bottom-[18%] left-[10%] size-7 text-[#bfdbfe] opacity-60 [animation-delay:1s]" />
      </div>

      <PageRail className="relative z-[1]">
        <div data-reveal className="mx-auto max-w-[640px] text-center">
          <p className="font-[family-name:var(--font-inter)] text-[14px] font-bold uppercase tracking-[0.18em] text-primary">
            Level {level}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(32px,5vw,48px)] font-bold leading-[1.05] tracking-[-0.03em] text-navy">
            {copy.meaningLead}{" "}
            <span className="text-primary">{copy.meaningAccent}</span>
          </h2>
        </div>

        <div className="mt-[clamp(28px,5vw,56px)] grid grid-cols-1 gap-5 min-[960px]:grid-cols-2 min-[960px]:gap-8">
          <div
            data-reveal
            className={`relative rounded-[28px] border-[4px] border-white bg-white p-[clamp(20px,4vw,36px)] shadow-[0_12px_0_#bfdbfe,0_28px_60px_-32px_rgba(37,99,235,0.35)] min-[960px]:rounded-[32px] ${LT_MOBILE.cardFlat} max-[959px]:-rotate-1 min-[960px]:rotate-[-1deg]`}
          >
            <span className="absolute left-3 top-2 text-[clamp(32px,8vw,56px)] min-[960px]:-left-2 min-[960px]:-top-4" aria-hidden>
              🌟
            </span>
            <div className="pointer-events-none absolute bottom-3 right-3 w-16 opacity-80 min-[960px]:-bottom-4 min-[960px]:-right-2 min-[960px]:w-[clamp(72px,14vw,108px)] min-[960px]:opacity-90">
              <Image
                src="/small-astronaut.png"
                alt=""
                width={108}
                height={108}
                className="h-auto w-full drop-shadow-[0_12px_24px_rgba(37,99,235,0.35)]"
              />
            </div>

            <div className="relative z-[1] pr-14 min-[960px]:pr-0">
              <p className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-[#eef3ff] px-3 py-1.5 font-[family-name:var(--font-gotham)] text-[12px] font-bold uppercase tracking-[0.12em] text-primary min-[480px]:px-4 min-[480px]:text-[13px]">
                <span aria-hidden>🛸</span> Your level badge
              </p>
              <p className="mt-4 font-[family-name:var(--font-gotham)] text-[clamp(22px,6vw,34px)] font-bold leading-[1.12] text-navy min-[960px]:mt-5">
                {level} means you are building something awesome.
              </p>
              <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.8vw,18px)] leading-[1.6] text-[var(--color-text-muted)]">
                {meaning}
              </p>
              <p className="mt-6 rounded-[18px] border-[3px] border-dashed border-[#93c5fd] bg-[#f0f7ff] px-4 py-3 font-[family-name:var(--font-inter)] text-[14px] font-medium leading-[1.55] text-primary">
                {copy.meaningFooter}
              </p>
            </div>
          </div>

          <div
            data-reveal
            className={`relative rounded-[28px] border-[4px] border-[#93c5fd] bg-[linear-gradient(180deg,#ffffff_0%,#f0f7ff_100%)] p-[clamp(20px,4vw,36px)] shadow-[0_12px_0_#93c5fd,0_28px_60px_-32px_rgba(37,99,235,0.3)] min-[960px]:rounded-[32px] ${LT_MOBILE.cardFlat} max-[959px]:rotate-1 min-[960px]:rotate-[1deg]`}
          >
            <p className="font-[family-name:var(--font-gotham)] text-[clamp(24px,6.5vw,38px)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
              {copy.recLead}{" "}
              <span className="text-primary">{copy.recAccent}</span>{" "}
              <span aria-hidden>🚀</span>
            </p>
            <p className="mt-2 font-[family-name:var(--font-inter)] text-[15px] font-medium text-[var(--color-text-muted)]">
              {copy.recSub}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              {tiles.map((tile) => (
                <KidsTile key={tile.label} emoji={tile.emoji} label={tile.label} value={tile.value} />
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Button
                variant="primary"
                href={courseHref}
                className="w-full !rounded-2xl !border-[3px] !border-[#1d4ed8] !px-6 !py-4 !font-[family-name:var(--font-gotham)] !text-[16px] !font-bold !shadow-[0_5px_0_#1e40af] active:!translate-y-0.5"
              >
                {copy.viewCourse}
              </Button>
              <Button variant="ghost" href="#" className="w-full justify-center">
                {copy.exploreMore}
              </Button>
            </div>
          </div>
        </div>
      </PageRail>
    </section>
  );
}

export function LtResultsWhyKids() {
  const copy = LT_COPY.kidsWhy;
  const sectionRef = useScrollReveal<HTMLElement>({ start: LT_MOBILE.scrollRevealStart });

  return (
    <section
      ref={sectionRef}
      className={`${LT_MOBILE.sectionCenter} overflow-hidden bg-[linear-gradient(180deg,#1e40af_0%,#1e3a8a_100%)] py-[clamp(56px,8vw,80px)] text-white`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <KidsStarShineStyles />
        <SpaceStarfield density={0.6} palette="blue" />
      </div>
      <PageRail className="relative z-[1]">
        <div data-reveal className="mx-auto max-w-[640px] text-center">
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(30px,4.5vw,44px)] font-bold leading-[1.06]">
            {copy.lead}{" "}
            <span className="text-[#bfdbfe]">{copy.accent}</span>
          </h2>
          <p className="mt-3 font-[family-name:var(--font-inter)] text-[16px] text-[#cbd5f5]">
            {copy.sub}
          </p>
        </div>

        <ul
          data-reveal
          className="mx-auto mt-10 grid max-w-[720px] list-none grid-cols-1 gap-4 p-0 min-[600px]:grid-cols-2"
        >
          {copy.bullets.map((item) => (
            <li
              key={item.text}
              className="flex items-center gap-4 rounded-[24px] border-[3px] border-white/25 bg-white/10 px-5 py-4 backdrop-blur-sm"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-white/15 text-[26px]" aria-hidden>
                {item.emoji}
              </span>
              <span className="font-[family-name:var(--font-gotham)] text-[18px] font-bold">{item.text}</span>
            </li>
          ))}
        </ul>
      </PageRail>
    </section>
  );
}

export function LtResultsFinalKids({
  courseHref,
  onRetake,
}: {
  courseHref: string;
  onRetake: () => void;
}) {
  const copy = LT_COPY.kidsFinal;
  const sectionRef = useScrollReveal<HTMLElement>({ start: LT_MOBILE.scrollRevealStart });

  return (
    <section
      ref={sectionRef}
      className={`${LT_MOBILE.sectionCenter} overflow-hidden bg-[linear-gradient(165deg,#172554_0%,#1e3a8a_100%)] py-[clamp(72px,10vw,100px)] text-white`}
    >
      <div className="pointer-events-none absolute inset-0">
        <KidsStarShineStyles />
        <SpaceStarfield density={0.7} sparkles palette="blue" />
      </div>
      <PageRail className="relative z-[1] flex flex-col items-center text-center">
        <h2
          data-reveal
          className="font-[family-name:var(--font-gotham)] text-[clamp(36px,6vw,56px)] font-bold leading-[1.04] tracking-[-0.03em]"
        >
          {copy.lead}{" "}
          <span className="text-[#93c5fd]">{copy.accent}</span>{" "}
          <span aria-hidden>🛸</span>
        </h2>
        <p
          data-reveal
          className="mt-4 max-w-[38ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.6] text-[#cbd5f5]"
        >
          {copy.sub}
        </p>

        <div data-reveal className={`mt-8 flex w-full max-w-[420px] flex-col gap-3 ${LT_MOBILE.ctaStack}`}>
          <Button
            variant="primary"
            href={courseHref}
            className="w-full !rounded-2xl !border-[3px] !border-[#1d4ed8] !px-6 !py-4 !font-[family-name:var(--font-gotham)] !text-[16px] !font-bold !shadow-[0_5px_0_#1e40af] active:!translate-y-0.5"
          >
            {copy.viewCourse}
          </Button>
          <Button variant="ghost" dark onClick={onRetake} className="w-full">
            {copy.retake}
          </Button>
        </div>

        <p data-reveal className="mt-8">
          <Link
            href="/"
            className="font-[family-name:var(--font-inter)] text-[14px] text-[#9aa0d8] underline-offset-2 hover:text-white hover:underline"
          >
            Back to Home
          </Link>
        </p>
      </PageRail>
    </section>
  );
}
