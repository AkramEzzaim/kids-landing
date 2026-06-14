"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { useScrollReveal } from "@/lib/motion";
import { INTENSIVE_MEANS } from "@/components/sections/_intensive-data";

/* ============================================================
   "What 'intensive' actually means here" — navy.
   Phase 1: static visible card row (reveal-safe). Phase 2 turns this into
   the one horizontal-scroll track.
   ============================================================ */

export function IeIntensiveMeans() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-[#eaeefc]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]" />
      </div>

      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[720px]">
          <div className="mb-4">
            <Eyebrow dark tick={false}>What changes</Eyebrow>
          </div>
          <HedCursorEntry
            lead="What changes —"
            accent="and what doesn't."
            tone="dark"
            size="clamp(28px, 4vw, 46px)"
          />
        </div>

        <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[760px]:grid-cols-3">
          {INTENSIVE_MEANS.map((item) => (
            <article
              key={item.title}
              data-reveal
              className="ie-means-card flex flex-col rounded-[24px] border border-[rgba(160,178,255,0.16)] bg-[rgba(217,228,252,0.05)] p-7 backdrop-blur-sm sm:p-8"
            >
              <IconBadge icon={item.icon} size={52} tone="blue" />
              <h3 className="mt-5 font-[family-name:var(--font-gotham)] text-[clamp(18px,1.9vw,22px)] font-bold leading-tight text-[#eef2ff]">
                {item.title}
              </h3>
              <p className="mt-3 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,16px)] leading-[1.6] text-[#aab2e0]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <p
          data-reveal
          className="mt-[clamp(36px,4vw,52px)] text-center font-[family-name:var(--font-gotham)] text-[clamp(20px,2.6vw,30px)] font-bold tracking-[-0.02em] text-[#eef2ff]"
        >
          Speed isn't the product.{" "}
          <span className="text-[#7da0ff]">Rhythm is.</span>
        </p>
      </PageRail>
    </section>
  );
}
