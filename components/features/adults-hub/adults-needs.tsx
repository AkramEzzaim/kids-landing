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
import dynamic from "next/dynamic";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { BorderGlow } from "@/components/core/border-glow";
import { SplitText, TITLE_SPLIT, SUB_SPLIT } from "@/components/core/split-text";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";

// Client-only WebGL backdrop — code-split so ogl + shader stay out of the
// route's initial bundle; the navy radial beneath covers the load gap.
const Lightfall = dynamic(() => import("@/components/decor/lightfall"), { ssr: false });
import {
  gsap,
  ScrollTrigger,
  useScrollReveal,
  useMotionMedia,
  registerGsap,
  scrubDrift,
} from "@/lib/motion";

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
  /** Frosted fill behind the BorderGlow skin (rgba — backdrop shows through). */
  frost: string;
  badgePose: string;
  badgeSkin: string;
  /** Scrubbed parallax drift amplitude (px, sign = direction). */
  drift: number;
};

const BADGE_NAVY =
  "text-white ring-[3px] ring-white [background:linear-gradient(180deg,#1a2470_0%,#0a0f4c_100%)] shadow-[0_16px_30px_-14px_rgba(0,5,30,0.8)]";
const BADGE_PRIMARY =
  "text-white ring-[3px] ring-white [background:linear-gradient(180deg,#3b82f6_0%,#1e43cf_100%)] shadow-[0_16px_30px_-14px_rgba(37,99,235,0.6)]";
const BADGE_WHITE =
  "bg-white text-[#2563eb] shadow-[0_16px_30px_-14px_rgba(0,5,30,0.75)]";

const NEEDS: Need[] = [
  {
    icon: LuBookOpenCheck,
    title: "Better clarity from the start",
    body: "You should know your level, your best-fit course, and what the learning path looks like before you commit.",
    note: "Phase 01: Onboarding",
    pose: "z-[1] [transform:rotate(-1.5deg)] min-[1200px]:motion-safe:left-[calc(50%-620px)] min-[1200px]:motion-safe:top-[48px] min-[1200px]:motion-safe:[transform:rotate(4deg)]",
    frost: "rgba(255,255,255,0.07)",
    badgePose: "left-7 [transform:rotate(-8deg)]",
    badgeSkin: BADGE_NAVY,
    drift: 34,
  },
  {
    icon: LuClock,
    title: "A structure that respects real schedules",
    body: "The course needs to feel worth the time it takes, not like another loose commitment.",
    pose: "z-[2] [transform:rotate(2deg)] min-[1200px]:motion-safe:left-[calc(50%-390px)] min-[1200px]:motion-safe:top-[96px] min-[1200px]:motion-safe:[transform:rotate(-5deg)]",
    frost: "rgba(217,228,252,0.11)",
    badgePose: "left-1/2 [transform:translateX(-50%)_rotate(6deg)]",
    badgeSkin: BADGE_PRIMARY,
    drift: -26,
  },
  {
    icon: LuSpeech,
    title: "Better use of live time",
    body: "Adults need focused lessons that actually move speaking and confidence forward.",
    pose: "z-[3] [transform:rotate(-2deg)] min-[1200px]:motion-safe:left-[calc(50%-160px)] min-[1200px]:motion-safe:top-[16px] min-[1200px]:motion-safe:[transform:rotate(5deg)]",
    frost: "rgba(13,22,86,0.55)",
    badgePose: "right-7 [transform:rotate(-6deg)]",
    badgeSkin: BADGE_WHITE,
    drift: 44,
  },
  {
    icon: LuWorkflow,
    title: "More continuity between lessons",
    body: "Progress slows down when learning lives in scattered tools and disconnected sessions.",
    pose: "z-[4] [transform:rotate(2deg)] min-[1200px]:motion-safe:left-[calc(50%+70px)] min-[1200px]:motion-safe:top-[28px] min-[1200px]:motion-safe:[transform:rotate(-8deg)]",
    frost: "rgba(197,200,236,0.11)",
    badgePose: "left-7 [transform:rotate(5deg)]",
    badgeSkin: BADGE_NAVY,
    drift: -22,
  },
  {
    icon: LuCompass,
    title: "A stronger sense of direction",
    body: "Adults stay more engaged when the course feels organised and clearly built.",
    pose: "z-[5] [transform:rotate(-1.5deg)] min-[1200px]:motion-safe:left-[calc(50%+300px)] min-[1200px]:motion-safe:top-[64px] min-[1200px]:motion-safe:[transform:rotate(5deg)]",
    frost: "rgba(37,99,235,0.22)",
    badgePose: "right-7 [transform:rotate(8deg)]",
    badgeSkin: BADGE_WHITE,
    drift: 30,
  },
];

