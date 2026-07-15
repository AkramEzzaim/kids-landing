"use client";

import { Eyebrow } from "@/components/core/eyebrow";
import { IconBadge } from "@/components/core/icon-badge";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { TEENS_CONFIDENCE_POINTS } from "@/components/features/teens/_teens-data";
import { TEENS_LIGHT_SECTION, TeensSectionCtas } from "@/components/features/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TeensConfidence() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${TEENS_LIGHT_SECTION} bg-[linear-gradient(180deg,#eef2ff_0%,#e6ebf6_100%)]`}
    >
      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[720px]">
          <Eyebrow tick={false}>Confidence + real communication</Eyebrow>
          <HedCursorEntry
            className="mt-5"
            lead="More speaking. "
            accent="Less hesitation."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
            The goal is not to know more about English. It is to use it with more confidence and less resistance.
          </p>
          <p className="mt-3 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text)]">
            Many teens understand more than they can say. When it is time to answer, explain, or keep a conversation going, the confidence is not there yet. Bridgeway closes that gap.
          </p>
        </div>

        <div className="mt-[clamp(40px,5vw,56px)] grid gap-4 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {TEENS_CONFIDENCE_POINTS.map((point) => (
            <article
              key={point.title}
              data-reveal
              className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[rgba(10,15,76,0.08)] bg-white/85 p-[clamp(22px,2.6vw,28px)] backdrop-blur-sm"
            >
              <IconBadge icon={point.icon} tone="soft" size={44} />
              <div>
                <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
                  {point.title}
                </h3>
                <p className="mt-2 m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] text-[var(--color-text-muted)]">
                  {point.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <TeensSectionCtas />
      </PageRail>
    </section>
  );
}
