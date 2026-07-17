"use client";

import { useRef } from "react";
import { LuArrowRight, LuPlay } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { BorderGlow } from "@/components/core/border-glow";
import { Placeholder } from "@/components/core/placeholder";
import { SplitText, TITLE_SPLIT, SUB_SPLIT } from "@/components/core/split-text";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import {
  gsap,
  useScrollReveal,
  useMotionMedia,
  convergeReveal,
  scrubDrift,
} from "@/lib/motion";

const CHIPS = ["Less confusion", "Less wasted energy", "Better continuity"];

/** Light frosted BorderGlow for the outcome chips (blue edge trace). */
const GLOW_CHIP = {
  tone: "light" as const,
  borderRadius: 16,
  glowRadius: 20,
  coneSpread: 30,
  animated: false,
  backgroundColor: "rgba(255,255,255,0.55)",
};

/**
 * "When your schedule is full, just a better path." — the platform band from
 * the Adults design: blue gradient washes over a light field, the split
 * two-tone headline (left lead, right-dropped close), platform copy + CTAs,
 * three outcome chips, and the platform walkthrough video (asset handoff —
 * Placeholder block with a play chip).
 *
 * Motion: header rides the scrub-linked inOut reveal; chips converge in on
 * scroll progression (house card signature); the video frame grows into
 * place on a scrubbed enter and its face drifts gently through the transit.
 * Reduced motion: static composition.
 */
export function AdultsPlatform() {
  const section = useRef<HTMLElement>(null);
  const head = useScrollReveal<HTMLDivElement>({ mode: "inOut" });
  const chips = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLDivElement>(null);

  useMotionMedia(section, {
    motion: () => {
      const cleanups: (() => void)[] = [];

      if (chips.current) {
        const converge = convergeReveal(chips.current, ".pf-chip");
        if (converge) cleanups.push(converge);
      }

      // Video frame grows into place as it enters the viewport.
      if (video.current) {
        const grow = gsap.fromTo(
          video.current,
          { scale: 0.92, y: 64 },
          {
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: video.current,
              start: "top 96%",
              end: "top 42%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
        cleanups.push(() => {
          grow.scrollTrigger?.kill();
          grow.kill();
        });

        // ...and its inner face drifts through the rest of the transit.
        const face = video.current.querySelector<HTMLElement>(".pf-video-face");
        if (face) cleanups.push(scrubDrift(face, { from: { y: 26 }, to: { y: -26 }, trigger: video.current }));
      }

      return () => cleanups.forEach((fn) => fn());
    },
  });

  return (
    <section
      ref={section}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-white py-[clamp(80px,10vw,130px)] text-navy"
    >
      {/* Gradient washes — vivid blue corners melting into the light field */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(70%_55%_at_0%_0%,rgba(109,141,255,0.75)_0%,rgba(109,141,255,0)_62%),radial-gradient(60%_50%_at_100%_4%,rgba(74,99,232,0.65)_0%,rgba(74,99,232,0)_60%),radial-gradient(55%_45%_at_0%_100%,rgba(147,167,245,0.45)_0%,rgba(147,167,245,0)_60%),radial-gradient(60%_45%_at_100%_88%,rgba(109,141,255,0.5)_0%,rgba(109,141,255,0)_62%)]"
      />

      <PageRail className="relative z-[1]">
        {/* Header — split two-tone headline, scrub-linked reveal in/out */}
        <div ref={head} className="flex flex-col">
          <h2 className="flex flex-col font-[family-name:var(--font-gotham)] text-[clamp(40px,6.5vw,84px)] font-bold leading-[1.02] tracking-[-0.025em]">
            <span className="block self-start text-left">
              <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="When your" className="block text-navy" />
              <SplitText
                {...TITLE_SPLIT}
                tag="span"
                textAlign="left"
                text="schedule is full,"
                className="block bg-[linear-gradient(180deg,#2563eb_0%,#3b82f6_100%)] bg-clip-text text-transparent"
              />
            </span>
            <span className="mt-[clamp(24px,4vw,56px)] block max-w-[5.4em] self-end text-left min-[900px]:mr-[6%]">
              <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="Just a better path." className="text-navy" />
            </span>
          </h2>

          <SplitText
            {...SUB_SPLIT}
            tag="p"
            textAlign="left"
            text="Bridgeway’s platform helps adult learners keep the course clearer, easier to follow, and less fragmented between lessons."
            className="mt-[clamp(28px,4vw,48px)] max-w-[420px] font-[family-name:var(--font-inter)] text-[clamp(13.5px,1.2vw,15px)] leading-[1.6] text-text-muted"
          />

          <div data-reveal className="mt-[clamp(18px,2.2vw,26px)] flex flex-wrap gap-3">
            <Button variant="primary" icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}>
              Get started
            </Button>
            <Button
              variant="ghost"
              href={LEVEL_TEST_HREF}
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Test your level
            </Button>
          </div>
        </div>

        {/* Outcome chips — converge on scroll progression */}
        <div
          ref={chips}
          className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-4 min-[640px]:grid-cols-3 min-[900px]:gap-[clamp(24px,6vw,96px)]"
        >
          {CHIPS.map((chip) => (
            <div key={chip} className="pf-chip will-change-transform">
              <BorderGlow {...GLOW_CHIP} className="backdrop-blur-md shadow-[0_18px_40px_-28px_rgba(10,15,76,0.4)]">
                <p className="rounded-[15px] px-7 py-[18px] text-center font-[family-name:var(--font-gotham)] text-[clamp(15px,1.3vw,18px)] font-semibold text-navy">
                  {chip}
                </p>
              </BorderGlow>
            </div>
          ))}
        </div>

        {/* Platform walkthrough video — asset handoff (Placeholder block) */}
        <div
          ref={video}
          className="relative mt-[clamp(40px,5vw,72px)] aspect-video w-full overflow-hidden rounded-[clamp(16px,2vw,26px)] shadow-[0_50px_100px_-48px_rgba(10,15,76,0.55)] will-change-transform"
        >
          {/* Oversized face — the ±26px drift stays inside the clipped frame */}
          <div className="pf-video-face absolute inset-x-0 -inset-y-10 min-[900px]:will-change-transform">
            <Placeholder className="h-full w-full" iconSize={40} />
          </div>
          <span className="absolute left-1/2 top-1/2 z-[1] grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white/20 text-white backdrop-blur-md transition-transform duration-300 hover:scale-110">
            <LuPlay className="size-7 fill-current" aria-hidden />
          </span>
        </div>
      </PageRail>
    </section>
  );
}
