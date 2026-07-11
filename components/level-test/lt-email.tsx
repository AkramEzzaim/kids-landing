"use client";

import { useState } from "react";
import Link from "next/link";
import { PageRail } from "@/components/ui/page-rail";
import { LtStepTransition } from "./lt-step-transition";
import { LtDuoButton } from "./lt-duo-button";
import { LtKidsDecor } from "./lt-kids-decor";
import { getLtTheme } from "./_lt-theme";
import { LT_COPY } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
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

  const inputClass =
    "h-[52px] w-full rounded-2xl border-2 bg-white px-4 font-[family-name:var(--font-inter)] text-[16px] text-navy outline-none focus:ring-2 " +
    (isKids
      ? "border-[#93c5fd] focus:border-primary focus:ring-[rgba(37,99,235,0.25)]"
      : "border-[rgba(10,15,76,0.12)] focus:border-primary focus:ring-[rgba(37,99,235,0.25)]");

  return (
    <LtStepTransition stepKey="email">
      <section className={`relative overflow-x-hidden rounded-[var(--radius-section)] ${theme.surface}`}>
        {isKids ? (
          <div className="pointer-events-none absolute inset-0">
            <LtKidsDecor />
          </div>
        ) : null}
        <PageRail className="relative z-[1] mx-auto max-w-[640px] py-[clamp(40px,7vw,88px)]">
          <h1 className="font-[family-name:var(--font-gotham)] text-[clamp(26px,6.5vw,44px)] font-bold leading-[1.1] text-navy">
            {copy.lead}{" "}
            <span className="text-primary">{copy.accent}</span>
          </h1>
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
            {copy.sub}
          </p>

          <form
            className="mt-8 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!firstName.trim() || !email.trim()) return;
              onSubmit({ firstName: firstName.trim(), email: email.trim(), marketingOptIn: optIn });
            }}
          >
            <label className="flex flex-col gap-2">
              <span className="font-[family-name:var(--font-inter)] text-[14px] font-semibold text-navy">
                {copy.firstName}
              </span>
              <input
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-[family-name:var(--font-inter)] text-[14px] font-semibold text-navy">
                {copy.email}
              </span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex items-start gap-3 font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)]">
              <input
                type="checkbox"
                checked={optIn}
                onChange={(e) => setOptIn(e.target.checked)}
                className="mt-1 size-4 rounded border-[rgba(10,15,76,0.2)]"
              />
              {copy.optIn}
            </label>

            <div className={`mt-4 flex flex-col items-stretch gap-3 ${LT_MOBILE.ctaStack}`}>
              <LtDuoButton theme={theme} type="submit" className="max-w-none">
                {copy.primary}
              </LtDuoButton>
              <button
                type="button"
                onClick={onSkip}
                className={`border-none bg-transparent px-2 py-3 font-[family-name:var(--font-inter)] text-[14px] font-semibold text-[var(--color-text-muted)] underline-offset-2 hover:text-navy hover:underline ${LT_MOBILE.touchTarget}`}
              >
                {copy.secondary}
              </button>
            </div>
          </form>

          <div className="mt-8 rounded-[20px] border-2 border-[rgba(10,15,76,0.06)] bg-white/80 p-5">
            <p className="font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
              {copy.trustLead}
            </p>
            <p className="mt-2 font-[family-name:var(--font-inter)] text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
              {copy.trustSub}
            </p>
            <p className="mt-4 flex flex-wrap gap-4 font-[family-name:var(--font-inter)] text-[14px]">
              <Link href="#" className="font-semibold text-primary underline-offset-2 hover:underline">
                Privacy Policy
              </Link>
              <Link href="#" className="font-semibold text-primary underline-offset-2 hover:underline">
                Terms and Conditions
              </Link>
            </p>
          </div>
        </PageRail>
      </section>
    </LtStepTransition>
  );
}
