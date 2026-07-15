"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { Eyebrow } from "@/components/core/eyebrow";
import { Button } from "@/components/core/button";
import ScrollReveal from "@/components/core/scroll-reveal";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { useGSAP, heroReveal } from "@/lib/motion";

export function WbHero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!, { h1: false });
    },
    { scope },
  );

  return (
    <HeroDark minHeight={680} bottomRounded>
      <div
        ref={scope}
        className="mx-auto flex max-w-[1000px] flex-col items-center px-[clamp(20px,5vw,80px)] pb-[clamp(80px,10vw,120px)] pt-[clamp(64px,9vw,110px)] text-center"
      >
        <div data-reveal>
          <Eyebrow dark>Why Bridgeway</Eyebrow>
        </div>

        <HedCursorEntry
          className="mt-[30px] max-w-[880px]"
          as="h1"
          align="center"
          tone="dark"
          immediate
          lead="A"
          accent="better system."
          size="clamp(40px, 7vw, 76px)"
          style={{ lineHeight: 1.02, letterSpacing: "-0.03em", textWrap: "balance" }}
        />

        <div className="mt-[26px] max-w-[600px]">
          <ScrollReveal
            as="div"
            baseOpacity={0.1}
            enableBlur
            baseRotation={3}
            blurStrength={4}
            size="clamp(16px, 2vw, 20px)"
            color="#aab2e0"
            textClassName="!font-normal !leading-[1.6] text-center"
          >
            English improves faster when the whole path holds together.
          </ScrollReveal>
        </div>

        <div data-reveal className="mt-[42px] flex flex-wrap justify-center gap-3.5">
          <Button variant="primary">Get Started</Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Test Your Level
          </Button>
        </div>
      </div>
    </HeroDark>
  );
}
