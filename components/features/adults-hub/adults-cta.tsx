"use client";

import { Fragment, useRef } from "react";
import { LuArrowRight, LuDot } from "react-icons/lu";
import dynamic from "next/dynamic";
import { Button } from "@/components/core/button";
import { SplitText, TITLE_SPLIT, SUB_SPLIT } from "@/components/core/split-text";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";

// Client-only WebGL backdrop — code-split so ogl + shader stay out of the
// route's initial bundle; the navy radial beneath covers the load gap.
const Aurora = dynamic(() => import("@/components/decor/aurora"), { ssr: false });
import { gsap, useMotionMedia, registerGsap, M } from "@/lib/motion";

registerGsap();

const PROOF_POINTS = [
  "8-week core course",
  "intensive option",
  "private lessons",
  "14-day refund policy",
];

/**
 * Final CTA — the full-viewport closer ("Choose an English path that moves
 * you forward"): a rounded stage card under an Aurora curtain (react-bits,
 * brand blues) waving along the top edge, silver Gotham headline, white +
 * outline pill CTAs, and the proof-point row.
 *
 * Motion: the stage card scales up into place on scroll progression
 * (scrubbed + reversible) as the section fills the viewport. Reduced motion
 * / no-JS: static full-size card, canvas hidden (resting state = final
 * state).
 */
export function AdultsCta() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useMotionMedia(section, {
    motion: () => {
      const sec = section.current;
      const el = stage.current;
      if (!sec || !el) return;
      const tween = gsap.fromTo(
        el,
        { scale: 0.86, y: 72, autoAlpha: 0.35 },
        {
          scale: 1,
          y: 0,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top bottom",
            end: "top top",
            scrub: M.scrub,
            invalidateOnRefresh: true,
          },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(el, { clearProps: "transform,opacity,visibility" });
      };
    },
  });

  return (
    <section
      ref={section}
      className="relative h-[100svh] min-h-[640px] w-full p-[clamp(10px,1.5vw,20px)]"
    >
      {/* Stage card — GSAP scales this into place on scroll progression */}
      <div
        ref={stage}
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[clamp(18px,2.5vw,32px)] px-[clamp(20px,4vw,48px)] text-center text-white will-change-transform [background:radial-gradient(110%_110%_at_50%_0%,#0b1150_0%,#060b38_52%,#03062a_100%)]"
      >
        {/* Aurora backdrop — brand-blue curtain waving along the top edge */}
        <div aria-hidden className="pointer-events-none absolute inset-0 motion-reduce:hidden">
          <Aurora
            colorStops={["#2563eb", "#a6c8ff", "#3b82f6"]}
            amplitude={1.1}
            blend={0.55}
            speed={0.7}
          />
        </div>

        <div className="pointer-events-none relative z-[1] flex max-w-[1080px] flex-col items-center [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          <SplitText
            {...TITLE_SPLIT}
            tag="h2"
            text="Choose an English path that moves you forward"
            className="font-[family-name:var(--font-gotham)] text-[clamp(38px,6.5vw,92px)] font-bold leading-[1.06] tracking-[-0.025em] bg-[linear-gradient(180deg,#e9ecf9_0%,#aab2d6_100%)] bg-clip-text text-transparent"
          />

          <SplitText
            {...SUB_SPLIT}
            tag="p"
            text="If you want clearer levels, stronger speaking, and a more organised learning experience built around adult life, start here."
            className="mt-[clamp(20px,2.6vw,32px)] max-w-[640px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,19px)] leading-[1.6] text-[#b7bfe2]"
          />

          <div className="mt-[clamp(28px,3.6vw,44px)] flex flex-wrap justify-center gap-4">
            <Button variant="ghost" icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}>
              Get started
            </Button>
            <Button
              variant="ghost"
              dark
              href={LEVEL_TEST_HREF}
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Test your level
            </Button>
          </div>

          <p className="mt-[clamp(20px,2.6vw,32px)] flex flex-wrap items-center justify-center font-[family-name:var(--font-inter)] text-[clamp(12px,1.1vw,13.5px)] leading-[1.5] text-[#9aa3cf]">
            {PROOF_POINTS.map((point, i) => (
              <Fragment key={point}>
                {i > 0 ? <LuDot className="size-5 shrink-0 text-[#7da0ff]" aria-hidden /> : null}
                <span>{point}</span>
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
