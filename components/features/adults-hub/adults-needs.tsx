"use client";

import { useRef, type ComponentType } from "react";
import {
  LuArrowRight,
  LuBookOpenCheck,
  LuClock,
  LuCompass,
  LuSpeech,
  LuWorkflow,
} from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { gsap, useScrollReveal, useMotionMedia, registerGsap } from "@/lib/motion";

registerGsap();

type IconType = ComponentType<{ className?: string }>;

type Need = {
  icon: IconType;
  title: string;
  body: string;
  /** Uppercase foot label — only the onboarding card carries one (mock). */
  note?: string;
  /**
   * Literal Tailwind classes. `pose` holds the resting fan slot (≥1200px:
   * absolute left/top + tilt) and the mild stacked tilt below it. Tilts use
   * the `transform` property (not Tailwind's independent `rotate`) so GSAP
   * reads them as `rotation` and owns the whole transform when animating.
   */
  pose: string;
  skin: string;
  badgePose: string;
  badgeSkin: string;
  dividerClass: string;
  bodyClass: string;
};

const BADGE_NAVY =
  "text-white ring-[3px] ring-white [background:linear-gradient(180deg,#1a2470_0%,#0a0f4c_100%)] shadow-[0_16px_30px_-14px_rgba(10,15,76,0.65)]";
const BADGE_PRIMARY =
  "text-white ring-[3px] ring-white [background:linear-gradient(180deg,#3b82f6_0%,#1e43cf_100%)] shadow-[0_16px_30px_-14px_rgba(37,99,235,0.6)]";
const BADGE_WHITE =
  "bg-white text-[#2563eb] shadow-[0_16px_30px_-14px_rgba(10,15,76,0.55)]";

const NEEDS: Need[] = [
  {
    icon: LuBookOpenCheck,
    title: "Better clarity from the start",
    body: "You should know your level, your best-fit course, and what the learning path looks like before you commit.",
    note: "Phase 01: Onboarding",
    pose: "z-[1] [transform:rotate(-1.5deg)] min-[1200px]:motion-safe:left-[calc(50%-620px)] min-[1200px]:motion-safe:top-[48px] min-[1200px]:motion-safe:[transform:rotate(4deg)]",
    skin: "bg-white border border-[#e8eaf4] shadow-[0_26px_55px_-32px_rgba(10,15,76,0.45)]",
    badgePose: "left-7 [transform:rotate(-8deg)]",
    badgeSkin: BADGE_NAVY,
    dividerClass: "text-navy/30",
    bodyClass: "text-text-muted",
  },
  {
    icon: LuClock,
    title: "A structure that respects real schedules",
    body: "The course needs to feel worth the time it takes, not like another loose commitment.",
    pose: "z-[2] [transform:rotate(2deg)] min-[1200px]:motion-safe:left-[calc(50%-390px)] min-[1200px]:motion-safe:top-[96px] min-[1200px]:motion-safe:[transform:rotate(-5deg)]",
    skin: "bg-[#d9e4fc] shadow-[0_26px_55px_-32px_rgba(10,15,76,0.4)]",
    badgePose: "left-1/2 [transform:translateX(-50%)_rotate(6deg)]",
    badgeSkin: BADGE_PRIMARY,
    dividerClass: "text-navy/30",
    bodyClass: "text-navy/75",
  },
  {
    icon: LuSpeech,
    title: "Better use of live time",
    body: "Adults need focused lessons that actually move speaking and confidence forward.",
    pose: "z-[3] [transform:rotate(-2deg)] min-[1200px]:motion-safe:left-[calc(50%-160px)] min-[1200px]:motion-safe:top-[16px] min-[1200px]:motion-safe:[transform:rotate(5deg)]",
    skin: "text-white [background:radial-gradient(130%_120%_at_20%_0%,#131d6b_0%,#0a1240_100%)] shadow-[0_34px_64px_-26px_rgba(4,8,44,0.6)]",
    badgePose: "right-7 [transform:rotate(-6deg)]",
    badgeSkin: BADGE_WHITE,
    dividerClass: "text-white/50",
    bodyClass: "text-white/75",
  },
  {
    icon: LuWorkflow,
    title: "More continuity between lessons",
    body: "Progress slows down when learning lives in scattered tools and disconnected sessions.",
    pose: "z-[4] [transform:rotate(2deg)] min-[1200px]:motion-safe:left-[calc(50%+70px)] min-[1200px]:motion-safe:top-[28px] min-[1200px]:motion-safe:[transform:rotate(-8deg)]",
    skin: "bg-[#c5c8ec] shadow-[0_26px_55px_-32px_rgba(10,15,76,0.45)]",
    badgePose: "left-7 [transform:rotate(5deg)]",
    badgeSkin: BADGE_NAVY,
    dividerClass: "text-navy/30",
    bodyClass: "text-navy/75",
  },
  {
    icon: LuCompass,
    title: "A stronger sense of direction",
    body: "Adults stay more engaged when the course feels organised and clearly built.",
    pose: "z-[5] [transform:rotate(-1.5deg)] min-[1200px]:motion-safe:left-[calc(50%+300px)] min-[1200px]:motion-safe:top-[64px] min-[1200px]:motion-safe:[transform:rotate(5deg)]",
    skin: "text-white [background:linear-gradient(165deg,#3b82f6_0%,#2563eb_45%,#1e43cf_100%)] shadow-[0_34px_64px_-26px_rgba(30,67,207,0.55)]",
    badgePose: "right-7 [transform:rotate(8deg)]",
    badgeSkin: BADGE_WHITE,
    dividerClass: "text-white/60",
    bodyClass: "text-white/85",
  },
];

