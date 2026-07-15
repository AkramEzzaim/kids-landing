"use client";

import { Button } from "@/components/core/button";
import { TEENS_CTAS, TEENS_COURSE_CTAS, TEENS_INTENSIVE_CTAS } from "@/components/features/teens/_teens-data";

export const TEENS_LIGHT_SECTION =
  "relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#ffffff_0%,#f3f6ff_48%,#eef2ff_100%)] py-[clamp(80px,10vw,120px)] text-navy";

export const TEENS_DARK_SECTION =
  "relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_48%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white";

export const TEENS_GLASS =
  "rounded-[var(--radius-card)] border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.07)] backdrop-blur-[16px] backdrop-saturate-[1.35] shadow-[0_18px_50px_-24px_rgba(0,0,0,0.35)]";

export function TeensSectionCtas({ dark = false }: { dark?: boolean }) {
  return (
    <div
      data-reveal
      className="mt-[clamp(36px,4vw,48px)] flex flex-wrap gap-3.5"
    >
      <Button variant="primary">{TEENS_CTAS.primary}</Button>
      <Button variant="ghost" dark={dark}>
        {TEENS_CTAS.secondary}
      </Button>
    </div>
  );
}

export function TeensCourseCtas({ dark = false }: { dark?: boolean }) {
  const { primary, secondary, primaryHint, secondaryHint } = TEENS_COURSE_CTAS;
  return (
    <div data-reveal className="mt-[clamp(36px,4vw,48px)]">
      <div className="flex flex-wrap gap-3.5">
        <Button variant="primary">{primary}</Button>
        <Button variant="ghost" dark={dark}>
          {secondary}
        </Button>
      </div>
      <p className="mt-3 max-w-[640px] font-[family-name:var(--font-inter)] text-[12.5px] leading-[1.55] text-[var(--color-text-muted)]">
        <span className="text-navy/80">{primary}:</span> {primaryHint}
        <span className="mx-2 text-[rgba(10,15,76,0.2)]" aria-hidden>
          ·
        </span>
        <span className="text-navy/80">{secondary}:</span> {secondaryHint}
      </p>
    </div>
  );
}

export function TeensCourseCtasDark() {
  const { primary, secondary, primaryHint, secondaryHint } = TEENS_COURSE_CTAS;
  return (
    <div data-reveal className="mt-[clamp(36px,4vw,48px)]">
      <div className="flex flex-wrap gap-3.5">
        <Button variant="primary">{primary}</Button>
        <Button variant="ghost" dark>
          {secondary}
        </Button>
      </div>
      <p className="mt-3 max-w-[640px] font-[family-name:var(--font-inter)] text-[12.5px] leading-[1.55] text-[#7b82b8]">
        <span className="text-[#aab2e0]">{primary}:</span> {primaryHint}
        <span className="mx-2 text-[rgba(255,255,255,0.15)]" aria-hidden>
          ·
        </span>
        <span className="text-[#aab2e0]">{secondary}:</span> {secondaryHint}
      </p>
    </div>
  );
}

export function TeensIntensiveCtas({ dark = false }: { dark?: boolean }) {
  const { primary, secondary, primaryHint, secondaryHint } = TEENS_INTENSIVE_CTAS;
  const hintClass = dark
    ? "text-[#7b82b8]"
    : "text-[var(--color-text-muted)]";
  const labelClass = dark ? "text-[#aab2e0]" : "text-navy/80";

  return (
    <div data-reveal className="mt-[clamp(36px,4vw,48px)]">
      <div className="flex flex-wrap gap-3.5">
        <Button variant="primary">{primary}</Button>
        <Button variant="ghost" dark={dark}>
          {secondary}
        </Button>
      </div>
      <p className={`mt-3 max-w-[640px] font-[family-name:var(--font-inter)] text-[12.5px] leading-[1.55] ${hintClass}`}>
        <span className={labelClass}>{primary}:</span> {primaryHint}
        <span
          className={`mx-2 ${dark ? "text-[rgba(255,255,255,0.15)]" : "text-[rgba(10,15,76,0.2)]"}`}
          aria-hidden
        >
          ·
        </span>
        <span className={labelClass}>{secondary}:</span> {secondaryHint}
      </p>
    </div>
  );
}

export function TeensHeroBadge({ children }: { children: React.ReactNode }) {
  return (
    <span data-reveal className="hero-badge">
      <span className="hero-badge-dot" />
      {children}
    </span>
  );
}
