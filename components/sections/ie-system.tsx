"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { PageRail } from "@/components/ui/page-rail";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { MediaSlot } from "@/components/patterns/media-slot";
import { registerGsap, gsap, ScrollTrigger, useScrollReveal, useMotionMedia } from "@/lib/motion";
import { getIntensiveContent } from "@/components/sections/_intensive-data";
import type { PageSegment } from "@/lib/page-segment";

registerGsap();

type SystemContent = ReturnType<typeof getIntensiveContent>["system"];
type SystemStep = SystemContent["steps"][number];

/* ============================================================
   "The System" — Capsule Showcase horizontal scroll on desktop:
   pinned full-viewport track of large rounded cards scrub left as
   you scroll down. Pill step counters, overlaid type. Mobile /
   reduced-motion: static card stack.
   ============================================================ */

function Header({
  system,
  dark = false,
  reveal = true,
}: {
  system: SystemContent;
  dark?: boolean;
  reveal?: boolean;
}) {
  return (
    <div {...(reveal ? { "data-reveal": true } : {})} className="max-w-[720px]">
      <div className="mb-4">
        <Eyebrow dark={dark} tick={false}>
          {system.eyebrow}
        </Eyebrow>
      </div>
      <CaretScrub
        lead={system.lead}
        accent={system.accent}
        size="clamp(28px, 4vw, 46px)"
        tone={dark ? "dark" : "light"}
      />
      <p
        className={`mt-4 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,18px)] leading-[1.62] ${
          dark ? "text-[#aebbe6]" : "text-[var(--color-text-muted)]"
        }`}
      >
        {system.body}
      </p>
    </div>
  );
}

function StepPills({ index, total }: { index: number; total: number }) {
  const num = String(index + 1).padStart(2, "0");
  const tot = String(total).padStart(2, "0");
  return (
    <div className="flex items-center">
      <span className="rounded-full border border-[rgba(142,166,255,0.5)] px-[0.65rem] py-1 font-[family-name:var(--font-gotham)] text-[11px] font-bold text-[#eaf1ff]">
        {num}
      </span>
      <span className="rounded-full border border-[rgba(142,166,255,0.22)] px-[0.65rem] py-1 font-[family-name:var(--font-gotham)] text-[11px] font-bold text-[#5a6a9a]">
        {tot}
      </span>
    </div>
  );
}

function ShowcaseCard({
  step,
  index,
  total,
}: {
  step: SystemStep;
  index: number;
  total: number;
}) {
  return (
    <article className="sys-show-card relative h-full w-[min(64vw,760px)] shrink-0 overflow-hidden rounded-[2.5rem]">
      <MediaSlot
        label={`${step.term}, visual`}
        ratio="16/10"
        rounded={0}
        className="!absolute !inset-0 size-full"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,76,0.1)_0%,rgba(10,15,76,0.45)_42%,rgba(10,15,76,0.92)_100%)]" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-[clamp(20px,3vw,36px)]">
        <h3 className="m-0 max-w-[14ch] font-[family-name:var(--font-gotham)] text-[clamp(24px,3.2vw,40px)] font-bold leading-[1.05] tracking-[-0.02em] text-[#f3f6ff]">
          {step.term}
        </h3>
        <span className="shrink-0 rounded-full border border-[rgba(234,241,255,0.35)] bg-[rgba(10,15,76,0.35)] px-3 py-1 font-[family-name:var(--font-inter)] text-[11px] font-semibold text-[#eaf1ff] backdrop-blur-sm">
          {step.statValue}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-[clamp(20px,3vw,36px)]">
        <p className="m-0 max-w-[42ch] font-[family-name:var(--font-inter)] text-[clamp(13px,1.25vw,15px)] leading-[1.55] font-medium text-[#e2e8ff]">
          {step.detail}
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <IconBadge icon={step.icon} size={40} tone="blue" />
          <StepPills index={index} total={total} />
        </div>
      </div>
    </article>
  );
}

