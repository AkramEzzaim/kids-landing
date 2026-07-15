"use client";

import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { useWbScrollFx } from "./wb-motion";

export function WbFinalCta() {
  const ref = useWbScrollFx<HTMLElement>();

  return (
    <section
      ref={ref}
      id="final-cta"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#00053e] py-[clamp(96px,13vw,160px)] text-white"
    >
      {/* Flowing blue light ribbons */}
      <div
        data-fx="rotate"
        data-fx-amt="20"
        className="pointer-events-none absolute -left-[20%] top-[-30%] size-[70%] rounded-full opacity-80 blur-[90px] [background:radial-gradient(circle,#2f6bff_0%,rgba(47,107,255,0)_70%)]"
        aria-hidden
      />
      <div
        data-fx="rotate"
        data-fx-amt="24"
        className="pointer-events-none absolute -right-[20%] bottom-[-35%] size-[75%] rounded-full opacity-70 blur-[100px] [background:radial-gradient(circle,#1e43cf_0%,rgba(30,67,207,0)_70%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[45%] -translate-x-1/2 -translate-y-1/2 rotate-[18deg] opacity-40 blur-[80px] [background:linear-gradient(90deg,rgba(96,165,250,0)_0%,#4f8cff_50%,rgba(96,165,250,0)_100%)]"
        aria-hidden
      />

      <PageRail className="relative flex flex-col items-center text-center">
        <CaretScrub
          lead="Choose the system, not"
          once
          accent="just the lesson"
          tone="dark"
          align="center"
          size="clamp(36px,6.4vw,80px)"
          style={{ lineHeight: 1.03 }}
          className="mx-auto max-w-[900px]"
        />

        <CaretScrub
          as="p"
          align="center"
          lead="If you want English learning with stronger structure, clearer progression, and a better-built online experience, start here."
          once
          size="clamp(16px,1.8vw,19px)"
          color="#c3ccf5"
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontWeight: 400,
            letterSpacing: "normal",
            lineHeight: 1.55,
          }}
          className="mx-auto mt-7 max-w-[620px]"
        />

        <div data-reveal className="mt-[clamp(32px,4.5vw,48px)] flex flex-wrap justify-center gap-3.5">
          <Button variant="primary" className="text-[18px]">
            Get Started
          </Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF} className="text-[18px]">
            Test Your Level
          </Button>
        </div>

        <p
          data-reveal
          className="mt-6 font-[family-name:var(--font-inter)] text-[14px] text-[#9aa0d8]"
        >
          Start with a free level test or guided recommendation.
        </p>
      </PageRail>
    </section>
  );
}
