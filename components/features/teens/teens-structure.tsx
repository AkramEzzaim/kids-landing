"use client";

import { Eyebrow } from "@/components/core/eyebrow";
import { IconBadge } from "@/components/core/icon-badge";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { DarkBandStars } from "@/components/decor/dark-band-stars";
import { PageRail } from "@/components/core/page-rail";
import {
  TEENS_STRUCTURE_MEANS,
  TEENS_STRUCTURE_SPECS,
} from "@/components/features/teens/_teens-data";
import { TEENS_DARK_SECTION, TEENS_GLASS, TeensSectionCtas } from "@/components/features/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TeensStructure() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className={TEENS_DARK_SECTION}>
      <DarkBandStars density={0.75} />
      <PageRail className="relative z-[1]">
        <div className="grid items-start gap-[clamp(40px,6vw,72px)] min-[1000px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div data-reveal>
            <Eyebrow dark>Structured progression</Eyebrow>
            <HedCursorEntry
              className="mt-5"
              as="h2"
              tone="dark"
              align="left"
              lead="A clearer route "
              accent="forward."
              size="clamp(28px, 4.2vw, 48px)"
            />
            <p className="mt-4 max-w-[44ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[#aab2e0]">
              Built around progression, not casual attendance. Level logic, a stronger weekly rhythm, and a clear sense of what comes next.
            </p>

            <div className={`mt-8 ${TEENS_GLASS} p-[clamp(22px,2.8vw,30px)]`}>
              <p className="m-0 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa0d8]">
                Core structure
              </p>
              <ul className="mt-4 m-0 flex list-none flex-col gap-3.5 p-0">
                {TEENS_STRUCTURE_SPECS.map((spec) => (
                  <li key={spec.label} className="flex items-center gap-3">
                    <IconBadge icon={spec.icon} tone="navy" size={36} />
                    <span className="font-[family-name:var(--font-inter)] text-[15px] text-[#e0e7ff]">
                      {spec.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal className="flex flex-col gap-3.5">
            <p className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-[#eef2ff]">
              What structured progression means
            </p>
            {TEENS_STRUCTURE_MEANS.map((item, i) => (
              <article
                key={item.title}
                className={`${TEENS_GLASS} p-[clamp(20px,2.4vw,26px)]`}
              >
                <div className="flex items-start gap-4">
                  <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7b82b8]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[16px] font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] text-[#9aa0d8]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <TeensSectionCtas dark />
      </PageRail>
    </section>
  );
}
