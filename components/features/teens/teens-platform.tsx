"use client";

import { Eyebrow } from "@/components/core/eyebrow";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { DarkBandStars } from "@/components/decor/dark-band-stars";
import { PageRail } from "@/components/core/page-rail";
import { TEENS_PLATFORM_POINTS } from "@/components/features/teens/_teens-data";
import { TEENS_DARK_SECTION, TEENS_GLASS, TeensSectionCtas } from "@/components/features/teens/teens-ui";
import { useScrollReveal } from "@/lib/motion";

export function TeensPlatform() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className={TEENS_DARK_SECTION}>
      <DarkBandStars density={0.65} />
      <PageRail className="relative z-[1]">
        <div className="grid items-start gap-[clamp(40px,6vw,64px)] min-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div data-reveal className="max-w-[520px]">
            <Eyebrow dark>Platform experience</Eyebrow>
            <HedCursorEntry
              className="mt-5"
              as="h2"
              tone="dark"
              align="left"
              lead="Still makes sense "
              accent="between lessons."
              size="clamp(28px, 4.2vw, 48px)"
            />
            <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,18px)] leading-[1.65] text-[#aab2e0]">
              Teens lose momentum when class, materials, and next steps live in different places. Bridgeway keeps the key parts of the course more connected.
            </p>
          </div>

          <div className="grid gap-3.5 min-[600px]:grid-cols-2">
            {TEENS_PLATFORM_POINTS.map((point) => (
              <article
                key={point.label}
                data-reveal
                className={`${TEENS_GLASS} p-[clamp(20px,2.4vw,26px)]`}
              >
                <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[16px] font-bold text-white">
                  {point.label}
                </h3>
                <p className="mt-2 m-0 font-[family-name:var(--font-inter)] text-[14.5px] leading-[1.6] text-[#9aa0d8]">
                  {point.detail}
                </p>
              </article>
            ))}
          </div>
        </div>

        <TeensSectionCtas dark />
      </PageRail>
    </section>
  );
}
