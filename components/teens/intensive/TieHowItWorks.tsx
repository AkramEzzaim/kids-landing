"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import { TIE_STEPS } from "@/components/teens/intensive/_teens-intensive-data";
import { TEENS_LIGHT_SECTION, TeensIntensiveCtas } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

const STEP_TILES = [
  "bg-white border border-[rgba(10,15,76,0.08)]",
  "bg-blue-soft border border-[rgba(37,99,235,0.14)]",
  "bg-primary border border-[rgba(255,255,255,0.2)]",
  "bg-[linear-gradient(160deg,#1d4ed8_0%,#2563eb_100%)] border border-[rgba(255,255,255,0.2)]",
  "bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] border border-[rgba(255,255,255,0.12)]",
] as const;

const STEP_TEXT = [
  { step: "text-[rgba(10,15,76,0.45)]", title: "text-navy", body: "text-[var(--color-text-muted)]" },
  { step: "text-[rgba(10,15,76,0.45)]", title: "text-navy", body: "text-[var(--color-text-muted)]" },
  { step: "text-white/70", title: "text-white", body: "text-[rgba(255,255,255,0.88)]" },
  { step: "text-white/70", title: "text-white", body: "text-[rgba(255,255,255,0.9)]" },
  { step: "text-white/60", title: "text-[#eef2ff]", body: "text-[#aab2e0]" },
] as const;

export function TieHowItWorks() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className={TEENS_LIGHT_SECTION}>
      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[680px]">
          <Eyebrow tick={false}>How it works</Eyebrow>
          <HedCursorEntry
            className="mt-5"
            lead="How intensive "
            accent="enrollment works."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
            Check the fit before you commit.
          </p>
        </div>

        <ol className="mt-[clamp(40px,5vw,56px)] m-0 grid list-none gap-3.5 p-0 min-[900px]:grid-cols-5">
          {TIE_STEPS.map((step, i) => {
            const text = STEP_TEXT[i] ?? STEP_TEXT[0];
            return (
              <li
                key={step.num}
                data-reveal
                className={`flex min-h-[200px] flex-col justify-between rounded-[var(--radius-card)] p-[clamp(18px,2.2vw,24px)] ${STEP_TILES[i] ?? STEP_TILES[0]}`}
              >
                <span
                  className={`font-[family-name:var(--font-inter)] text-[10px] font-semibold uppercase tracking-[0.16em] ${text.step}`}
                >
                  Step {step.num}
                </span>
                <div>
                  <h3
                    className={`m-0 font-[family-name:var(--font-gotham)] text-[clamp(15px,1.5vw,18px)] font-bold leading-snug ${text.title}`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2 m-0 font-[family-name:var(--font-inter)] text-[13.5px] leading-[1.55] ${text.body}`}
                  >
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <TeensIntensiveCtas />
      </PageRail>
    </section>
  );
}
