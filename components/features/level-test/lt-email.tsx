"use client";

import { useState } from "react";
import Link from "next/link";
import { LuLock, LuMail, LuUser } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { LtProgressHeader } from "./lt-progress-header";
import { LtStepTransition } from "./lt-step-transition";
import { LtDuoButton } from "./lt-duo-button";
import { LtKidsDecor } from "./lt-kids-decor";
import { getLtTheme } from "./_lt-theme";
import { LT_COPY } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import { LT_TOTAL_QUESTIONS } from "./_lt-scoring";
import type { LtAudience } from "./_lt-types";

export function LtEmail({
  audience,
  onSubmit,
  onSkip,
}: {
  audience?: LtAudience;
  onSubmit: (data: { firstName: string; email: string; marketingOptIn: boolean }) => void;
  onSkip: () => void;
}) {
  const copy = LT_COPY.email;
  const theme = getLtTheme(audience);
  const isKids = audience === "kids";
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);

  const canSubmit = firstName.trim().length > 0 && email.trim().length > 0;

  const inputClass = `${LT_MOBILE.inputBase} ${isKids ? LT_MOBILE.inputKids : LT_MOBILE.inputDefault}`;

  return (
    <LtStepTransition stepKey="email">
      <section className={`${LT_MOBILE.section} ${theme.surface}`}>
        {isKids ? (
          <div className="pointer-events-none absolute inset-0">
            <LtKidsDecor />
          </div>
        ) : null}

        <LtProgressHeader
          title="Level Test"
          sub={`${copy.lead} ${copy.accent}`}
          stepCurrent={LT_TOTAL_QUESTIONS}
          stepMax={LT_TOTAL_QUESTIONS}
          theme={theme}
        />

        <PageRail className="relative z-[1] mx-auto max-w-[640px] py-[clamp(28px,5vw,56px)]">
          <p className="mb-6 max-w-[48ch] font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
            {copy.sub}
          </p>

          <div className={isKids ? LT_MOBILE.stepCardKids : LT_MOBILE.stepCard}>
            <div className="mb-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef3ff] px-3 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-semibold text-primary">
                <LuMail className="size-3.5" aria-hidden />
                {copy.microFull}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e8f4] bg-[#f7f8fc] px-3 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-semibold text-[var(--color-text-muted)]">
                {copy.microBasic}
              </span>
            </div>

            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!canSubmit) return;
                onSubmit({ firstName: firstName.trim(), email: email.trim(), marketingOptIn: optIn });
              }}
            >
              <label className="flex flex-col gap-2">
                <span className="font-[family-name:var(--font-gotham)] text-[13px] font-bold uppercase tracking-[0.12em] text-navy">
                  {copy.firstName}
                </span>
                <div className="relative">
                  <LuUser
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-[var(--color-text-muted)]"
                    aria-hidden
                  />
                  <input
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-[family-name:var(--font-gotham)] text-[13px] font-bold uppercase tracking-[0.12em] text-navy">
                  {copy.email}
                </span>
                <div className="relative">
                  <LuMail
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-[var(--color-text-muted)]"
                    aria-hidden
                  />
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-[#e3e8f4] bg-[#f7f8fc] px-4 py-3.5 font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)] transition-colors has-[:checked]:border-primary has-[:checked]:bg-[#eef3ff]">
                <input
                  type="checkbox"
                  checked={optIn}
                  onChange={(e) => setOptIn(e.target.checked)}
                  className="mt-0.5 size-[18px] shrink-0 rounded-md border-2 border-[#c5d4f8] accent-primary"
                />
                {copy.optIn}
              </label>

              <div className={`mt-2 flex flex-col gap-3 ${LT_MOBILE.ctaStack}`}>
                <LtDuoButton theme={theme} type="submit" disabled={!canSubmit} className="max-w-none">
                  {copy.primary}
                </LtDuoButton>
                <LtDuoButton theme={theme} type="button" variant="secondary" onClick={onSkip} className="max-w-none">
                  {copy.secondary}
                </LtDuoButton>
              </div>
            </form>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[rgba(10,15,76,0.08)] bg-white/70 px-4 py-3.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#eef3ff] text-primary">
              <LuLock className="size-4" aria-hidden />
            </span>
            <div>
              <p className="font-[family-name:var(--font-gotham)] text-[14px] font-bold text-navy">
                {copy.trustLead}
              </p>
              <p className="mt-1 font-[family-name:var(--font-inter)] text-[13px] leading-[1.55] text-[var(--color-text-muted)]">
                {copy.trustSub}
              </p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-[family-name:var(--font-inter)] text-[13px]">
                <Link href="#" className="font-semibold text-primary underline-offset-2 hover:underline">
                  Privacy Policy
                </Link>
                <Link href="#" className="font-semibold text-primary underline-offset-2 hover:underline">
                  Terms and Conditions
                </Link>
              </p>
            </div>
          </div>
        </PageRail>
      </section>
    </LtStepTransition>
  );
}
