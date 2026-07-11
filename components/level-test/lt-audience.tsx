"use client";

import Image from "next/image";
import { LuArrowLeft } from "react-icons/lu";
import { PageRail } from "@/components/ui/page-rail";
import { LtProgressHeader } from "./lt-progress-header";
import { LtStepTransition } from "./lt-step-transition";
import { getLtTheme } from "./_lt-theme";
import { LT_COPY } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import type { LtAudience } from "./_lt-types";

export function LtAudience({
  onBack,
  onSelect,
}: {
  onBack: () => void;
  onSelect: (audience: LtAudience) => void;
}) {
  const copy = LT_COPY.audience;
  const theme = getLtTheme();

  return (
    <LtStepTransition stepKey="audience">
      <section className={`relative overflow-x-hidden rounded-[var(--radius-section)] ${theme.surface}`}>
        <LtProgressHeader title="Level Test" sub={copy.title} theme={theme} />
        <PageRail className="relative py-[clamp(28px,5vw,64px)]">
          <button
            type="button"
            onClick={onBack}
            className={`mb-6 inline-flex items-center gap-2 border-none bg-transparent p-2 -ml-2 font-[family-name:var(--font-inter)] text-[14px] font-semibold text-[var(--color-text-muted)] transition-colors hover:text-navy ${LT_MOBILE.touchTarget}`}
          >
            <LuArrowLeft className="size-4" aria-hidden />
            Back
          </button>

          <p className="mb-6 max-w-[48ch] font-[family-name:var(--font-inter)] text-[15px] leading-[1.55] text-[var(--color-text-muted)]">
            {copy.sub}
          </p>

          <div className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-3">
            {copy.options.map((opt) => {
              const optTheme = getLtTheme(opt.id);
              const isKids = opt.id === "kids";
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelect(opt.id)}
                  className={`group relative flex w-full flex-col items-start overflow-hidden rounded-[24px] p-[clamp(18px,3vw,28px)] text-left transition-[transform,box-shadow] duration-200 active:translate-y-1 ${optTheme.card} ${optTheme.cardHover} ${LT_MOBILE.touchTarget}`}
                >
                  {isKids ? (
                    <div className="pointer-events-none absolute -right-2 -top-2 opacity-30">
                      <Image src="/small-astronaut.png" alt="" width={72} height={72} className="size-[72px]" />
                    </div>
                  ) : null}
                  <span className="text-[28px]" aria-hidden>
                    {opt.emoji}
                  </span>
                  <span className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(22px,2.4vw,26px)] font-bold text-navy">
                    {opt.label}
                  </span>
                  <span className="mt-1.5 font-[family-name:var(--font-inter)] text-[14px] font-medium text-[var(--color-text-muted)]">
                    {opt.hint}
                  </span>
                  {isKids ? (
                    <span className="mt-4 rounded-full bg-[#eef3ff] px-3 py-1 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                      Playful path
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </PageRail>
      </section>
    </LtStepTransition>
  );
}
