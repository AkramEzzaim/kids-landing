"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import {
  TIE_FAMILY_WANTS,
  TIE_WHEN_MAKES_SENSE,
} from "@/components/teens/intensive/_teens-intensive-data";
import { TEENS_LIGHT_SECTION, TeensIntensiveCtas } from "@/components/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 font-[family-name:var(--font-inter)] text-[15px] leading-[1.55] text-[var(--color-text)]"
        >
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function TieWhen() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${TEENS_LIGHT_SECTION} bg-[linear-gradient(180deg,#ffffff_0%,#f0f4ff_52%,#e8eeff_100%)]`}
    >
      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[720px]">
          <Eyebrow tick={false}>When intensive fits</Eyebrow>
          <HedCursorEntry
            className="mt-5"
            lead="Not for every teen. "
            accent="For the right rhythm."
            size="clamp(28px, 4.2vw, 48px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
            For learners who benefit from higher weekly frequency, not the default path.
          </p>
        </div>

        <div className="mt-[clamp(40px,5vw,56px)] grid gap-4 min-[900px]:grid-cols-2">
          <article
            data-reveal
            className="rounded-[var(--radius-card)] border border-[rgba(37,99,235,0.12)] bg-[linear-gradient(180deg,#f3f6ff_0%,#e9eefc_100%)] p-[clamp(24px,3vw,32px)]"
          >
            <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
              Makes sense when
            </h3>
            <div className="mt-5">
              <BulletList items={TIE_WHEN_MAKES_SENSE} />
            </div>
          </article>

          <article
            data-reveal
            className="rounded-[var(--radius-card)] border border-[rgba(10,15,76,0.08)] bg-white/85 p-[clamp(24px,3vw,32px)] backdrop-blur-sm"
          >
            <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
              Also suits families who want
            </h3>
            <div className="mt-5">
              <BulletList items={TIE_FAMILY_WANTS} />
            </div>
          </article>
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
            Not whether intensive sounds better. Whether the learner is ready.
          </ScrollReveal>
        </div>

        <TeensIntensiveCtas />
      </PageRail>
    </section>
  );
}
