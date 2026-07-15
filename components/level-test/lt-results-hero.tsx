"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuChevronDown } from "react-icons/lu";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { Eyebrow } from "@/components/core/eyebrow";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import { LT_BANDS } from "./_lt-scoring";
import { LT_COPY, LT_LEVEL_SNIPPETS } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import { LtKidsDecor } from "./lt-kids-decor";
import { useLtFloatLoop, useLtHeroReveal } from "./lt-motion";
import type { CEFRLevel, LtAudience } from "./_lt-types";

registerGsap();

function displayFirstName(name?: string): string | undefined {
  if (!name?.trim()) return undefined;
  const trimmed = name.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function CefrScale({ level, kids }: { level: CEFRLevel; kids?: boolean }) {
  const activeIndex = LT_BANDS.indexOf(level);

  return (
    <div
      data-reveal
      className="mt-5 min-[900px]:mt-6 -mx-[clamp(8px,2vw,16px)] overflow-x-auto px-[clamp(8px,2vw,16px)] pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-[900px]:mx-0 min-[900px]:overflow-visible min-[900px]:px-0"
      aria-label={`CEFR scale, your level is ${level}`}
    >
      <div className="mx-auto flex w-max min-w-full items-end justify-center gap-1.5 min-[380px]:gap-2 min-[500px]:gap-2.5 min-[900px]:w-full">
        {LT_BANDS.map((band, index) => {
          const active = band === level;
          const reached = index <= activeIndex;

          return (
            <div key={band} className="flex flex-col items-center gap-2.5">
              <div
                className={[
                  "flex items-center justify-center rounded-2xl font-[family-name:var(--font-gotham)] font-bold transition-[height,width,background-color,transform,opacity,box-shadow] duration-300",
                  active
                    ? kids
                      ? "size-[clamp(48px,11vw,68px)] border-[3px] border-white bg-white text-[clamp(15px,3.2vw,22px)] text-navy shadow-[0_6px_0_#93c5fd,0_16px_32px_-12px_rgba(37,99,235,0.55)]"
                      : "size-[clamp(44px,11vw,72px)] border-[3px] border-white bg-white text-[clamp(14px,3.2vw,24px)] text-navy shadow-[0_8px_0_rgba(191,219,254,0.45)]"
                    : reached
                      ? "size-[clamp(36px,8.5vw,52px)] border-2 border-white/45 bg-white/22 text-[clamp(10px,2.2vw,14px)] text-white"
                      : "size-[clamp(32px,7.5vw,44px)] border border-white/18 bg-white/10 text-[clamp(9px,2vw,12px)] text-white/50",
                ].join(" ")}
              >
                {band}
              </div>
              {active ? (
                <span className="rounded-full bg-[#2563eb] px-2.5 py-0.5 font-[family-name:var(--font-gotham)] text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_2px_8px_rgba(37,99,235,0.45)]">
                  You
                </span>
              ) : (
                <span className="h-[22px]" aria-hidden />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LevelMedallion({ level }: { level: CEFRLevel }) {
  const badgeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const badge = badgeRef.current;
      if (!badge) return;

      gsap.fromTo(
        badge,
        { scale: 0.82, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.05, ease: "lux", delay: 0.15 },
      );

      gsap.to(badge, {
        y: -8,
        duration: 2.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.2,
      });
    },
    { scope: badgeRef },
  );

  return (
    <div
      ref={badgeRef}
      data-reveal
      className="relative mx-auto size-[clamp(132px,38vw,260px)] will-change-transform"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(147,197,253,0.45),transparent_58%)]" />
      <div className="absolute inset-0 rounded-full border-[5px] border-white/25" />
      <div className="absolute inset-[10px] rounded-full border-[3px] border-[#93c5fd]/50 bg-[rgba(255,255,255,0.1)] shadow-[inset_0_0_40px_rgba(147,197,253,0.2)] backdrop-blur-[6px]" />
      <div className="absolute inset-[22px] flex flex-col items-center justify-center rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.04)_100%)]">
        <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#bfdbfe]">
          CEFR
        </span>
        <span className="font-[family-name:var(--font-gotham)] text-[clamp(64px,14vw,104px)] font-bold leading-[0.92] tracking-[-0.04em] text-white">
          {level}
        </span>
      </div>
    </div>
  );
}

function KidsResultsCtas({
  courseHref,
  onScrollToDetails,
  primaryLabel,
  secondaryLabel,
}: {
  courseHref: string;
  onScrollToDetails: () => void;
  primaryLabel: string;
  secondaryLabel: string;
}) {
  return (
    <div data-reveal className={`mt-7 flex flex-col gap-3 min-[640px]:flex-row min-[640px]:flex-wrap min-[900px]:justify-start ${LT_MOBILE.ctaStack}`}>
      <Link
        href={courseHref}
        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl border-[3px] border-[#1d4ed8] bg-primary px-6 py-3.5 font-[family-name:var(--font-gotham)] text-[15px] font-bold text-white shadow-[0_5px_0_#1e40af] transition-[transform,box-shadow] duration-150 hover:brightness-105 active:translate-y-0.5 active:shadow-[0_2px_0_#1e40af] min-[640px]:w-auto"
      >
        {primaryLabel}
      </Link>
      <button
        type="button"
        onClick={onScrollToDetails}
        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl border-2 border-white/50 bg-white/14 px-6 py-3.5 font-[family-name:var(--font-gotham)] text-[15px] font-bold text-white backdrop-blur-[2px] transition-[background-color,border-color,transform] duration-150 hover:border-white/70 hover:bg-white/22 active:translate-y-0.5 min-[640px]:w-auto"
      >
        {secondaryLabel}
      </button>
    </div>
  );
}

export function LtResultsHero({
  level,
  audience,
  firstName,
  skippedEmail,
  courseHref,
  onScrollToDetails,
  onTryAnother,
}: {
  level: CEFRLevel;
  audience: LtAudience;
  firstName?: string;
  skippedEmail?: boolean;
  courseHref: string;
  onScrollToDetails: () => void;
  onTryAnother: () => void;
}) {
  const copy = LT_COPY.results;
  const snippet = LT_LEVEL_SNIPPETS[level];
  const isKids = audience === "kids";
  const displayName = displayFirstName(firstName);
  const heroScope = useRef<HTMLDivElement>(null);
  const astroRef = useRef<HTMLDivElement>(null);

  useLtHeroReveal(heroScope);

  useGSAP(
    () => {
      if (!isKids || !astroRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        astroRef.current,
        { autoAlpha: 0, y: 40, rotate: -8 },
        { autoAlpha: 1, y: 0, rotate: 0, duration: 1.1, ease: "lux", delay: 0.35 },
      );
    },
    { scope: astroRef, dependencies: [isKids] },
  );

  useLtFloatLoop(astroRef, { y: -14, rotate: 4, enabled: isKids, delay: 1.5 });

  return (
    <section
      className={`${LT_MOBILE.sectionHero} justify-center overflow-hidden text-white ${
        isKids
          ? "bg-[linear-gradient(165deg,#1e40af_0%,#1e3a8a_42%,#172554_100%)]"
          : "bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)]"
      }`}
    >
      {isKids ? (
        <div className="pointer-events-none absolute inset-0">
          <LtKidsDecor cornerMascot={false} />
        </div>
      ) : (
        <DarkBandStars density={1} />
      )}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(147,197,253,0.18),transparent_70%)]" />

      <PageRail className="relative z-[1] flex flex-1 items-center py-[clamp(32px,6vh,88px)]">
        <div
          ref={heroScope}
          className={`mx-auto w-full ${
            isKids
              ? "grid grid-cols-1 items-center gap-8 min-[900px]:grid-cols-[1fr_minmax(220px,34%)] min-[900px]:gap-12"
              : "max-w-[920px] text-center"
          }`}
        >
          <div className={isKids ? "text-center min-[900px]:text-left min-[900px]:pr-4" : ""}>
            <div data-reveal>
              <Eyebrow dark>{copy.eyebrow}</Eyebrow>
            </div>

            {isKids ? (
              <>
                <h1
                  data-reveal
                  className="mt-4 font-[family-name:var(--font-gotham)] text-[clamp(28px,8vw,56px)] font-bold leading-[1.04] tracking-[-0.03em] text-white min-[900px]:mt-5"
                >
                  {copy.heroKidsCongrats}
                  {displayName ? (
                    <>
                      {" "}
                      <span className="text-[#bfdbfe]">{displayName}!</span>
                    </>
                  ) : null}
                </h1>
                <p
                  data-reveal
                  className="mt-3 max-w-[36ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.8vw,18px)] leading-[1.55] text-[#cbd5f5] min-[900px]:mx-0 mx-auto"
                >
                  {copy.heroKidsSub}
                </p>
              </>
            ) : (
              <p
                data-reveal
                className="mt-5 font-[family-name:var(--font-inter)] text-[clamp(15px,1.6vw,17px)] font-medium uppercase tracking-[0.14em] text-[#9aa0d8]"
              >
                {copy.levelPrefix}
              </p>
            )}

            {!isKids ? (
              <div className="mt-8">
                <LevelMedallion level={level} />
              </div>
            ) : null}

            <CefrScale level={level} kids={isKids} />

            <p
              data-reveal
              className={`mt-5 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] font-semibold leading-[1.5] text-white ${
                isKids ? "max-w-[38ch] min-[900px]:mx-0 mx-auto" : "mx-auto max-w-[42ch] text-[#dfe6ff] font-medium"
              }`}
            >
              {snippet}
            </p>

            {!isKids ? (
              <p
                data-reveal
                className="mx-auto mt-3 max-w-[44ch] font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[#9aa0d8]"
              >
                {copy.heroSub}
              </p>
            ) : null}

            {displayName && !skippedEmail ? (
              <p
                data-reveal
                className={`mt-3 font-[family-name:var(--font-inter)] text-[13px] text-[#94a3b8] ${
                  isKids ? "max-w-[40ch] min-[900px]:mx-0 mx-auto" : ""
                }`}
              >
                Result saved for {displayName}.
              </p>
            ) : null}

            {isKids ? (
              <KidsResultsCtas
                courseHref={courseHref}
                onScrollToDetails={onScrollToDetails}
                primaryLabel={copy.heroCta}
                secondaryLabel={copy.heroScroll}
              />
            ) : (
              <div
                data-reveal
                className={`mt-6 flex flex-col gap-3 min-[640px]:flex-row min-[640px]:flex-wrap justify-center ${LT_MOBILE.ctaStack}`}
              >
                <Button variant="primary" href={courseHref} className="w-full min-[640px]:w-auto">
                  {copy.heroCta}
                </Button>
                <Button variant="ghost" dark onClick={onScrollToDetails} className="w-full min-[640px]:w-auto">
                  {copy.heroScroll}
                </Button>
              </div>
            )}

            <p
              className={`mt-5 ${isKids ? "min-[900px]:text-left text-center" : "text-center"}`}
            >
              <button
                type="button"
                onClick={onTryAnother}
                className="border-none bg-transparent font-[family-name:var(--font-inter)] text-[14px] font-semibold text-[#93c5fd] underline-offset-2 transition-colors hover:text-white hover:underline"
              >
                {isKids ? copy.tryAnotherKids : copy.tryAnother}
              </button>
            </p>
          </div>

          {isKids ? (
            <div className="relative order-first flex items-center justify-center min-[900px]:order-none min-[900px]:justify-end">
              <div
                ref={astroRef}
                className="relative w-[clamp(140px,38vw,340px)] will-change-transform min-[900px]:w-[clamp(220px,34vw,340px)]"
              >
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.28),transparent_70%)]" />
                <Image
                  src="/small-astronaut.png"
                  alt=""
                  width={340}
                  height={340}
                  priority
                  className="relative h-auto w-full drop-shadow-[0_24px_48px_rgba(37,99,235,0.45)]"
                />
              </div>
            </div>
          ) : null}
        </div>
      </PageRail>

      <button
        type="button"
        onClick={onScrollToDetails}
        className="relative z-[1] mx-auto mb-6 flex flex-col items-center gap-1 border-none bg-transparent p-2 font-[family-name:var(--font-inter)] text-[12px] font-medium tracking-[0.08em] text-[#9aa0d8] transition-colors hover:text-white min-[900px]:mb-8"
        aria-label="Scroll to full breakdown"
      >
        <span>{copy.heroScroll}</span>
        <LuChevronDown className="size-5 animate-[bounce_2s_ease-in-out_infinite]" aria-hidden />
      </button>
    </section>
  );
}
