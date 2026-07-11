"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { PageRail } from "@/components/ui/page-rail";
import {
  TLG_GROUP_BENEFITS,
  TLG_GROUP_FORMAT,
  TLG_GROUP_NEEDS,
} from "@/components/teens/levels/_teens-levels-data";
import { TEENS_DARK_SECTION, TEENS_GLASS, TeensCourseCtasDark } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TlgGroupLearning() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className={TEENS_DARK_SECTION}>
      <DarkBandStars density={0.7} />
      <PageRail className="relative z-[1]">
        <div className="grid items-start gap-[clamp(40px,6vw,72px)] min-[1000px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div data-reveal>
            <Eyebrow dark>Group learning</Eyebrow>
            <HedCursorEntry
              className="mt-5"
              as="h2"
              tone="dark"
              align="left"
              lead="Speaking feels easier, "
              accent="not harder."
              size="clamp(28px, 4.2vw, 48px)"
            />
            <p className="mt-4 max-w-[44ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[#aab2e0]">
              For many teens, confidence grows faster in a strong small group than in solo study.
            </p>

            <div className={`mt-8 ${TEENS_GLASS} p-[clamp(22px,2.8vw,30px)]`}>
              <p className="m-0 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa0d8]">
                Teen learners often need
              </p>
              <ul className="mt-4 m-0 flex list-none flex-col gap-2.5 p-0">
                {TLG_GROUP_NEEDS.map((need) => (
                  <li
                    key={need}
                    className="flex items-center gap-2.5 font-[family-name:var(--font-inter)] text-[14.5px] text-[#e0e7ff]"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    {need}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`mt-4 ${TEENS_GLASS} p-[clamp(22px,2.8vw,30px)]`}>
              <p className="m-0 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa0d8]">
                Group format
              </p>
              <ul className="mt-4 m-0 flex list-none flex-col gap-3 p-0">
                {TLG_GROUP_FORMAT.map((item) => (
                  <li key={item.label} className="flex items-center gap-3">
                    <IconBadge icon={item.icon} tone="navy" size={34} />
                    <span className="font-[family-name:var(--font-inter)] text-[15px] text-[#e0e7ff]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal className="flex flex-col gap-3.5">
            <p className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-[#eef2ff]">
              What this helps with
            </p>
            {TLG_GROUP_BENEFITS.map((item) => (
              <article key={item.title} className={`${TEENS_GLASS} p-[clamp(20px,2.4vw,26px)]`}>
                <div className="flex items-start gap-3.5">
                  <IconBadge icon={item.icon} tone="navy" size={40} />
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

        <TeensCourseCtasDark />
      </PageRail>
    </section>
  );
}
