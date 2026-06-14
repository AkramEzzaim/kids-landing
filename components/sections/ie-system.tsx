"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { useScrollReveal } from "@/lib/motion";
import { SYSTEM_STEPS } from "@/components/sections/_intensive-data";

/* ============================================================
   "The System" — light-warm, the PEAK. Phase 1: static visible stepper
   (list + stat cards), reveal-safe. Phase 2 turns this into the pinned
   scrubbed stepper (left list steps while a right glass card swaps stats).
   ============================================================ */

export function IeSystem() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#f6f3ec_0%,#f1ece1_100%)] py-[clamp(96px,12vw,150px)] text-navy"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_0%_0%,rgba(217,228,252,0.5)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_100%_100%,rgba(245,235,220,0.6)_0%,transparent_64%)]" />
      </div>

      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[720px]">
          <div className="mb-4">
            <Eyebrow tick={false}>The system</Eyebrow>
          </div>
          <HedCursorEntry
            lead="Frequency only works"
            accent="with structure."
            size="clamp(28px, 4vw, 46px)"
          />
          <p className="mt-4 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,18px)] leading-[1.62] text-[var(--color-text-muted)]">
            More classes don't fix anything on their own. The system around them does.
          </p>
        </div>

        <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[760px]:grid-cols-2">
          {SYSTEM_STEPS.map((step, i) => (
            <article
              key={step.term}
              data-reveal
              className="flex flex-col gap-4 rounded-[24px] border border-[rgba(10,15,76,0.07)] bg-white/80 p-7 shadow-[0_18px_50px_-30px_rgba(10,15,76,0.2)] backdrop-blur-sm sm:flex-row sm:items-start sm:p-8"
            >
              <IconBadge icon={step.icon} size={52} tone={i === 3 ? "navy" : "soft"} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(17px,1.8vw,21px)] font-bold text-navy">
                    {step.term}
                  </h3>
                </div>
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
          ))}
        </div>
      </PageRail>
    </section>
  );
}
