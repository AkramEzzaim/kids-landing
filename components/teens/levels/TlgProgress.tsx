"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { TLG_PROGRESS_POINTS } from "@/components/teens/levels/_teens-levels-data";
import { TEENS_LIGHT_SECTION, TeensCourseCtas } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TlgProgress() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${TEENS_LIGHT_SECTION} bg-[linear-gradient(180deg,#eef2ff_0%,#e6ebf6_100%)]`}
    >
      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[720px]">
          <Eyebrow tick={false}>Structured progress</Eyebrow>
          <HedCursorEntry
            className="mt-5"
            lead="Progress feels real when the "
            accent="path is clear."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
            Teens stay motivated when the course makes sense and movement feels visible.
          </p>
        </div>

        <div className="mt-[clamp(40px,5vw,56px)] grid gap-3.5 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {TLG_PROGRESS_POINTS.map((point, i) => (
            <article
              key={point.title}
              data-reveal
              className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[rgba(10,15,76,0.08)] bg-white/85 p-[clamp(22px,2.6vw,28px)] backdrop-blur-sm min-[1100px]:last:col-span-1"
            >
              <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[rgba(10,15,76,0.4)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
                {point.title}
              </h3>
              <p className="m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] text-[var(--color-text-muted)]">
                {point.body}
              </p>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-8 max-w-[720px]">
          <ScrollReveal
            as="div"
            enableBlur
            baseOpacity={0.1}
            baseRotation={2}
            blurStrength={3}
            size="clamp(17px,1.8vw,20px)"
            color="var(--color-navy)"
            textClassName="!font-[family-name:var(--font-gotham)] !font-bold !leading-[1.35] !tracking-[-0.02em]"
          >
            Motivation improves when the course feels directional, not random.
          </ScrollReveal>
        </div>

        <TeensCourseCtas />
      </PageRail>
    </section>
  );
}
