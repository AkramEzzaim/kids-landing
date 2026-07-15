"use client";

import { Eyebrow } from "@/components/core/eyebrow";
import { IconBadge } from "@/components/core/icon-badge";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { TEENS_WHY_POINTS } from "@/components/features/teens/_teens-data";
import { TEENS_LIGHT_SECTION, TeensSectionCtas } from "@/components/features/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TeensWhy() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className={TEENS_LIGHT_SECTION}>
      <PageRail className="relative z-[1]">
        <div className="grid items-start gap-[clamp(40px,6vw,72px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div data-reveal className="max-w-[640px]">
            <Eyebrow tick={false}>Why this works for teens</Eyebrow>
            <HedCursorEntry
              className="mt-5"
              lead="English that feels "
              accent="usable."
              size="clamp(28px, 4.2vw, 48px)"
            />
            <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
              At this stage, the problem is rarely exposure. It is low confidence, weak level fit, low speaking frequency, and a path that stays too passive.
            </p>
            <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text)]">
              Many teens know some English already but still hesitate or lose momentum. This path makes English feel more usable, more serious, and more worth the effort.
            </p>
            <TeensSectionCtas />
          </div>

          <div
            data-reveal
            className="rounded-[var(--radius-card)] border border-[rgba(37,99,235,0.12)] bg-[linear-gradient(180deg,#f3f6ff_0%,#e9eefc_100%)] p-[clamp(24px,3vw,32px)]"
          >
            <p className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
              Why this works better
            </p>
            <ul className="mt-5 m-0 flex list-none flex-col gap-4 p-0">
              {TEENS_WHY_POINTS.map((point) => (
                <li key={point.label} className="flex items-center gap-3.5">
                  <IconBadge icon={point.icon} tone="soft" size={40} />
                  <span className="font-[family-name:var(--font-inter)] text-[15px] leading-[1.5] text-[var(--color-text)]">
                    {point.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
