"use client";

import { useEffect, useRef, useState } from "react";
import {
  LuArrowRight,
  LuLayers,
  LuMap,
  LuSparkles,
  LuTarget,
} from "react-icons/lu";
import { CaretRevealText, driveCaretReveal } from "@/components/patterns/caret-reveal";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { registerGsap, gsap, ScrollTrigger, useGSAP, useScrollReveal } from "@/lib/motion";
import { LT_COPY } from "./_lt-data";
import { refreshLtScrollTriggers } from "./lt-motion";
import { LT_MOBILE } from "./_lt-mobile";
import { getLevelMeaning } from "./_lt-scoring";
import type { CEFRLevel, LtRecommendation } from "./_lt-types";

registerGsap();

const STACK_PEEK = 18;
const STACK_SCALE = 0.045;
const BLUR_STEP = 6;
const CARD_TILTS = [-1.5, 1.5] as const;
const STACK_Z = ["z-[1]", "z-[2]"] as const;
const SCROLL_PER_STEP = 520;
const PIN_HOLD = 840;

function DetailTile({
  icon: Icon,
  label,
  value,
  compact = false,
}: {
  icon: typeof LuMap;
  label: string;
  value: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`lt-detail-tile flex items-start border-2 border-[#e3e8f4] bg-[#f7f8fc] ${
        compact ? "gap-2 rounded-[14px] p-3" : "gap-3 rounded-[18px] p-4"
      }`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-xl bg-white text-primary shadow-[0_3px_0_#dbeafe] ${
          compact ? "size-8" : "size-10"
        }`}
      >
        <Icon className={compact ? "size-4" : "size-[18px]"} aria-hidden />
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <p
          className={`font-[family-name:var(--font-inter)] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] ${
            compact ? "text-[10px]" : "text-[11px]"
          }`}
        >
          {label}
        </p>
        <p
          className={`mt-0.5 break-words font-[family-name:var(--font-inter)] font-semibold text-navy ${
            compact ? "text-[13px] leading-[1.4]" : "text-[15px] leading-[1.5]"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const CARD_SHELL =
  "flex flex-col rounded-[28px] border-[3px] border-white bg-white shadow-[0_24px_48px_-32px_rgba(37,99,235,0.22)] p-[clamp(22px,4vw,32px)]";
const CARD_SHELL_STAGE =
  "flex flex-col rounded-[28px] border-[3px] border-white bg-white p-5 shadow-[0_24px_48px_-32px_rgba(37,99,235,0.22)]";

function MeaningCard({
  level,
  meaning,
  meaningClose,
  stacked,
}: {
  level: CEFRLevel;
  meaning: string;
  meaningClose: string;
  stacked?: boolean;
}) {
  return (
    <div
      data-lt-stack-card={stacked ? true : undefined}
      className={`${stacked ? CARD_SHELL_STAGE : CARD_SHELL} ${
        stacked
          ? `absolute inset-x-0 top-0 mx-auto w-full max-w-[min(100%,580px)] will-change-[transform,filter] ${STACK_Z[0]}`
          : ""
      }`}
    >
      <span className="lt-detail-meaning-badge inline-flex w-fit items-center rounded-full bg-[#eef3ff] px-4 py-1.5 font-[family-name:var(--font-gotham)] text-[12px] font-bold uppercase tracking-[0.12em] text-primary">
        Your level
      </span>
      <p
        className={`lt-detail-meaning-title font-[family-name:var(--font-gotham)] font-bold leading-[1.12] text-navy ${
          stacked
            ? "mt-4 text-[clamp(20px,2.4vw,26px)]"
            : "mt-5 text-[clamp(22px,3.2vw,30px)]"
        }`}
      >
        {level} in plain English
      </p>
      <p
        className={`lt-detail-meaning-body flex-1 font-[family-name:var(--font-inter)] leading-[1.65] text-navy ${
          stacked
            ? "mt-3 text-[15px]"
            : "mt-4 text-[clamp(15px,1.6vw,17px)]"
        }`}
      >
        {meaning}
      </p>
      <p
        className={`lt-detail-meaning-close rounded-[16px] border border-dashed border-[#c5d4f8] bg-[#f7f8fc] px-4 py-3 font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)] ${
          stacked ? "mt-4" : "mt-6 py-3.5"
        }`}
      >
        {meaningClose}
      </p>
    </div>
  );
}

function RecCard({
  copy,
  tiles,
  courseHref,
  onRetake,
  stacked,
}: {
  copy: (typeof LT_COPY)["results"];
  tiles: { icon: typeof LuMap; label: string; value: string }[];
  courseHref: string;
  onRetake: () => void;
  stacked?: boolean;
}) {
  return (
    <div
      data-lt-stack-card={stacked ? true : undefined}
      className={`${stacked ? CARD_SHELL_STAGE : CARD_SHELL} ${
        stacked
          ? `absolute inset-x-0 top-0 mx-auto w-full max-w-[min(100%,580px)] will-change-[transform,filter] ${STACK_Z[1]}`
          : ""
      }`}
    >
      <h3
        className={`lt-detail-rec-title m-0 font-[family-name:var(--font-gotham)] font-bold leading-[1.08] tracking-[-0.02em] text-navy ${
          stacked ? "text-[clamp(20px,2.4vw,26px)]" : "text-[clamp(22px,3vw,30px)]"
        }`}
      >
        <CaretRevealText lead={`${copy.recLead.trim()} `} accent={copy.recAccent.trim()} />
      </h3>
      <p
        className={`lt-detail-rec-sub font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--color-text-muted)] ${
          stacked ? "mt-1.5 text-[13px]" : "mt-2 text-[14px]"
        }`}
      >
        {copy.recSub}
      </p>

      <div
        className={`mt-4 ${
          stacked ? "grid grid-cols-2 gap-2 [&_.lt-detail-tile:last-child:nth-child(odd)]:col-span-2" : "flex flex-1 flex-col gap-2.5"
        }`}
      >
        {tiles.map((tile) => (
          <DetailTile
            key={tile.label}
            icon={tile.icon}
            label={tile.label}
            value={tile.value}
            compact={stacked}
          />
        ))}
      </div>

      <div className={`lt-detail-ctas flex flex-col gap-2.5 ${stacked ? "mt-4" : "mt-8 gap-3"} ${LT_MOBILE.ctaStack}`}>
        <Button variant="primary" href={courseHref} className="w-full">
          {copy.viewCourse}
        </Button>
        <Button variant="ghost" onClick={onRetake} className="w-full justify-center">
          {copy.retake}
        </Button>
      </div>
    </div>
  );
}

export function LtResultsDetailAdults({
  level,
  rec,
  courseHref,
  onRetake,
}: {
  level: CEFRLevel;
  rec: LtRecommendation;
  courseHref: string;
  onRetake: () => void;
}) {
  const copy = LT_COPY.results;
  const meaning = getLevelMeaning(level);
  const [mounted, setMounted] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const mobileRef = useScrollReveal<HTMLDivElement>({ start: LT_MOBILE.scrollRevealStart });

  const tiles = [
    { icon: LuMap, label: copy.cardLabels.path, value: rec.path },
    { icon: LuLayers, label: copy.cardLabels.level, value: rec.recommendedLevel },
    { icon: LuSparkles, label: copy.cardLabels.why, value: rec.why },
    { icon: LuTarget, label: copy.cardLabels.helps, value: rec.helps },
    { icon: LuArrowRight, label: copy.cardLabels.action, value: rec.action },
  ];

  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      if (!mounted) return;

      const section = rootRef.current;
      const stack = stackRef.current;
      const progress = progressRef.current;
      const reduce = prefersReducedMotion();
      const mm = gsap.matchMedia();

      const showProgress = (on: boolean) => {
        if (progress) gsap.set(progress, { autoAlpha: on ? 1 : 0 });
      };

      mm.add("(max-width: 959px)", () => {
        showProgress(false);
      });

      mm.add("(min-width: 960px)", () => {
        if (!section || !stack) return;

        const kicker = section.querySelector<HTMLElement>(".lt-detail-kicker");
        const mainTitle = section.querySelector<HTMLElement>(".lt-detail-main-title");
        const sub = section.querySelector<HTMLElement>(".lt-detail-sub");
        const syncStackHeight = () => {
          const stackCards = gsap.utils.toArray<HTMLElement>("[data-lt-stack-card]", stack);
          if (!stackCards.length) return;
          const maxCardHeight = Math.max(...stackCards.map((card) => card.scrollHeight));
          const available = Math.max(460, window.innerHeight - 200);
          stack.style.minHeight = `${Math.min(maxCardHeight + 24, available)}px`;
        };

        const cards = gsap.utils.toArray<HTMLElement>("[data-lt-stack-card]", stack);
        const recCard = cards[1];
        const recTitle = recCard?.querySelector<HTMLElement>(".lt-detail-rec-title");
        const recSub = recCard?.querySelector<HTMLElement>(".lt-detail-rec-sub");
        const detailTiles = recCard
          ? gsap.utils.toArray<HTMLElement>(".lt-detail-tile", recCard)
          : [];
        const ctas = recCard?.querySelector<HTMLElement>(".lt-detail-ctas");
        const card1Bits = cards[0]
          ? gsap.utils.toArray<HTMLElement>(
              ".lt-detail-meaning-badge, .lt-detail-meaning-title, .lt-detail-meaning-body, .lt-detail-meaning-close",
              cards[0],
            )
          : [];

        if (reduce || cards.length < 2) {
          showProgress(false);
          if (kicker) gsap.set(kicker, { autoAlpha: 1, y: 0 });
          if (mainTitle) driveCaretReveal(mainTitle, 1);
          if (sub) gsap.set(sub, { autoAlpha: 1, y: 0 });
          gsap.set(cards, { autoAlpha: 1, y: 0, scale: 1, rotation: 0, filter: "blur(0px)" });
          if (card1Bits.length) gsap.set(card1Bits, { autoAlpha: 1, y: 0 });
          if (recTitle) driveCaretReveal(recTitle, 1);
          if (recSub) gsap.set(recSub, { autoAlpha: 1, y: 0 });
          if (detailTiles.length) gsap.set(detailTiles, { autoAlpha: 1, y: 0, scale: 1 });
          if (ctas) gsap.set(ctas, { autoAlpha: 1, y: 0 });
          return;
        }

        const cardTilt = (i: number) => CARD_TILTS[i % CARD_TILTS.length] ?? 0;

        if (kicker) gsap.set(kicker, { autoAlpha: 0, y: 16 });
        if (mainTitle) driveCaretReveal(mainTitle, 0);
        if (sub) gsap.set(sub, { autoAlpha: 0, y: 14 });
        if (card1Bits.length) gsap.set(card1Bits, { autoAlpha: 0, y: 18 });

        cards.forEach((card) => gsap.set(card, { transformOrigin: "50% 0%" }));
        gsap.set(cards[0], {
          y: 0,
          scale: 1,
          rotation: cardTilt(0),
          filter: "blur(0px)",
          autoAlpha: 1,
        });
        gsap.set(cards[1], {
          y: "118%",
          scale: 0.92,
          rotation: 3,
          filter: "blur(12px)",
          autoAlpha: 1,
        });

        if (recTitle) driveCaretReveal(recTitle, 0);
        if (recSub) gsap.set(recSub, { autoAlpha: 0, y: 14 });
        if (detailTiles.length) gsap.set(detailTiles, { autoAlpha: 0, y: 24, scale: 0.96 });
        if (ctas) gsap.set(ctas, { autoAlpha: 0, y: 20 });

        syncStackHeight();
        ScrollTrigger.addEventListener("refreshInit", syncStackHeight);
        ScrollTrigger.refresh();

        const stepDur = 1;
        const tl = gsap.timeline({ paused: true });

        const introLabel = "intro";
        const stackLabel = "stack";
        const revealLabel = "reveal";

        tl.addLabel(introLabel, 0);
        tl.addLabel(stackLabel, stepDur);
        tl.addLabel(revealLabel, stepDur * 2);

        if (kicker) {
          tl.to(
            kicker,
            { autoAlpha: 1, y: 0, ease: "power2.out", duration: stepDur * 0.35 },
            introLabel,
          );
        }

        if (mainTitle) {
          const titleP = { p: 0 };
          tl.to(
            titleP,
            {
              p: 1,
              ease: "none",
              duration: stepDur * 0.55,
              onUpdate: () => driveCaretReveal(mainTitle, titleP.p),
            },
            `${introLabel}+=0.04`,
          );
        }

        if (sub) {
          tl.to(
            sub,
            { autoAlpha: 1, y: 0, ease: "power2.out", duration: stepDur * 0.4 },
            `${introLabel}+=0.12`,
          );
        }

        if (card1Bits.length) {
          tl.to(
            card1Bits,
            {
              autoAlpha: 1,
              y: 0,
              stagger: 0.06,
              ease: "power2.out",
              duration: stepDur * 0.55,
            },
            `${introLabel}+=0.18`,
          );
        }

        tl.fromTo(
          cards[1],
          { y: "118%", scale: 0.92, rotation: 3, filter: "blur(12px)" },
          {
            y: 0,
            scale: 1,
            rotation: cardTilt(1),
            filter: "blur(0px)",
            ease: "power3.out",
            duration: stepDur,
          },
          stackLabel,
        );

        tl.to(
          cards[0],
          {
            y: -STACK_PEEK,
            scale: 1 - STACK_SCALE,
            rotation: cardTilt(0) - 2,
            filter: `blur(${BLUR_STEP}px)`,
            autoAlpha: 0.88,
            ease: "power2.inOut",
            duration: stepDur,
          },
          stackLabel,
        );

        if (recTitle) {
          const recP = { p: 0 };
          tl.to(
            recP,
            {
              p: 1,
              ease: "none",
              duration: stepDur * 0.42,
              onUpdate: () => driveCaretReveal(recTitle, recP.p),
            },
            revealLabel,
          );
        }

        if (recSub) {
          tl.to(
            recSub,
            { autoAlpha: 1, y: 0, ease: "power2.out", duration: stepDur * 0.28 },
            `${revealLabel}+=0.06`,
          );
        }

        if (detailTiles.length) {
          tl.to(
            detailTiles,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              stagger: 0.08,
              ease: "back.out(1.35)",
              duration: stepDur * 0.52,
            },
            `${revealLabel}+=0.12`,
          );
        }

        if (ctas) {
          tl.to(
            ctas,
            { autoAlpha: 1, y: 0, ease: "power2.out", duration: stepDur * 0.32 },
            `${revealLabel}+=0.82`,
          );
        }

        /* Pinned hold — every card/tile/CTA visible before the next section. */
        tl.to({}, { duration: stepDur * 0.65 });

        const pinScroll = Math.ceil(tl.duration() * SCROLL_PER_STEP) + PIN_HOLD;

        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: `+=${pinScroll}`,
          pin: section,
          pinSpacing: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          animation: tl,
          onEnter: () => showProgress(true),
          onEnterBack: () => showProgress(true),
          onLeave: () => showProgress(false),
          onLeaveBack: () => showProgress(false),
          onUpdate: (self) => {
            if (progress) gsap.set(progress, { scaleX: self.progress });
          },
        });

        refreshLtScrollTriggers();

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", syncStackHeight);
          st.kill();
          tl.kill();
          showProgress(false);
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [mounted, level, meaning, rec.path] },
  );

  return (
    <section
      id="lt-results-detail"
      ref={rootRef}
      className={`${LT_MOBILE.section} !overflow-visible bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] text-navy min-[960px]:min-h-[100svh]`}
    >
      <div
        ref={progressRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-[3px] w-full origin-left scale-x-0 bg-primary opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {mounted ? (
        <div className="lt-detail-stage relative hidden min-h-[100svh] w-full flex-col justify-center py-[clamp(24px,4vh,48px)] min-[960px]:flex">
          <PageRail className="w-full">
            <div className="mx-auto w-full max-w-[820px] shrink-0 text-center">
              <p className="lt-detail-kicker font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.18em] text-primary">
                Level {level}
              </p>
              <h2 className="lt-detail-main-title mt-2 font-[family-name:var(--font-gotham)] text-[clamp(24px,3.2vw,38px)] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
                <CaretRevealText lead={`${copy.meaningLead.trim()} `} accent={copy.meaningAccent.trim()} />
              </h2>
              <p className="lt-detail-sub mx-auto mt-2 max-w-[52ch] font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)]">
                {copy.meaningSub}
              </p>
            </div>

            <div
              ref={stackRef}
              className="lt-detail-stack relative mx-auto mt-[clamp(16px,2.5vh,28px)] w-full max-w-[620px] overflow-visible px-2 pb-8"
            >
              <MeaningCard level={level} meaning={meaning} meaningClose={copy.meaningClose} stacked />
              <RecCard
                copy={copy}
                tiles={tiles}
                courseHref={courseHref}
                onRetake={onRetake}
                stacked
              />
            </div>
          </PageRail>
        </div>
      ) : null}

      <div
        ref={mobileRef}
        className={`${LT_MOBILE.sectionCenter} py-[clamp(48px,8vw,88px)] ${mounted ? "min-[960px]:hidden" : ""}`}
      >
        <PageRail className="w-full">
          <div data-reveal className="mx-auto max-w-[720px] text-center">
            <p className="font-[family-name:var(--font-inter)] text-[13px] font-bold uppercase tracking-[0.18em] text-primary">
              Level {level}
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(28px,5vw,44px)] font-bold leading-[1.06] tracking-[-0.03em] text-navy">
              {copy.meaningLead}{" "}
              <span className="text-primary">{copy.meaningAccent}</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
              {copy.meaningSub}
            </p>
          </div>

          <div className="mt-[clamp(32px,5vw,56px)] flex flex-col gap-6">
            <div data-reveal>
              <MeaningCard level={level} meaning={meaning} meaningClose={copy.meaningClose} />
            </div>
            <div data-reveal>
              <RecCard copy={copy} tiles={tiles} courseHref={courseHref} onRetake={onRetake} />
            </div>
          </div>
        </PageRail>
      </div>
    </section>
  );
}
