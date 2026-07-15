"use client";

import { PageRail } from "@/components/core/page-rail";
import { useWbScrollFx } from "./wb-motion";

export function WbQuote() {
  const ref = useWbScrollFx<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative -mt-[var(--page-stack-gap)] overflow-hidden rounded-b-[var(--radius-section)] rounded-t-none bg-white pb-[clamp(56px,7vw,96px)] pt-[clamp(8px,1.5vw,20px)]"
    >
      <PageRail>
        <figure
          data-reveal
          className="relative mx-auto flex max-w-[1120px] flex-col items-center overflow-hidden rounded-[24px] px-[clamp(28px,6vw,120px)] py-[clamp(56px,8vw,110px)] text-center [background:radial-gradient(120%_140%_at_20%_0%,#e9edff_0%,#ffffff_45%,#dfe4ff_100%)]"
        >
          <span
            data-fx="rotate"
            data-fx-amt="16"
            className="pointer-events-none absolute left-[clamp(20px,5vw,90px)] top-[clamp(16px,3vw,40px)] font-[family-name:var(--font-gotham)] text-[clamp(80px,12vw,160px)] leading-none text-[#96a6e6]"
            aria-hidden
          >
            &ldquo;
          </span>
          <span
            data-fx="rotate"
            data-fx-amt="16"
            className="pointer-events-none absolute bottom-[clamp(0px,2vw,24px)] right-[clamp(20px,5vw,90px)] font-[family-name:var(--font-gotham)] text-[clamp(80px,12vw,160px)] leading-none text-[#96a6e6]"
            aria-hidden
          >
            &rdquo;
          </span>
          <blockquote data-fx="drift" data-fx-amt="4" className="relative max-w-[760px] font-[family-name:var(--font-gotham)] text-[clamp(24px,3.4vw,44px)] font-bold leading-[1.2] text-[#1723b2]">
            A serious learning experience should feel organised before class, during class,
            and after class.
          </blockquote>
        </figure>
      </PageRail>
    </section>
  );
}
