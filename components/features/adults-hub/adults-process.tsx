"use client";

import { useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { BorderGlow } from "@/components/core/border-glow";
import { SplitText, TITLE_SPLIT, SUB_SPLIT } from "@/components/core/split-text";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { useScrollReveal, useMotionMedia, scrubDrift } from "@/lib/motion";

type Step = {
  num: string;
  title: string;
  body: string;
  /** Parallax amplitude for the numeral (px, sign = direction). */
  drift: number;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Take the free level test",
    body: "Start with a clearer picture of your current level.",
    drift: 22,
  },
  {
    num: "02",
    title: "Get the right recommendation",
    body: "We help match you to the best-fit course or format based on level, goals, and schedule.",
    drift: -18,
  },
  {
    num: "03",
    title: "Start inside a clearer system",
    body: "Join the course path that makes more sense from the beginning.",
    drift: 26,
  },
  {
    num: "04",
    title: "Keep moving with continuity",
    body: "The platform and course structure help keep the path organised between lessons.",
    drift: -16,
  },
];

/** Royal step-band skin — BorderGlow hover trace over the gradient fill. */
const GLOW_STEP = {
  tone: "dark" as const,
  glowColor: "217 91 65",
  borderRadius: 22,
  glowRadius: 24,
  glowIntensity: 0.85,
  coneSpread: 30,
  animated: false,
  colors: ["#60a5fa", "#93c5fd", "#2563eb"],
  fillOpacity: 0.35,
};

const STEP_BG =
  "linear-gradient(100deg, #151d63 0%, #26339f 45%, #3646d3 100%)";

/**
 * "Start with level, goals & the right format" — the onboarding process from
 * the Adults design: centered two-tone header, then four full-width numbered
 * step bands (house numbered-step-rows pattern) on the royal navy→blue
 * gradient, each wrapped in the BorderGlow hover skin (same preset family as
 * the needs deck / useful nodes).
 *
 * Motion: header and rows ride one scrub-linked inOut reveal (rise on enter,
 * drift out as the section leaves); each band's oversized numeral drifts on
 * its own parallax rate through the transit. Reduced motion: static list.
 */
export function AdultsProcess() {
  const section = useRef<HTMLElement>(null);
  const head = useScrollReveal<HTMLDivElement>({ mode: "inOut" });
  const list = useScrollReveal<HTMLDivElement>({ mode: "inOut" });

  // Numeral parallax — alternating directions per row.
  useMotionMedia(section, {
    motion: () => {
      const wrap = list.current;
      if (!wrap) return;
      const numerals = Array.from(
        wrap.querySelectorAll<HTMLElement>(".pr-num"),
      );
      const cleanups = numerals.map((el, i) =>
        scrubDrift(el, {
          from: { y: STEPS[i]?.drift ?? 0 },
          to: { y: -(STEPS[i]?.drift ?? 0) },
          trigger: wrap,
        }),
      );
      return () => cleanups.forEach((fn) => fn());
    },
  });

  return (
    <section
      ref={section}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#f5f6fa] py-[clamp(80px,10vw,130px)] text-navy"
    >
      <PageRail>
        {/* Header — scrub-linked reveal in/out */}
        <div ref={head} className="mx-auto flex max-w-[880px] flex-col items-center text-center">
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(34px,5vw,64px)] font-bold leading-[1.08] tracking-[-0.02em]">
            <SplitText {...TITLE_SPLIT} tag="span" text="Start with level," className="block text-navy" />
            <SplitText
              {...TITLE_SPLIT}
              tag="span"
              text="goals & the right format"
              className="block bg-[linear-gradient(180deg,#2563eb_0%,#3b82f6_100%)] bg-clip-text text-transparent"
            />
          </h2>

          <SplitText
            {...SUB_SPLIT}
            tag="p"
            text="The process is designed to stop adults from choosing blindly and starting in the wrong place."
            className="mt-[clamp(16px,2vw,24px)] max-w-[460px] font-[family-name:var(--font-inter)] text-[clamp(14px,1.25vw,16px)] leading-[1.6] text-text-muted"
          />

          <div data-reveal className="mt-[clamp(22px,2.6vw,32px)] flex flex-wrap justify-center gap-3.5">
            <Button variant="primary" icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}>
              Get started
            </Button>
            <Button
              variant="ghost"
              href={LEVEL_TEST_HREF}
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Test your level
            </Button>
          </div>
        </div>

        {/* Numbered step bands — rise in / drift out with the section */}
        <div ref={list} className="mt-[clamp(48px,6vw,80px)] flex flex-col gap-[clamp(16px,2vw,26px)]">
          {STEPS.map((step) => (
            <div key={step.num} data-reveal>
              <BorderGlow {...GLOW_STEP} backgroundColor={STEP_BG} className="group">
                <div className="grid grid-cols-[auto_1fr] items-center gap-x-[clamp(24px,5vw,84px)] rounded-[21px] px-[clamp(22px,4vw,64px)] py-[clamp(30px,4.5vw,64px)] text-white">
                  <span
                    aria-hidden
                    className="pr-num font-[family-name:var(--font-gotham)] text-[clamp(56px,8vw,116px)] font-black leading-none tracking-[-0.02em] bg-[linear-gradient(180deg,#ffffff_0%,#aab2d8_100%)] bg-clip-text text-transparent [text-shadow:0_0_44px_rgba(125,160,255,0.35)] min-[900px]:will-change-transform"
                  >
                    {step.num}
                  </span>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(22px,3vw,42px)] font-semibold leading-[1.12] tracking-[-0.01em]">
                      <span className="sr-only">{`Step ${step.num}: `}</span>
                      {step.title}
                    </h3>
                    <p className="max-w-[720px] font-[family-name:var(--font-inter)] text-[clamp(13px,1.15vw,15px)] leading-[1.6] text-[#b7bfe2]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </BorderGlow>
            </div>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
