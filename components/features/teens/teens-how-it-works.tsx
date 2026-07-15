"use client";

import { Eyebrow } from "@/components/core/eyebrow";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { TEENS_STEPS } from "@/components/features/teens/_teens-data";
import { TEENS_LIGHT_SECTION, TeensSectionCtas } from "@/components/features/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

const STEP_TILES = [
  "bg-white border border-[rgba(10,15,76,0.08)]",
  "bg-blue-soft border border-[rgba(37,99,235,0.14)]",
  "bg-primary border border-[rgba(255,255,255,0.2)]",
  "bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] border border-[rgba(255,255,255,0.12)]",
] as const;

const STEP_TEXT = [
  {
    step: "text-[rgba(10,15,76,0.45)]",
    title: "text-navy",
    body: "text-[var(--color-text-muted)]",
  },
  {
    step: "text-[rgba(10,15,76,0.45)]",
    title: "text-navy",
    body: "text-[var(--color-text-muted)]",
  },
  {
    step: "text-white/70",
    title: "text-white",
    body: "text-[rgba(255,255,255,0.88)]",
  },
  {
    step: "text-white/60",
    title: "text-[#eef2ff]",
    body: "text-[#aab2e0]",
  },
] as const;

export function TeensHowItWorks() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className={TEENS_LIGHT_SECTION}>
      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[680px]">
          <Eyebrow tick={false}>How it works</Eyebrow>
          <HedCursorEntry
            className="mt-5"
            lead="Start with level, then "
            accent="join the right course."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
            A simple process to make course choice easier and reduce uncertainty before enrollment.
          </p>
        </div>

        <ol className="mt-[clamp(40px,5vw,56px)] m-0 grid list-none gap-4 p-0 min-[900px]:grid-cols-4">
          {TEENS_STEPS.map((step, i) => {
            const text = STEP_TEXT[i] ?? STEP_TEXT[0];
            return (
              <li
                key={step.num}
                data-reveal
                className={`flex min-h-[220px] flex-col justify-between rounded-[var(--radius-card)] p-[clamp(22px,2.6vw,28px)] ${STEP_TILES[i] ?? STEP_TILES[0]}`}
              >
                <span
                  className={`font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.16em] ${text.step}`}
                >
                  Step {step.num}
                </span>
                <div>
                  <h3
                    className={`m-0 font-[family-name:var(--font-gotham)] text-[clamp(17px,1.7vw,20px)] font-bold leading-snug ${text.title}`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] ${text.body}`}
                  >
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <TeensSectionCtas />
      </PageRail>
    </section>
  );
}