/** Frosted BorderGlow skin shared by all deck cards (blue edge trace). */
const GLOW_DECK = {
  tone: "dark" as const,
  glowColor: "217 91 65",
  borderRadius: 18,
  glowRadius: 26,
  glowIntensity: 0.9,
  coneSpread: 28,
  animated: false,
  colors: ["#60a5fa", "#93c5fd", "#2563eb"],
  fillOpacity: 0.4,
};

/** Must match the fan card width class (`min-[1200px]:motion-safe:w-80`). */
const CARD_W = 320;
const HOVER_GAP = 110;
const CLUSTER_GAP = 150;

/**
 * "Adults don't need more content, just a better path" — the five needs from
 * the Adults design, presented as the Clio fanned service deck (ref:
 * ~/references/truus-awwwards, components/ServiceCards.jsx + styles/cards.css)
 * on a dark Lightfall band: frosted-glass BorderGlow cards (backdrop-filter)
 * over the falling-streak canvas. Rotated sticker badges stand in for Clio's
 * doodle stickers; the hand-drawn title underline and card dividers carry
 * over directly.
 *
 * ≥1200px + motion: CSS owns the resting fan; GSAP deals the deck out from a
 * centre pile on scroll progression (scrubbed + reversible), each card's
 * inner face drifts on its own parallax rate through the section transit,
 * then the Clio elastic hover spread takes over. Below 1200px + motion: the
 * Truus mobile deal — the deck pins as a centred pile and each card flies up
 * onto it on its scroll slice. Reduced motion: a static stacked deck with
 * mild alternating tilts (resting state = final state) and no canvas.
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

      // Parallax: each card's inner face drifts at its own rate through the
      // viewport transit. Targets the inner wrapper so it never fights the
      // deal/hover transforms on the outer card.
      const drifts = cards.map((card, i) => {
        const inner = card.querySelector<HTMLElement>(".an-par");
        const amp = NEEDS[i]?.drift ?? 0;
        return inner
          ? scrubDrift(inner, {
              from: { y: amp },
              to: { y: -amp },
              trigger: wrap,
            })
          : () => {};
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
        drifts.forEach((fn) => fn());
        deal.scrollTrigger?.kill();
        deal.kill();
        gsap.killTweensOf(cards);
        gsap.set(cards, { clearProps: "transform,opacity,visibility" });
      };
    },

    // <1200px: the Truus mobile deal (ref ServiceCards.jsx, isMobile branch) —
    // the stacked list becomes a centred pile; the deck pins and each card
    // flies up from below the viewport onto the pile on its scroll slice,
    // keeping its resting tilt. Resting CSS stays the stacked list, so
    // reduced-motion / no-JS remain readable.
    compact: () => {
      const wrap = deck.current;
      if (!wrap) return;
      const cards = gsap.utils.toArray<HTMLElement>(".an-card", wrap);
      if (cards.length < 2) return;

      const restRot = cards.map((c) => Number(gsap.getProperty(c, "rotation")) || 0);
      const scrollPerCard = () => window.innerHeight * 0.75;
      const tallest = () => Math.max(...cards.map((c) => c.offsetHeight));

      gsap.set(wrap, { height: tallest() + 48 });
      cards.forEach((card, i) => {
        gsap.set(card, {
          position: "absolute",
          left: "50%",
          top: 24,
          xPercent: -50,
          y: i === 0 ? 0 : window.innerHeight * 1.1,
          rotation: restRot[i],
          zIndex: i + 1,
        });
      });

      const pin = ScrollTrigger.create({
        trigger: wrap,
        start: "top 12%",
        end: () => `+=${scrollPerCard() * (cards.length - 1)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      const flights = cards.map((card, i) => {
        if (i === 0) return null;
        return gsap.fromTo(
          card,
          { y: () => window.innerHeight * 1.1 },
          {
            y: 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrap,
              start: () => `top+=${(i - 1) * scrollPerCard()} 12%`,
              end: () => `top+=${i * scrollPerCard()} 12%`,
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      const onResize = () => {
        gsap.set(wrap, { height: tallest() + 48 });
        ScrollTrigger.refresh();
      };
      window.addEventListener("orientationchange", onResize);

      return () => {
        window.removeEventListener("orientationchange", onResize);
        flights.forEach((f) => {
          f?.scrollTrigger?.kill();
          f?.kill();
        });
        pin.kill();
        gsap.set(cards, { clearProps: "position,left,top,zIndex,transform,rotate" });
        gsap.set(wrap, { clearProps: "height" });
      };
    },
  });

  return (
    <section
      ref={section}
      id="adults-needs"
      className="relative overflow-hidden rounded-[var(--radius-section)] py-[clamp(80px,10vw,130px)] text-white [background:radial-gradient(90%_55%_at_50%_32%,#0d1656_0%,#070d3d_48%,#04082c_100%)]"
    >
      {/* Lightfall backdrop under a blue overlay — identical field to the
         useful band above, so the two dark sections read as one environment. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 motion-reduce:hidden">
          <Lightfall
            colors={["#a6c8ff", "#3b82f6", "#d9e4fc"]}
            backgroundColor="#1e43cf"
            speed={0.3}
            streakCount={1}
            streakWidth={1}
            streakLength={1.1}
            glow={0.7}
            density={0.45}
            twinkle={0.5}
            zoom={3}
            backgroundGlow={0.35}
            mouseInteraction={false}
            mixBlendMode="screen"
          />
        </div>
        <div className="absolute inset-0 [background:linear-gradient(180deg,rgba(10,18,64,0.45)_0%,rgba(7,13,61,0.55)_55%,rgba(4,8,44,0.7)_100%)]" />
      </div>

      <PageRail className="relative z-[1]">
        {/* Header — scrub-linked reveal in/out */}
        <div ref={head} className="mx-auto flex max-w-[880px] flex-col items-center text-center">
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(34px,5vw,64px)] font-bold leading-[1.08] tracking-[-0.02em]">
            <SplitText
              {...TITLE_SPLIT}
              tag="span"
              text="Adults don’t need"
              className="block bg-[linear-gradient(180deg,#ffffff_0%,#e6e9f8_100%)] bg-clip-text text-transparent"
            />
            <SplitText {...TITLE_SPLIT} tag="span" text="more content," className="block text-[#3b82f6]" />
            <SplitText
              {...TITLE_SPLIT}
              tag="span"
              text="just a better path."
              className="block bg-[linear-gradient(180deg,#e6e9f8_0%,#c9cfeb_100%)] bg-clip-text text-transparent"
            />
          </h2>

          {/* Hand-drawn underline (ref title-underline-svg) — drawn on scroll */}
          <svg
            viewBox="0 0 159 17"
            fill="none"
            aria-hidden
            className="an-underline mt-[clamp(10px,1.2vw,16px)] w-[clamp(110px,12vw,160px)] text-[#3b82f6]"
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

          <SplitText
            {...SUB_SPLIT}
            tag="p"
            text="For most adults, the problem is not effort. It is fragmented learning, weak course fit, and no clear route from one stage to the next."
            className="mt-[clamp(18px,2.2vw,26px)] max-w-[540px] font-[family-name:var(--font-inter)] text-[clamp(14px,1.25vw,16px)] leading-[1.6] text-[#b7bfe2]"
          />

          <div
            data-reveal
            className="mt-[clamp(24px,3vw,34px)] flex flex-wrap justify-center gap-3.5"
          >
            <Button variant="primary" icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}>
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
        </div>

        {/* The needs deck — CSS owns the resting fan; GSAP deals, drifts and
           spreads it */}
        <div
          ref={deck}
          className="relative mt-[clamp(56px,7vw,96px)] flex flex-col items-center gap-9 min-[1200px]:motion-safe:block min-[1200px]:motion-safe:h-[640px]"
        >
          {NEEDS.map((need) => (
            <article
              key={need.title}
              className={`an-card group relative w-[min(84vw,360px)] ${need.pose} min-[1200px]:motion-safe:absolute min-[1200px]:motion-safe:w-80 min-[1200px]:motion-safe:cursor-pointer min-[1200px]:motion-safe:will-change-transform`}
            >
              {/* Parallax face — scrubDrift owns this wrapper's y, so it never
                 fights the deal/hover transforms on the card itself */}
              <div className="an-par relative min-[1200px]:motion-safe:will-change-transform">
                {/* Sticker badge — Bridgeway's stand-in for the Clio doodles */}
                <span
                  aria-hidden
                  className={`absolute -top-7 z-10 grid size-14 place-items-center rounded-2xl ${need.badgePose} ${need.badgeSkin}`}
                >
                  <need.icon className="size-6" />
                </span>

                <BorderGlow {...GLOW_DECK} backgroundColor={need.frost} className="h-full backdrop-blur-md">
                  <div className="flex h-full flex-col justify-center gap-5 rounded-[17px] px-6 pb-7 pt-12 min-[1200px]:motion-safe:min-h-[450px]">
                    <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(23px,1.9vw,27px)] font-bold leading-[1.12] tracking-[-0.01em] text-white">
                      {need.title}
                    </h3>

                    {/* Hand-drawn divider (ref card-divider-svg) */}
                    <svg
                      viewBox="0 0 300 11"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden
                      className="h-[9px] w-full text-white/40"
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

                    <p className="font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[#b7bfe2]">
                      {need.body}
                    </p>

                    {need.note ? (
                      <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7da0ff]">
                        {need.note}
                        <LuArrowRight className="size-3.5" aria-hidden />
                      </p>
                    ) : null}
                  </div>
                </BorderGlow>
              </div>
            </article>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
