"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import {
  TLG_BRIDGE_LEVELS,
  TLG_PATHWAY_LEVELS,
  TLG_STARTING_STEPS,
} from "@/components/teens/levels/_teens-levels-data";
import { TEENS_LIGHT_SECTION, TeensCourseCtas } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";
import { LuLayers, LuSparkles } from "react-icons/lu";

const STEP_TILES = [
  "bg-white border border-[rgba(10,15,76,0.08)]",
  "bg-blue-soft border border-[rgba(37,99,235,0.14)]",
  "bg-primary border border-[rgba(255,255,255,0.2)]",
  "bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] border border-[rgba(255,255,255,0.12)]",
] as const;

const STEP_TEXT = [
  { step: "text-[rgba(10,15,76,0.45)]", title: "text-navy", body: "text-[var(--color-text-muted)]" },
  { step: "text-[rgba(10,15,76,0.45)]", title: "text-navy", body: "text-[var(--color-text-muted)]" },
  { step: "text-white/70", title: "text-white", body: "text-[rgba(255,255,255,0.88)]" },
  { step: "text-white/60", title: "text-[#eef2ff]", body: "text-[#aab2e0]" },
] as const;

export function TlgStarting() {
  const ref = useScrollReveal<HTMLElement>();
  const [active, setActive] = useState(0);

  return (
    <section
      ref={ref}
      className={`${TEENS_LIGHT_SECTION} py-[clamp(96px,12vw,140px)]`}
    >
      <PageRail className="relative z-[1]">
        <header className="max-w-[720px]">
          <div data-reveal className="mb-4">
            <Eyebrow tick={false}>Starting level</Eyebrow>
          </div>
          <HedCursorEntry
            lead="How we find the "
            accent="right level."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
            Free level test or Get Started. Fewer bad placements, better fit from day one.
          </p>
        </header>

        <div
          className="mt-[clamp(40px,5vw,56px)] grid gap-3 min-[900px]:grid-cols-4"
          onMouseLeave={() => setActive(0)}
        >
          {TLG_STARTING_STEPS.map((step, i) => {
            const text = STEP_TEXT[i] ?? STEP_TEXT[0];
            const Icon = step.icon;
            const isActive = active === i;
            return (
              <article
                key={step.num}
                data-reveal
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
                className={`flex min-h-[clamp(280px,32vw,360px)] cursor-pointer flex-col justify-between rounded-[clamp(24px,2.8vw,36px)] p-[clamp(20px,2.4vw,26px)] shadow-[0_24px_60px_-34px_rgba(10,15,76,0.18)] transition-[flex,box-shadow,transform] duration-500 min-[900px]:min-h-[420px] ${
                  STEP_TILES[i] ?? STEP_TILES[0]
                } ${isActive ? "min-[900px]:scale-[1.02] min-[900px]:shadow-[0_28px_72px_-28px_rgba(10,15,76,0.28)]" : ""}`}
              >
                <span
                  className={`font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.16em] ${text.step}`}
                >
                  Step {step.num}
                </span>
                <div>
                  <div className="mb-4 flex items-start gap-3">
                    <IconBadge icon={Icon} tone={i >= 2 ? "soft" : "blue"} size={44} />
                    <h3
                      className={`m-0 font-[family-name:var(--font-gotham)] text-[clamp(17px,1.7vw,22px)] font-bold leading-snug ${text.title}`}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p
                    className={`m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] transition-opacity duration-300 ${
                      text.body
                    } ${isActive ? "opacity-100" : "opacity-80"}`}
                  >
                    {step.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div
          data-reveal
          className="mt-[clamp(48px,6vw,72px)] overflow-hidden rounded-[clamp(28px,3.5vw,40px)] border border-[rgba(10,15,76,0.08)] bg-[linear-gradient(180deg,#f7f8fb_0%,#eef1f6_52%,#f3f5f9_100%)] p-[clamp(28px,4vw,40px)]"
        >
          <div className="grid items-center gap-8 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div>
              <p className="m-0 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                Level framework
              </p>
              <HedCursorEntry
                className="mt-3"
                lead="Teens pathway: "
                accent="A1 to C2"
                size="clamp(24px, 3.2vw, 36px)"
              />
              <p className="mt-3 m-0 font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-[var(--color-text-muted)]">
                CEFR-based. Bridge levels A2+ and B2+ where needed.
              </p>
            </div>

            <div className="rounded-[20px] border border-[rgba(255,255,255,0.58)] bg-[rgba(255,255,255,0.42)] p-5 shadow-[0_24px_56px_-32px_rgba(10,15,76,0.2)] backdrop-blur-[16px]">
              <div className="flex flex-wrap gap-1.5">
                {TLG_PATHWAY_LEVELS.map((level) => (
                  <span
                    key={level}
                    className="rounded-full border border-[rgba(255,255,255,0.5)] bg-[rgba(255,255,255,0.38)] px-2.5 py-1 font-[family-name:var(--font-gotham)] text-[12px] font-bold text-primary backdrop-blur-[10px]"
                  >
                    {level}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3">
                {TLG_BRIDGE_LEVELS.map((level) => (
                  <span
                    key={level}
                    className="grid size-11 place-items-center rounded-full border border-[rgba(37,99,235,0.25)] bg-[linear-gradient(145deg,rgba(37,99,235,0.92)_0%,rgba(29,78,216,0.88)_100%)] text-[12px] font-bold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.55)]"
                  >
                    {level}
                  </span>
                ))}
                <span className="grid size-11 place-items-center rounded-full border border-[rgba(255,255,255,0.55)] bg-[rgba(255,255,255,0.48)] text-primary backdrop-blur-[12px]">
                  <LuLayers size={18} strokeWidth={2.2} aria-hidden />
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-[12px] border border-[rgba(255,255,255,0.42)] bg-[rgba(255,255,255,0.28)] px-3 py-2 backdrop-blur-sm">
                <LuSparkles size={14} className="shrink-0 text-primary" aria-hidden />
                <p className="m-0 font-[family-name:var(--font-inter)] text-[12px] leading-snug text-[var(--color-text-muted)]">
                  CEFR progression across the teen route
                </p>
              </div>
            </div>
          </div>
        </div>

        <TeensCourseCtas />
      </PageRail>
    </section>
  );
}
