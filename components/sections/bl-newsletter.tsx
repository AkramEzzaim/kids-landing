"use client";

import { useState } from "react";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { MediaSlot } from "@/components/patterns/media-slot";
import { BorderGlow } from "@/components/ui/border-glow";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";
import { BLOG_NEWSLETTER } from "@/components/sections/_blog-data";

const GLOW_FORM = {
  tone: "light" as const,
  glowColor: "221 83 58",
  borderRadius: 28,
  glowRadius: 30,
  glowIntensity: 1.25,
  coneSpread: 30,
  animated: false,
  colors: ["#2563eb", "#7da0ff", "#d9e4fc"],
  fillOpacity: 0.68,
};

export function BlNewsletter() {
  const ref = useScrollReveal<HTMLElement>();
  const [checked, setChecked] = useState(false);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#d9e4fc_0%,#eef1f8_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_0%,rgba(37,99,235,0.14)_0%,transparent_60%)]"
        aria-hidden
      />
      <PageRail className="relative z-[1]">
        <div className="grid items-center gap-[clamp(32px,5vw,56px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,480px)]">
          <div>
            <div data-reveal>
              <Eyebrow tick={false}>Newsletter</Eyebrow>
            </div>
            <HedCursorEntry
              className="mt-4"
              lead={BLOG_NEWSLETTER.lead}
              accent={BLOG_NEWSLETTER.accent}
              size="clamp(28px, 4.2vw, 46px)"
            />
            <p
              data-reveal
              className="mt-4 max-w-[480px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.6vw,17px)] leading-[1.62] text-[var(--color-text-muted)]"
            >
              {BLOG_NEWSLETTER.sub}
            </p>
            <p
              data-reveal
              className="mt-3 max-w-[440px] font-[family-name:var(--font-inter)] text-[14px] leading-[1.62] text-[var(--color-text-muted)]"
            >
              {BLOG_NEWSLETTER.body}
            </p>
            <div data-reveal className="mt-8 hidden min-[900px]:block">
              <MediaSlot
                label={BLOG_NEWSLETTER.mediaLabel}
                ratio="16/10"
                rounded={24}
                className="w-full max-w-[520px] border border-[rgba(10,15,76,0.08)] shadow-[0_28px_70px_-40px_rgba(10,15,76,0.22)]"
              />
            </div>
          </div>

          <BorderGlow {...GLOW_FORM} className="shadow-[0_28px_70px_-36px_rgba(10,15,76,0.22)]">
            <form
              data-reveal
              className="rounded-[26px] bg-white/90 p-[clamp(24px,3vw,32px)] backdrop-blur-sm"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-4">
                <label className="flex flex-col gap-2 text-left">
                  <span className="font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[rgba(10,15,76,0.55)]">
                    {BLOG_NEWSLETTER.firstName}
                  </span>
                  <input
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    className="h-12 rounded-[14px] border border-[rgba(10,15,76,0.12)] bg-white px-4 font-[family-name:var(--font-inter)] text-[15px] text-navy outline-none transition-[border-color,box-shadow] focus:border-primary focus:ring-2 focus:ring-[rgba(37,99,235,0.2)]"
                  />
                </label>
                <label className="flex flex-col gap-2 text-left">
                  <span className="font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.12em] text-[rgba(10,15,76,0.55)]">
                    {BLOG_NEWSLETTER.email}
                  </span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    className="h-12 rounded-[14px] border border-[rgba(10,15,76,0.12)] bg-white px-4 font-[family-name:var(--font-inter)] text-[15px] text-navy outline-none transition-[border-color,box-shadow] focus:border-primary focus:ring-2 focus:ring-[rgba(37,99,235,0.2)]"
                  />
                </label>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 text-left">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => setChecked(event.target.checked)}
                  className="mt-1 size-4 shrink-0 accent-[var(--color-primary)]"
                />
                <span className="font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)]">
                  {BLOG_NEWSLETTER.checkbox}
                </span>
              </label>

              <div className="mt-6 flex flex-col items-start gap-3">
                <MagneticButton variant="primary" strength={0.45}>
                  {BLOG_NEWSLETTER.cta}
                </MagneticButton>
                <p className="m-0 font-[family-name:var(--font-inter)] text-[12px] text-[rgba(10,15,76,0.45)]">
                  {BLOG_NEWSLETTER.micro}
                </p>
              </div>
            </form>
          </BorderGlow>
        </div>

        <div data-reveal className="mt-8 min-[900px]:hidden">
          <MediaSlot
            label={BLOG_NEWSLETTER.mediaLabel}
            ratio="16/10"
            rounded={24}
            className="w-full border border-[rgba(10,15,76,0.08)] shadow-[0_28px_70px_-40px_rgba(10,15,76,0.22)]"
          />
        </div>
      </PageRail>
    </section>
  );
}
