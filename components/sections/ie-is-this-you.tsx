"use client";

import { LuCheck, LuMinus } from "react-icons/lu";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { BridgeLine } from "@/components/patterns/bridge-line";
import { useScrollReveal } from "@/lib/motion";
import { IS_THIS_YOU_RIGHT, IS_THIS_YOU_NOT_YET } from "@/components/sections/_intensive-data";

/* ============================================================
   "Is this you?" — light-cool, asymmetric. Right / Not-yet columns +
   a frosted glass fit-card. Phase 1 reveal-safe (useScrollReveal).
   ============================================================ */

export function IeIsThisYou() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(96px,12vw,150px)] text-navy"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(80%_55%_at_100%_0%,rgba(217,228,252,0.6)_0%,transparent_55%)]" />
      </div>

      <PageRail className="relative z-[1]">
        {/* asymmetric header */}
        <div className="grid grid-cols-1 gap-8 min-[900px]:grid-cols-2 min-[900px]:items-end">
          <div data-reveal>
            <div className="mb-4">
              <Eyebrow tick={false}>The right rhythm</Eyebrow>
            </div>
            <CaretScrub
              lead="Intensive isn't"
              accent="for everyone."
              size="clamp(28px, 4vw, 46px)"
            />
          </div>
          <p
            data-reveal
            className="max-w-[440px] font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,18px)] leading-[1.62] text-[var(--color-text-muted)] min-[900px]:justify-self-end min-[900px]:text-right"
          >
            And that's the point. It works when the rhythm fits you.
          </p>
        </div>

        {/* two columns */}
        <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[700px]:grid-cols-2">
          <div
            data-reveal
            className="rounded-[24px] border border-[rgba(37,99,235,0.16)] bg-white p-7 shadow-[0_18px_50px_-28px_rgba(10,15,76,0.22)] sm:p-9"
          >
            <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(17px,1.7vw,20px)] font-bold text-navy">
              Right if you
            </h3>
            <ul className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
              {IS_THIS_YOU_RIGHT.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue-soft text-primary">
                    <LuCheck className="size-[14px]" strokeWidth={2.5} aria-hidden />
                  </span>
                  <span className="font-[family-name:var(--font-inter)] text-[15px] leading-[1.5] text-[rgba(10,15,76,0.78)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal
            className="rounded-[24px] border border-[rgba(10,15,76,0.08)] bg-[rgba(255,255,255,0.55)] p-7 shadow-[0_18px_50px_-30px_rgba(10,15,76,0.16)] backdrop-blur-sm sm:p-9"
          >
            <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(17px,1.7vw,20px)] font-bold text-[rgba(10,15,76,0.55)]">
              Not yet if you
            </h3>
            <ul className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
              {IS_THIS_YOU_NOT_YET.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[rgba(10,15,76,0.06)] text-[rgba(10,15,76,0.5)]">
                    <LuMinus className="size-[14px]" strokeWidth={2.5} aria-hidden />
                  </span>
                  <span className="font-[family-name:var(--font-inter)] text-[15px] leading-[1.5] text-[var(--color-text-muted)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* fit card */}
        <div
          data-reveal
          className="mt-6 rounded-[24px] border border-[rgba(37,99,235,0.18)] bg-[linear-gradient(120deg,#2563eb_0%,#1d3fd6_100%)] p-7 text-white shadow-[0_24px_60px_-30px_rgba(37,99,235,0.6)] sm:p-9"
        >
          <p className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(17px,1.9vw,22px)] font-bold leading-snug">
            Pick the rhythm that makes your effort compound — not the one that just
            looks harder.
          </p>
        </div>

        {/* bridge continues — climb that levels off ("the right level") */}
        <BridgeLine
          shape="climb"
          on="light"
          className="mt-[clamp(28px,4vw,48px)] h-[48px] w-full"
        />
      </PageRail>
    </section>
  );
}