function StepCard({
  step,
  index,
  reveal = false,
}: {
  step: SystemStep;
  index: number;
  reveal?: boolean;
}) {
  return (
    <article
      {...(reveal ? { "data-reveal": true } : {})}
      className="flex flex-col gap-4 rounded-[24px] border border-[rgba(10,15,76,0.07)] bg-white/80 p-7 shadow-[0_18px_50px_-30px_rgba(10,15,76,0.2)] backdrop-blur-sm sm:flex-row sm:items-start sm:p-8"
    >
      <IconBadge icon={step.icon} size={52} tone={index === 3 ? "navy" : "soft"} />
      <div className="min-w-0 flex-1">
        <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(17px,1.8vw,21px)] font-bold text-navy">
          {step.term}
        </h3>
        <p className="mt-2.5 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
          {step.detail}
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[rgba(37,99,235,0.07)] px-3 py-1.5">
          <span className="font-[family-name:var(--font-inter)] text-[10.5px] font-bold uppercase tracking-[0.16em] text-primary">
            {step.statLabel}
          </span>
          <span className="font-[family-name:var(--font-gotham)] text-[13px] font-bold text-navy">
            {step.statValue}
          </span>
        </div>
      </div>
    </article>
  );
}

export function IeSystem({ segment = "adults" }: { segment?: PageSegment }) {
  const system = getIntensiveContent(segment).system;
  const systemSteps = system.steps;
  const revealRef = useScrollReveal<HTMLElement>();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useMotionMedia(
    viewportRef,
    {
      // Not pinnedTimeline: this pin's `end` must be a live callback (track
      // width changes on refresh) and `scrub: true` (no lag) — both outside
      // pinnedTimeline's typed `end: string` / numeric `scrub` API. Kept as a
      // direct pinned tween to preserve the exact recompute-on-refresh behavior.
      desktop: () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        const syncCenterPadding = () => {
          const card = track.querySelector<HTMLElement>(".sys-show-card");
          if (!card) return;
          const pad = Math.max(0, (viewport.clientWidth - card.offsetWidth) / 2);
          track.style.paddingLeft = `${pad}px`;
          track.style.paddingRight = `${pad}px`;
        };

        const getDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        syncCenterPadding();
        ScrollTrigger.addEventListener("refreshInit", syncCenterPadding);

        const tween = gsap.fromTo(
          track,
          { x: 0 },
          {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: viewport,
              start: "top top",
              end: () => `+=${Math.max(getDistance(), viewport.clientWidth * 0.35)}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", syncCenterPadding);
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
      // a11y fix: on desktop the pinned viewport is shown by width alone
      // (`min-[900px]:flex`), independent of motion pref — so a reduced-motion
      // desktop visitor would otherwise see an un-animated horizontal track
      // with later steps cropped by `overflow-hidden` and unreachable. Swap to
      // the readable step-list fallback instead (same swap used for mobile).
      static: () => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const header = viewport.previousElementSibling as HTMLElement | null;
        const fallback = viewport.nextElementSibling as HTMLElement | null;
        gsap.set(viewport, { display: "none" });
        if (header) gsap.set(header, { display: "none" });
        if (fallback) gsap.set(fallback, { display: "flex" });
      },
    },
    [mounted],
  );

  return (
    <section
      ref={revealRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#0a0f4c] text-[#eaeefc]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_0%,rgba(37,99,235,0.22)_0%,transparent_58%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1] hidden pt-[clamp(48px,6vw,72px)] pb-[clamp(28px,4vw,40px)] min-[900px]:block">
        <Header system={system} dark reveal={false} />
      </PageRail>

      {mounted && (
        <div
          ref={viewportRef}
          className="sys-show-viewport relative z-[1] hidden h-[min(100dvh,860px)] w-full items-center overflow-hidden min-[900px]:flex"
        >
          <div
            ref={trackRef}
            className="sys-show-track flex h-[min(68vh,680px)] items-stretch gap-[clamp(16px,2vw,24px)] will-change-transform"
          >
            {systemSteps.map((step, i) => (
              <ShowcaseCard
                key={step.term}
                step={step}
                index={i}
                total={systemSteps.length}
              />
            ))}
          </div>
        </div>
      )}

      <div
        className={`relative z-[1] min-h-[100svh] flex-col justify-center py-[clamp(96px,12vw,150px)] ${
          mounted ? "flex min-[900px]:hidden" : "flex"
        }`}
      >
        <PageRail>
          <Header system={system} dark />
          <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[760px]:grid-cols-2">
            {systemSteps.map((step, i) => (
              <StepCard key={step.term} step={step} index={i} reveal />
            ))}
          </div>
        </PageRail>
      </div>
    </section>
  );
}
