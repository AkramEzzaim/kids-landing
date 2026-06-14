"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { BridgeLine } from "@/components/patterns/bridge-line";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { useScrollReveal } from "@/lib/motion";
import { HOW_IT_WORKS } from "@/components/sections/_intensive-data";

/* ============================================================
   "How it works" — navy. 3 numbered steps on a progress line.
   Phase 1 reveal-safe; Phase 2 scrubs the line + pops the numbers.
   ============================================================ */

export function IeHowItWorks() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-[#eaeefc]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]" />
      </div>

      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[680px]">
          <div className="mb-4">
            <Eyebrow dark tick={false}>How it works</Eyebrow>
          </div>
          <HedCursorEntry lead="Three steps" accent="in." tone="dark" size="clamp(28px, 4vw, 46px)" />
        </div>

        <ol className="mt-[clamp(40px,5vw,64px)] m-0 grid list-none grid-cols-1 gap-5 p-0 min-[760px]:grid-cols-3">
          {HOW_IT_WORKS.map((step) => (
            <li
              key={step.num}
              data-reveal
              className="flex flex-col overflow-hidden rounded-[24px] border border-[rgba(160,178,255,0.16)] bg-[rgba(217,228,252,0.05)] p-5 backdrop-blur-sm sm:p-6"
            >
              <MediaSlot
                label={`Step ${step.num} — ${step.title}`}
                ratio="16/10"
                tone="blue"
                rounded={14}
                className="w-full"
              />
              <span className="ie-step-num mt-5 font-[family-name:var(--font-gotham)] text-[clamp(34px,5vw,48px)] font-black leading-none text-[#7da0ff]">
                {step.num}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(18px,1.9vw,22px)] font-bold leading-tight text-[#eef2ff]">
                {step.title}
              </h3>
              <p className="mt-3 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,16px)] leading-[1.6] text-[#aab2e0]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-[clamp(36px,4vw,52px)] flex flex-wrap items-center gap-3.5">
          <MagneticButton variant="primary">Enroll Now</MagneticButton>
          <Button variant="ghost" dark>
            Take Free Level Test
          </Button>
        </div>

        {/* bridge: a 5-beat rhythm waveform (5 classes a week) */}
        <BridgeLine shape="waveform" on="dark" className="mt-[clamp(32px,4vw,52px)] h-[52px] w-full" />
      </PageRail>
    </section>
  );
}
