"use client";

import { Eyebrow } from "@/components/core/eyebrow";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import { registerGsap, useScrollReveal, useMotionMedia, scrubDrift } from "@/lib/motion";

registerGsap();

const PROOF_CHIPS = ["CEFR", "Guided flow", "14-day refund"];

export function WbProof() {
  const ref = useScrollReveal<HTMLElement>();

  useMotionMedia(ref, {
    desktop: () =>
      scrubDrift(".wbpr-media", {
        from: { yPercent: 5 },
        to: { yPercent: -5 },
        trigger: ref.current,
        scrub: 0.8,
      }),
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail className="grid grid-cols-1 items-center gap-[clamp(32px,5vw,64px)] min-[900px]:grid-cols-[3fr_2fr]">
        <div className="order-2 min-[900px]:order-1">
          <div data-reveal>
            <Eyebrow>Trust from structure</Eyebrow>
          </div>
          <ul
            data-reveal
            className="m-0 mt-[clamp(24px,3vw,36px)] flex list-none flex-wrap gap-3 p-0"
          >
            {PROOF_CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-[rgba(10,15,76,0.15)] px-5 py-2.5 font-[family-name:var(--font-inter)] text-[14px] font-medium text-navy"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="wbpr-media order-1 min-[900px]:order-2">
          <MediaSlot label="Blueprint-like framework drafted on dark paper" ratio="4/5" />
        </div>
      </PageRail>
    </section>
  );
}
