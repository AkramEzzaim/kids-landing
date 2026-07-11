"use client";

import { useState } from "react";
import { LuTriangleAlert } from "react-icons/lu";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { TLG_PLACEMENT_PANELS } from "@/components/teens/levels/_teens-levels-data";
import { TEENS_LIGHT_SECTION, TeensCourseCtas } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[rgba(10,15,76,0.08)] py-3.5 last:border-b-0">
      <span className="font-[family-name:var(--font-inter)] text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
        {label}
      </span>
      <span className="font-[family-name:var(--font-gotham)] text-[clamp(14px,1.4vw,16px)] font-bold text-navy">
        {value}
      </span>
    </div>
  );
}

export function TlgPlacement() {
  const ref = useScrollReveal<HTMLElement>();
  const [active, setActive] = useState(0);
  const panel = TLG_PLACEMENT_PANELS[active] ?? TLG_PLACEMENT_PANELS[0];

  return (
    <section
      ref={ref}
      className={`${TEENS_LIGHT_SECTION} bg-[linear-gradient(180deg,#ffffff_0%,#f0f4ff_52%,#e8eeff_100%)] py-[clamp(96px,12vw,140px)]`}
    >
      <PageRail className="relative z-[1]">
        <header className="max-w-[920px]">
          <div data-reveal className="mb-4">
            <Eyebrow tick={false}>Placement for teens</Eyebrow>
          </div>
          <HedCursorEntry
            lead="Start in the "
            accent="right group."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <div className="mt-6 flex justify-end max-[899px]:justify-start">
            <p className="m-0 max-w-[480px] text-right font-[family-name:var(--font-inter)] text-[16px] leading-[1.68] text-[var(--color-text-muted)] max-[899px]:text-left">
              Wrong level hurts confidence, participation, and pace.
            </p>
          </div>
        </header>

        <div
          data-reveal
          className="mt-[clamp(40px,5vw,56px)] grid gap-[clamp(28px,4vw,40px)] min-[900px]:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)]"
        >
          <nav className="flex flex-row gap-2 overflow-x-auto pb-1 min-[900px]:flex-col min-[900px]:overflow-visible">
            {TLG_PLACEMENT_PANELS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-left font-[family-name:var(--font-inter)] text-[13px] font-medium transition-colors duration-300 min-[900px]:rounded-[14px] min-[900px]:px-5 min-[900px]:py-3.5 min-[900px]:text-[14px] ${
                  active === i
                    ? "border-primary bg-primary text-white shadow-[0_12px_32px_-14px_rgba(37,99,235,0.55)]"
                    : "border-[rgba(10,15,76,0.1)] bg-white/70 text-[var(--color-text-muted)] hover:border-[rgba(37,99,235,0.22)] hover:text-navy"
                }`}
              >
                {item.menuTitle}
              </button>
            ))}
          </nav>

          <article className="overflow-hidden rounded-[var(--radius-card)] border border-[rgba(10,15,76,0.08)] bg-white shadow-[0_24px_60px_-34px_rgba(10,15,76,0.14)]">
            <div className="border-b border-[rgba(10,15,76,0.06)] bg-[linear-gradient(180deg,#f8faff_0%,#ffffff_100%)] p-[clamp(24px,3vw,32px)]">
              {panel.points ? (
                <>
                  <p className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.2vw,26px)] font-bold leading-snug text-navy">
                    {panel.headline}
                  </p>
                  <p className="mt-3 m-0 font-[family-name:var(--font-inter)] text-[16px] leading-[1.68] text-[var(--color-text-muted)]">
                    {panel.body}
                  </p>
                  <ul className="mt-6 m-0 grid list-none gap-3 p-0 min-[600px]:grid-cols-2">
                    {panel.points.map((point) => (
                      <li
                        key={point.term}
                        className="flex items-start gap-3 rounded-[14px] border border-[rgba(10,15,76,0.08)] bg-[#f5f7fc] p-4"
                      >
                        <IconBadge icon={point.icon} tone="soft" size={36} />
                        <div>
                          <p className="m-0 font-[family-name:var(--font-gotham)] text-[15px] font-bold text-navy">
                            {point.term}
                          </p>
                          <p className="mt-1 m-0 font-[family-name:var(--font-inter)] text-[13.5px] leading-[1.55] text-[var(--color-text-muted)]">
                            {point.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="flex gap-4">
                  <span
                    className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-[rgba(37,99,235,0.08)] text-primary"
                    aria-hidden
                  >
                    <LuTriangleAlert size={18} strokeWidth={2.25} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.2vw,26px)] font-bold leading-snug text-navy">
                      {panel.headline}
                    </p>
                    <p className="mt-3 m-0 font-[family-name:var(--font-inter)] text-[16px] leading-[1.68] text-[var(--color-text-muted)]">
                      {panel.body}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {panel.metrics ? (
              <div className="px-[clamp(24px,3vw,32px)] py-2">
                {panel.metrics.map((metric) => (
                  <MetricRow key={metric.label} {...metric} />
                ))}
              </div>
            ) : null}

            <p className="m-0 border-t border-[rgba(10,15,76,0.06)] px-[clamp(24px,3vw,32px)] py-5 font-[family-name:var(--font-inter)] text-[15px] leading-[1.72] text-[rgba(10,15,76,0.55)]">
              {panel.caption}
            </p>
          </article>
        </div>

        <div data-reveal className="mt-8 max-w-[720px]">
          <ScrollReveal
            as="div"
            enableBlur
            baseOpacity={0.1}
            baseRotation={2}
            blurStrength={3}
            size="clamp(18px,2vw,22px)"
            color="var(--color-navy)"
            textClassName="!font-[family-name:var(--font-gotham)] !font-bold !leading-[1.35] !tracking-[-0.02em]"
          >
            The right group protects progress and motivation.
          </ScrollReveal>
        </div>

        <TeensCourseCtas />
      </PageRail>
    </section>
  );
}