/** Must match the fan card width class (`min-[1200px]:motion-safe:w-80`). */
const CARD_W = 320;
const HOVER_GAP = 110;
const CLUSTER_GAP = 150;

/**
 * "Adults don't need more content, just a better path" — the five needs from
 * the Adults design, presented as the Clio fanned service deck (ref:
 * ~/references/truus-awwwards, components/ServiceCards.jsx + styles/cards.css)
 * in the Bridgeway monochrome-blue palette. Rotated sticker badges stand in
 * for Clio's doodle stickers; the hand-drawn title underline and card
 * dividers carry over directly.
 *
 * ≥1200px + motion: CSS owns the resting fan; GSAP deals the deck out from a
 * centre pile on scroll progression (scrubbed + reversible), then the Clio
 * elastic hover spread takes over. Below 1200px / reduced motion: a static
 * stacked deck with mild alternating tilts (resting state = final state).
 */
export function AdultsNeeds() {
  const section = useRef<HTMLElement>(null);
  const head = useScrollReveal<HTMLDivElement>({ mode: "inOut" });
  const deck = useRef<HTMLDivElement>(null);

  // Clio title underline — both strokes draw in as the section arrives.
  useMotionMedia(section, {
    motion: () => {
      const paths = gsap.utils.toArray<SVGPathElement>(
        ".an-underline path",
        section.current ?? undefined,
      );
      if (!paths.length) return;
      const draw = gsap.from(paths, {
        drawSVG: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.3,
        scrollTrigger: {
          trigger: section.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
      return () => {
        draw.scrollTrigger?.kill();
        draw.kill();
      };
    },
  });

  useMotionMedia(section, {
    wide: () => {
      const wrap = deck.current;
      if (!wrap) return;
      const cards = gsap.utils.toArray<HTMLElement>(".an-card", wrap);
      if (cards.length < 2) return;

      // Read the CSS resting tilts before any tween renders — the deal
      // entrance starts cards upright, and the hover spread needs the
      // originals back.
      const restRot = cards.map((c) => Number(gsap.getProperty(c, "rotation")) || 0);

      // Entrance: the deck deals out from a centre pile into the CSS fan.
      const toCentre = (el: HTMLElement) =>
        wrap.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2);
      const deal = gsap.from(cards, {
        x: (_i: number, el: Element) => toCentre(el as HTMLElement),
        y: 48,
        rotation: 0,
        autoAlpha: 0,
        ease: "power2.out",
        stagger: { each: 0.07, from: "center" },
        scrollTrigger: {
          trigger: wrap,
          start: "top 85%",
          end: "top 30%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Hover: the Clio elastic spread (ref initCardAnimations) — the hovered
      // card straightens, lifts and grows; the rest cluster out to its sides
      // along their own tilt lines. Inert until the deal has fully fanned.
      let leaveTimeout: ReturnType<typeof setTimeout> | null = null;
      const fanned = () => (deal.scrollTrigger?.progress ?? 0) > 0.98;

      const spread = (index: number) => {
        const hovered = cards[index];
        gsap.to(hovered, {
          x: 0,
          y: 40 - hovered.offsetTop,
          rotation: 0,
          scale: 1.06,
          duration: 0.9,
          ease: "elastic.out(1, 0.5)",
          overwrite: "auto",
        });

        const hoveredLeft = hovered.offsetLeft;
        cards.forEach((card, i) => {
          if (i === index) return;
          const right = i > index;
          const order = right ? i - index - 1 : index - i - 1;
          const targetAbsLeft = right
            ? hoveredLeft + CARD_W + HOVER_GAP + order * CLUSTER_GAP
            : hoveredLeft - HOVER_GAP - CARD_W - order * CLUSTER_GAP;
          const targetX = right
            ? Math.max(targetAbsLeft - card.offsetLeft, 10)
            : Math.min(targetAbsLeft - card.offsetLeft, -10);
          const targetY = targetX * Math.tan(restRot[i] * (Math.PI / 180));
          gsap.to(card, {
            x: targetX,
            y: targetY,
            rotation: restRot[i],
            scale: 1,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
            overwrite: "auto",
          });
        });
      };

      const reset = () => {
        cards.forEach((card, i) =>
          gsap.to(card, {
            x: 0,
            y: 0,
            scale: 1,
            rotation: restRot[i],
            duration: 1,
            ease: "elastic.out(1, 0.5)",
            overwrite: "auto",
          }),
        );
      };

      const unbinders = cards.map((card, i) => {
        const onEnter = () => {
          if (!fanned()) return;
          if (leaveTimeout) {
            clearTimeout(leaveTimeout);
            leaveTimeout = null;
          }
          spread(i);
        };
        const onLeave = () => {
          if (!fanned()) return;
          leaveTimeout = setTimeout(reset, 80);
        };
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        return () => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        };
      });

      return () => {
        if (leaveTimeout) clearTimeout(leaveTimeout);
        unbinders.forEach((fn) => fn());
        deal.scrollTrigger?.kill();
        deal.kill();
        gsap.killTweensOf(cards);
        gsap.set(cards, { clearProps: "transform,opacity,visibility" });
      };
    },
  });

  return (
    <section
      ref={section}
      id="adults-needs"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#f5f6fa] py-[clamp(80px,10vw,130px)] text-navy"
    >
      <PageRail>
        {/* Header — scrub-linked reveal in/out */}
        <div ref={head} className="mx-auto flex max-w-[880px] flex-col items-center text-center">
          <h2
            data-reveal
            className="font-[family-name:var(--font-gotham)] text-[clamp(34px,5vw,64px)] font-bold leading-[1.08] tracking-[-0.02em] [text-wrap:balance]"
          >
            <span className="block text-navy">Adults don&rsquo;t need</span>
            <span className="block text-[#2563eb]">more content,</span>
            <span className="block text-navy">just a better path.</span>
          </h2>

          {/* Hand-drawn underline (ref title-underline-svg) — drawn on scroll */}
          <svg
            viewBox="0 0 159 17"
            fill="none"
            aria-hidden
            className="an-underline mt-[clamp(10px,1.2vw,16px)] w-[clamp(110px,12vw,160px)] text-[#2563eb]"
          >
            <path
              d="M1 12.1515C53.0771 5.7187 105.529 2.30552 158 1.93652"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M30.2672 15.9461C64.1899 12.8158 98.2663 11.3583 132.33 11.5735"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p
            data-reveal
            className="mt-[clamp(18px,2.2vw,26px)] max-w-[540px] font-[family-name:var(--font-inter)] text-[clamp(14px,1.25vw,16px)] leading-[1.6] text-text-muted"
          >
            For most adults, the problem is not effort. It is fragmented
            learning, weak course fit, and no clear route from one stage to
            the next.
          </p>

          <div
            data-reveal
            className="mt-[clamp(24px,3vw,34px)] flex flex-wrap justify-center gap-3.5"
          >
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

        {/* The needs deck — CSS owns the resting fan; GSAP deals and spreads it */}
        <div
          ref={deck}
          className="relative mt-[clamp(56px,7vw,96px)] flex flex-col items-center gap-9 min-[1200px]:motion-safe:block min-[1200px]:motion-safe:h-[600px]"
        >
          {NEEDS.map((need) => (
            <article
              key={need.title}
              className={`an-card group relative flex w-[min(84vw,360px)] flex-col justify-center gap-5 rounded-[18px] px-6 pb-7 pt-12 min-[1200px]:motion-safe:absolute min-[1200px]:motion-safe:min-h-[450px] min-[1200px]:motion-safe:w-80 min-[1200px]:motion-safe:cursor-pointer min-[1200px]:motion-safe:will-change-transform ${need.pose} ${need.skin}`}
            >
              {/* Sticker badge — Bridgeway's stand-in for the Clio doodles */}
              <span
                aria-hidden
                className={`absolute -top-7 z-10 grid size-14 place-items-center rounded-2xl ${need.badgePose} ${need.badgeSkin}`}
              >
                <need.icon className="size-6" />
              </span>

              <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(23px,1.9vw,27px)] font-bold leading-[1.12] tracking-[-0.01em]">
                {need.title}
              </h3>

              {/* Hand-drawn divider (ref card-divider-svg) */}
              <svg
                viewBox="0 0 300 11"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
                className={`h-[9px] w-full ${need.dividerClass}`}
              >
                <path
                  d="M2 7.8C78 3.4 176 2.1 298 2.9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M52 9.8C120 6.9 190 6 252 6.6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

              <p className={`font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] ${need.bodyClass}`}>
                {need.body}
              </p>

              {need.note ? (
                <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2563eb]">
                  {need.note}
                  <LuArrowRight className="size-3.5" aria-hidden />
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
