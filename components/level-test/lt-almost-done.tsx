"use client";

import { PageRail } from "@/components/ui/page-rail";
import { LtStepTransition } from "./lt-step-transition";
import { LtDuoButton } from "./lt-duo-button";
import { LtKidsDecor } from "./lt-kids-decor";
import { getLtTheme } from "./_lt-theme";
import { LT_COPY } from "./_lt-data";
import type { LtAudience } from "./_lt-types";

export function LtAlmostDone({
  audience,
  onContinue,
}: {
  audience?: LtAudience;
  onContinue: () => void;
}) {
  const copy = LT_COPY.almostDone;
  const theme = getLtTheme(audience);
  const isKids = audience === "kids";

  return (
    <LtStepTransition stepKey="almost-done">
      <section className={`relative overflow-x-hidden rounded-[var(--radius-section)] ${theme.surface}`}>
        {isKids ? (
          <div className="pointer-events-none absolute inset-0">
            <LtKidsDecor />
          </div>
        ) : null}
        <PageRail className="relative z-[1] mx-auto max-w-[640px] py-[clamp(48px,8vw,96px)] text-center">
          <p className="font-[family-name:var(--font-gotham)] text-[clamp(28px,8vw,52px)] font-bold leading-[1.08] text-navy">
            {copy.lead}{" "}
            <span className="text-primary">{copy.accent}</span>
          </p>
          <p className="mx-auto mt-4 max-w-[42ch] font-[family-name:var(--font-inter)] text-[16px] leading-[1.6] text-[var(--color-text-muted)]">
            {copy.sub}
          </p>
          <p className="mx-auto mt-3 max-w-[48ch] font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-navy">
            {copy.body}
          </p>
          <div className="mt-8 flex justify-center px-2">
            <LtDuoButton theme={theme} onClick={onContinue} className="max-w-none min-[640px]:max-w-[420px]">
              {copy.cta}
            </LtDuoButton>
          </div>
        </PageRail>
      </section>
    </LtStepTransition>
  );
}
