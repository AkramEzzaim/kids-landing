"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import {
  TIE_RHYTHM_NEEDS,
  TIE_RHYTHM_PROTECTS,
} from "@/components/teens/intensive/_teens-intensive-data";
import { TEENS_LIGHT_SECTION, TeensIntensiveCtas } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TieRhythm() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${TEENS_LIGHT_SECTION} bg-[linear-gradient(180deg,#eef2ff_0%,#e6ebf6_100%)]`}
    >
      <PageRail className="relative z-[1]">
        <div className="grid items-start gap-[clamp(40px,6vw,64px)] min-[900px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div data-reveal>
            <Eyebrow tick={false}>Rhythm + structure</Eyebrow>
            <HedCursorEntry
              className="mt-5"
              lead="Rhythm only works with "
              accent="clear structure."
              size="clamp(28px, 4.2vw, 48px)"
            />
            <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
              High frequency can feel powerful or chaotic. Structure makes the difference.
            </p>

            <div className="mt-6 rounded-[var(--radius-card)] border border-[rgba(10,15,76,0.08)] bg-white/85 p-[clamp(22px,2.6vw,28px)] backdrop-blur-sm">
              <p className="m-0 font-[family-name:var(--font-gotham)] text-[16px] font-bold text-navy">
                The intensive path works best when the learner gets
              </p>
              <ul className="mt-4 m-0 flex list-none flex-col gap-2.5 p-0">
                {TIE_RHYTHM_NEEDS.map((need) => (
                  <li
                    key={need}
                    className="flex items-start gap-2.5 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.55] text-[var(--color-text)]"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                    {need}
                  </li>
                ))}
              </ul>
              <p className="mt-4 m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                Platform and enrollment support that throughout.
              </p>
            </div>
          </div>

          <div data-reveal className="flex flex-col gap-3.5">
            <p className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
              What this protects
            </p>
            {TIE_RHYTHM_PROTECTS.map((item) => (
              <article
                key={item.label}
                className="flex items-start gap-3.5 rounded-[var(--radius-card)] border border-[rgba(10,15,76,0.08)] bg-white/85 p-[clamp(20px,2.4vw,26px)] backdrop-blur-sm"
              >
                <IconBadge icon={item.icon} tone="soft" size={40} />
                <div>
                  <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[16px] font-bold text-navy">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] text-[var(--color-text-muted)]">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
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
            A faster path only works when the learner is not fighting the system.
          </ScrollReveal>
        </div>

        <TeensIntensiveCtas />
      </PageRail>
    </section>
  );
}
