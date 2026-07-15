"use client";

import { PageRail } from "@/components/core/page-rail";
import { LtDuoProgress } from "./lt-duo-progress";
import type { LtTheme } from "./_lt-theme";

export function LtProgressHeader({
  title,
  sub,
  stepCurrent,
  stepMax,
  theme,
}: {
  title: string;
  sub: string;
  stepCurrent?: number;
  stepMax?: number;
  theme: LtTheme;
}) {
  return (
    <div className={`border-b border-[rgba(10,15,76,0.06)] px-0 py-[clamp(18px,3vw,28px)] ${theme.surface}`}>
      <PageRail>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-[family-name:var(--font-inter)] text-[11.5px] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                {title}
              </p>
              <h1 className="mt-1 font-[family-name:var(--font-gotham)] text-[clamp(20px,5vw,32px)] font-bold leading-[1.1] tracking-[-0.02em] text-navy">
                {sub}
              </h1>
            </div>
          </div>
          {stepCurrent !== undefined && stepMax !== undefined ? (
            <LtDuoProgress
              value={stepCurrent}
              max={stepMax}
              theme={theme}
              label={`${stepCurrent} of ${stepMax}`}
            />
          ) : null}
        </div>
      </PageRail>
    </div>
  );
}
