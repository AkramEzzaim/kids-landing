"use client";

import { HeroDark } from "@/components/shells/hero-dark";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { gsap, useScrollReveal, useMotionMedia } from "@/lib/motion";

/**
 * Adults hub hero — centered starfield composition (Figma "Adultos" frame):
 * two-line Gotham headline fading white → muted lavender down the block,
 * centered sub, Get started + Test your level CTAs. No eyebrow pill.
 */
export function AdultsHero() {
  const ref = useScrollReveal<HTMLDivElement>();

  // Leave: as the hero scrolls out (and the showcase card grows into its
  // space), the whole composition rises and fades on scroll progression.
  // Scrubbed + reversible; targets the container, so it never fights the
  // per-child [data-reveal] entrance.
  useMotionMedia(ref, {
    desktop: () => {
      const el = ref.current;
      const hero = el?.closest<HTMLElement>(".hero-dark");
      if (!el || !hero) return;
      const tween = gsap.to(el, {
        yPercent: -14,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "18% top",
          end: "bottom 55%",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
  });

  return (
    <HeroDark minHeight={760} bottomRounded>
      <div
        ref={ref}
        className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-[clamp(16px,2.5vw,28px)] pb-[clamp(96px,12vw,160px)] pt-[clamp(40px,6vw,72px)] text-center"
      >
        <h1
          data-reveal
          className="font-[family-name:var(--font-gotham)] text-[clamp(40px,7.5vw,92px)] font-bold leading-[1.04] tracking-[-0.02em] [text-wrap:balance]"
        >
          <span className="block bg-[linear-gradient(180deg,#ffffff_0%,#e2e6f7_100%)] bg-clip-text text-transparent">
            Online English courses built
          </span>
          <span className="block bg-[linear-gradient(180deg,#c9cfeb_0%,#8d96c4_100%)] bg-clip-text text-transparent">
            for adults with real lives
          </span>
        </h1>

        <p
          data-reveal
          className="mt-[clamp(22px,2.8vw,34px)] max-w-[620px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.9vw,18px)] leading-[1.65] text-[#b7bfe2]"
        >
          For adults who want clearer levels, better speaking, and a learning
          path that works around work, goals, and a full schedule.
        </p>

        <div
          data-reveal
          className="mt-[clamp(30px,4vw,44px)] flex flex-wrap justify-center gap-3.5"
        >
          <Button variant="primary" icon={null}>
            Get started
          </Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Test your level
          </Button>
        </div>
      </div>
    </HeroDark>
  );
}
