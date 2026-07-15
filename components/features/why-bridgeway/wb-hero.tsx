"use client";

import { HeroDark } from "@/components/shells/hero-dark";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { useWbScrollFx } from "./wb-motion";

/** Concentric glowing dot inside the hero eyebrow pill. */
function EyebrowDot() {
  return (
    <span className="relative grid size-4 place-items-center" aria-hidden>
      <span className="absolute size-4 rounded-full bg-[#2563eb]/25 blur-[2px]" />
      <span className="absolute size-[10px] rounded-full bg-[#2563eb]" />
      <span className="size-[5px] rounded-full bg-[#bcd0ff]" />
    </span>
  );
}

export function WbHero() {
  const ref = useWbScrollFx<HTMLDivElement>();

  return (
    <HeroDark minHeight={720} bottomRounded>
      <div
        ref={ref}
        className="mx-auto flex max-w-[1440px] flex-col items-center px-[clamp(16px,2.5vw,28px)] pb-[clamp(80px,10vw,120px)] pt-[clamp(48px,7vw,88px)] text-center"
      >
        <div
          data-reveal
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 backdrop-blur-sm"
        >
          <EyebrowDot />
          <span className="font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.18em] text-[#c3ccf5]">
            Why Bridgeway
          </span>
        </div>

        <h1
          data-reveal
          data-fx="drift"
          data-fx-amt="4"
          className="mt-[clamp(24px,3.5vw,34px)] font-[family-name:var(--font-gotham)] text-[clamp(42px,8vw,96px)] font-bold leading-[1.0] tracking-[-0.03em] [text-wrap:balance]"
        >
          <span className="block text-[#f3f6ff]">English improves faster</span>
          <span className="block text-white/55">inside a better system</span>
        </h1>

        <p
          data-reveal
          className="mt-[clamp(22px,2.6vw,30px)] max-w-[840px] font-[family-name:var(--font-inter)] text-[clamp(16px,2.1vw,20px)] leading-[1.6] text-[#aab2e0]"
        >
          Lessons alone do not build progress. Bridgeway connects placement, live
          classes, and follow-through into one path, so every step makes sense from
          the first week.
        </p>

        <div data-reveal className="mt-[clamp(34px,4.5vw,44px)] flex flex-wrap justify-center gap-3.5">
          <Button variant="primary">Get Started</Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Test Your Level
          </Button>
        </div>
      </div>
    </HeroDark>
  );
}
