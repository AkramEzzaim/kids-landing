"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HeroDark } from "@/components/shells/hero-dark";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import {
  FloatingTextChips,
  type FloatPlacement,
  type TextChip,
} from "@/components/core/floating-stat-chips";
import { Button } from "@/components/core/button";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  LuCalendarDays,
  LuClock,
  LuRefreshCcw,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import {
  registerGsap,
  gsap,
  useGSAP,
  heroReveal,
  M,
  MQ,
} from "@/lib/motion";

registerGsap();

const KIDS_SPEC_CHIPS: TextChip[] = [
  { icon: LuCalendarDays, text: "8 weeks" },
  { icon: LuRefreshCcw, text: "3 classes/week" },
  { icon: LuClock, text: "60 min" },
  { icon: LuUsers, text: "groups of 5–8" },
  { icon: LuWallet, text: "2990 MDL" },
];

/** Scattered across the full hero — organic positions, bounce + parallax. */
const KIDS_FLOAT_PLACEMENTS: FloatPlacement[] = [
  {
    placement: "top-[20%] left-[1%] min-[900px]:left-[2%]",
    rotate: "-rotate-[4deg]",
    depth: 0.46,
    hideMobile: true,
  },
  {
    placement: "top-[42%] left-[6%] min-[900px]:left-[12%]",
    rotate: "rotate-[3deg]",
    depth: 0.6,
  },
  {
    placement: "bottom-[24%] left-[1%] min-[900px]:left-[5%]",
    rotate: "-rotate-[2deg]",
    depth: 0.54,
    hideMobile: true,
  },
  {
    placement: "top-[30%] right-[1%] min-[900px]:right-[4%]",
    rotate: "rotate-[5deg]",
    depth: 0.72,
  },
  {
    placement: "bottom-[12%] right-[3%] min-[900px]:right-[7%]",
    rotate: "-rotate-[3deg]",
    depth: 0.9,
  },
];

const DECOR_STARS = [
  "left-[8%] top-[14%]",
  "right-[10%] top-[22%]",
  "left-[18%] bottom-[28%]",
  "right-[14%] top-[48%]",
] as const;

/** Stars that gather around the rocket before it is revealed. */
const REVEAL_STARS: { pos: string; ox: number; oy: number; large?: boolean }[] = [
  { pos: "left-[calc(50%-98px)] top-[calc(50%-128px)]", ox: -34, oy: -28 },
  { pos: "left-[calc(50%+82px)] top-[calc(50%-108px)]", ox: 38, oy: -24, large: true },
  { pos: "left-[calc(50%-72px)] top-[calc(50%+42px)]", ox: -26, oy: 30 },
  { pos: "left-[calc(50%+68px)] top-[calc(50%+58px)]", ox: 32, oy: 26 },
  { pos: "left-[calc(50%-118px)] top-[calc(50%-12px)]", ox: -42, oy: 8 },
  { pos: "left-[calc(50%+104px)] top-[calc(50%+8px)]", ox: 44, oy: -6, large: true },
  { pos: "left-[calc(50%-18px)] top-[calc(50%-148px)]", ox: -6, oy: -38 },
  { pos: "left-[calc(50%+12px)] top-[calc(50%+118px)]", ox: 10, oy: 36 },
  { pos: "left-[calc(50%-48px)] top-[calc(50%-88px)]", ox: -18, oy: -32 },
  { pos: "left-[calc(50%+52px)] top-[calc(50%-72px)]", ox: 22, oy: -28 },
  { pos: "left-[calc(50%-88px)] top-[calc(50%+18px)]", ox: -36, oy: 14 },
  { pos: "left-[calc(50%+92px)] top-[calc(50%+32px)]", ox: 40, oy: 18 },
  { pos: "left-[calc(50%-28px)] top-[calc(50%+88px)]", ox: -12, oy: 40 },
  { pos: "left-[calc(50%+36px)] top-[calc(50%-138px)]", ox: 16, oy: -42 },
  { pos: "left-[calc(50%-132px)] top-[calc(50%-72px)]", ox: -48, oy: -20 },
  { pos: "left-[calc(50%+128px)] top-[calc(50%-42px)]", ox: 50, oy: -14, large: true },
  { pos: "left-[calc(50%-58px)] top-[calc(50%+98px)]", ox: -22, oy: 44 },
  { pos: "left-[calc(50%+58px)] top-[calc(50%+92px)]", ox: 24, oy: 42 },
  { pos: "left-[calc(50%-8px)] top-[calc(50%-108px)]", ox: -4, oy: -30 },
  { pos: "left-[calc(50%+108px)] top-[calc(50%+68px)]", ox: 46, oy: 32 },
  { pos: "left-[calc(50%-108px)] top-[calc(50%+78px)]", ox: -40, oy: 38 },
  { pos: "left-[calc(50%+22px)] top-[calc(50%-98px)]", ox: 12, oy: -34 },
];

function bindRocketCursorParallax(
  hero: HTMLElement,
  el: HTMLElement,
  depth: number,
): () => void {
  const lag = 0.45 + depth * 0.4;
  const xTo = gsap.quickTo(el, "x", { duration: lag, ease: M.easeOut });
  const yTo = gsap.quickTo(el, "y", { duration: lag, ease: M.easeOut });
  const rTo = gsap.quickTo(el, "rotation", { duration: lag * 1.15, ease: M.easeOut });

  const onMove = (e: PointerEvent) => {
    const r = hero.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    xTo(nx * 44 * depth);
    yTo(ny * 34 * depth);
    rTo(nx * 2.2);
  };

  const onLeave = () => {
    xTo(0);
    yTo(0);
    rTo(0);
  };

  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);

  return () => {
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };
}

function playRocketIntro(
  root: HTMLElement,
  reduced: boolean,
  onComplete: () => void,
): () => void {
  const rocketParallax = root.querySelector<HTMLElement>("[data-rocket-parallax]");
  const halo = root.querySelector<HTMLElement>(".kids-halo");
  const exhaust = root.querySelector<HTMLElement>("[data-exhaust]");
  const revealStars = gsap.utils.toArray<HTMLElement>(
    root.querySelectorAll("[data-reveal-star]"),
  );

  if (!rocketParallax) {
    onComplete();
    return () => {};
  }

  gsap.set(rocketParallax, {
    autoAlpha: 0,
    scale: 0.76,
    y: 28,
    transformOrigin: "50% 62%",
  });
  if (halo) gsap.set(halo, { autoAlpha: 0, scale: 0.5 });
  if (exhaust) gsap.set(exhaust, { autoAlpha: 0 });

  if (reduced) {
    const tl = gsap.timeline({ onComplete });
    tl.to(rocketParallax, {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      duration: M.durFast,
      ease: M.ease,
    });
    if (halo) tl.to(halo, { autoAlpha: 1, scale: 1, duration: M.durFast, ease: M.ease }, 0);
    return () => {
      tl.kill();
    };
  }

  revealStars.forEach((star, i) => {
    const cfg = REVEAL_STARS[i];
    gsap.set(star, {
      x: cfg?.ox ?? 24,
      y: cfg?.oy ?? 20,
      autoAlpha: 0,
      scale: 0.3,
    });
  });

  const tl = gsap.timeline({ onComplete });

  tl.to(
    revealStars,
    {
      x: 0,
      y: 0,
      autoAlpha: 1,
      scale: 1,
      duration: 0.95,
      stagger: 0.045,
      ease: M.ease,
    },
    0.12,
  );

  tl.to(
    revealStars,
    {
      x: (i) => (i % 2 === 0 ? -10 : 10),
      y: (i) => (i % 3 === 0 ? -8 : 8),
      scale: 1.4,
      duration: 0.42,
      stagger: 0.04,
      ease: "power2.inOut",
    },
    0.82,
  );

  tl.to(
    revealStars,
    {
      x: 0,
      y: 0,
      scale: 1.15,
      duration: 0.32,
      stagger: 0.03,
      ease: "power2.inOut",
    },
    1.18,
  );

  tl.to(
    revealStars,
    {
      x: (i) => (REVEAL_STARS[i]?.ox ?? 20) * 0.65,
      y: (i) => (REVEAL_STARS[i]?.oy ?? 18) * 0.65,
      autoAlpha: 0.15,
      scale: 0.45,
      duration: 0.5,
      stagger: 0.02,
      ease: M.ease,
    },
    1.38,
  );

  tl.to(
    rocketParallax,
    {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      duration: M.durSlow,
      ease: M.ease,
    },
    1.42,
  );

  if (halo) {
    tl.to(halo, { autoAlpha: 1, scale: 1, duration: M.durSlow, ease: M.ease }, 1.42);
  }
  if (exhaust) {
    tl.to(exhaust, { autoAlpha: 0.65, duration: 0.75, ease: M.ease }, 1.58);
  }

  return () => {
    tl.kill();
  };
}

function startRocketIdle(
  root: HTMLElement,
  hero: HTMLElement | null,
  cleanups: (() => void)[],
  mobile: boolean,
) {
  const rocketParallax = root.querySelector<HTMLElement>("[data-rocket-parallax]");
  const rocket = root.querySelector<HTMLElement>("[data-rocket]");
  const exhaust = root.querySelector<HTMLElement>("[data-exhaust]");
  const stars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-star]"));

  if (hero && rocketParallax) {
    cleanups.push(bindRocketCursorParallax(hero, rocketParallax, mobile ? 0.5 : 0.95));
  }

  if (rocket) {
    gsap.to(rocket, {
      y: mobile ? -5 : -10,
      rotation: mobile ? 0.6 : 1.2,
      duration: mobile ? 3.5 : 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }

  if (exhaust && !mobile) {
    gsap.to(exhaust, {
      autoAlpha: 0.35,
      scale: 1.08,
      duration: 1.4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      transformOrigin: "50% 50%",
    });
  }

  stars.forEach((star, i) => {
    gsap.set(star, { autoAlpha: 0.85 });
    gsap.to(star, {
      autoAlpha: 0.25,
      duration: 1.6 + i * 0.7,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: i * 0.5,
    });
  });
}

export function KidsHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [supportPlay, setSupportPlay] = useState(false);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      heroReveal(root, { h1: false });

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const hero = root.closest<HTMLElement>(".hero-dark");
      const mm = gsap.matchMedia();
      const cleanups: (() => void)[] = [];

      // Raw matchMedia kept: the branches are registered lazily inside the
      // intro timeline's onComplete (useMotionMedia registers eagerly), and
      // the second branch is mobile+motion — a combination useMotionMedia's
      // {desktop, static} pair has no slot for. MQ.desktop replaces the
      // first query (same clauses, AND order is irrelevant); mobile+motion
      // has no MQ constant.
      const killIntro = playRocketIntro(root, reduced, () => {
        if (reduced) return;

        mm.add(MQ.desktop, () => {
          startRocketIdle(root, hero, cleanups, false);
        });
        mm.add("(prefers-reduced-motion: no-preference) and (max-width: 899px)", () => {
          startRocketIdle(root, hero, cleanups, true);
        });
      });

      return () => {
        killIntro();
        for (const fn of cleanups) fn();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <HeroDark minHeight={760} bottomRounded className="kids-hero--bright" starDensity={1.15}>
      <div className="relative flex-1 w-full">
        <FloatingTextChips
          chips={KIDS_SPEC_CHIPS}
          placements={KIDS_FLOAT_PLACEMENTS}
          chipClassName="kids-chip"
        />

        <div className="kids-planet" aria-hidden />

        <PageRail
          ref={scope}
          className="relative z-[2] grid items-center gap-[clamp(40px,6vw,72px)] py-[clamp(48px,6vw,88px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
        >
        {/* LEFT — text */}
        <div className="relative z-[2] flex min-w-0 flex-col items-start text-left max-[899px]:items-center max-[899px]:text-center">
          <span data-reveal className="kids-badge">
            <span className="kids-badge-dot" />
            English for kids
          </span>

          <HedCursorEntry
            className="kids-hero-title mt-[clamp(22px,3.4vw,34px)] w-full min-w-0 max-[899px]:[&_.hce-title]:text-center"
            as="h1"
            align="left"
            tone="dark"
            immediate
            lead="Clear, calm English."
            accent="Worth trusting."
            size="clamp(34px, 4.8vw, 60px)"
            style={{
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              textWrap: "balance",
              fontWeight: 900,
            }}
            onComplete={() => setSubPlay(true)}
          />

          <div className="mt-[clamp(20px,2.6vw,30px)] w-full max-w-[46ch]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.1}
              baseRotation={3}
              blurStrength={4}
              size="clamp(16px, 1.8vw, 19px)"
              color="#e0e7ff"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.6] text-left max-[899px]:text-center"
              onComplete={() => setSupportPlay(true)}
            >
              For parents who want real structure, not lessons that look busy and lead nowhere.
            </ScrollReveal>
          </div>

          <div
            data-reveal
            className="mt-[clamp(28px,3.4vw,40px)] flex flex-wrap gap-3.5 max-[899px]:justify-center"
          >
            <Button variant="primary">Get Started</Button>
            <Button variant="ghost" dark>
              Talk to Us
            </Button>
          </div>

          <div className="mt-[clamp(22px,2.6vw,30px)] w-full max-w-[46ch]">
            <ScrollReveal
              play={supportPlay}
              as="div"
              enableBlur
              baseOpacity={0.1}
              baseRotation={3}
              blurStrength={4}
              size="13.5px"
              color="#dbeafe"
              containerClassName="w-full"
              textClassName="!font-normal !tracking-[0.04em] text-left max-[899px]:text-center"
            >
              Small groups. Clear structure. Stronger foundations from the start.
            </ScrollReveal>
          </div>
        </div>

        {/* RIGHT — rocket */}
        <div className="relative flex min-h-[clamp(380px,52vw,640px)] items-center justify-center max-[899px]:order-last">
          <div className="kids-reveal-stars" aria-hidden>
            {REVEAL_STARS.map((star) => (
              <span
                key={star.pos}
                data-reveal-star
                className={[
                  "kids-reveal-star absolute",
                  star.pos,
                  star.large && "kids-reveal-star--lg",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
            ))}
          </div>
          {DECOR_STARS.map((pos) => (
            <span
              key={pos}
              data-star
              className={`kids-star absolute ${pos}`}
              aria-hidden
            />
          ))}
          <div className="kids-halo" aria-hidden />
          <div data-rocket-parallax className="kids-rocket-parallax will-change-transform">
            <div data-rocket className="kids-rocket-stage">
              <div data-exhaust className="kids-exhaust" aria-hidden />
              <div className="kids-rocket-clip">
                <Image
                  src="/rocket_kid.png"
                  alt="A child in a starry cape riding a toy rocket, learning English as a launch into orbit"
                  width={659}
                  height={812}
                  priority
                  sizes="(max-width: 899px) 72vw, 42vw"
                  className="kids-rocket-img"
                />
              </div>
              <div className="kids-rocket-base" aria-hidden />
            </div>
          </div>
        </div>
      </PageRail>
      </div>

      <style>{`
        .kids-hero--bright.hero-dark {
          background:
            radial-gradient(ellipse 130% 95% at 50% -18%, rgba(255, 255, 255, 0.55) 0%, rgba(191, 219, 254, 0.45) 38%, transparent 62%),
            radial-gradient(ellipse 70% 55% at 92% 8%, rgba(253, 224, 71, 0.14) 0%, transparent 58%),
            radial-gradient(ellipse 60% 50% at 8% 72%, rgba(196, 181, 253, 0.2) 0%, transparent 55%),
            linear-gradient(168deg, #1d4ed8 0%, #2563eb 32%, #3b82f6 58%, #60a5fa 82%, #93c5fd 100%);
        }
        .kids-hero--bright .hero-glow {
          width: 880px;
          height: 880px;
          margin: -440px 0 0 -440px;
          background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.38) 0%,
            rgba(191, 219, 254, 0.42) 22%,
            rgba(96, 165, 250, 0.22) 42%,
            rgba(37, 99, 235, 0) 72%
          );
        }
        .kids-planet {
          position: absolute;
          right: -6%;
          bottom: 10%;
          width: clamp(120px, 18vw, 240px);
          height: clamp(120px, 18vw, 240px);
          border-radius: 50%;
          background: radial-gradient(
            circle at 38% 32%,
            rgba(255, 255, 255, 0.35) 0%,
            rgba(191, 219, 254, 0.22) 38%,
            rgba(96, 165, 250, 0.08) 58%,
            rgba(37, 99, 235, 0) 72%
          );
          opacity: 0.55;
          pointer-events: none;
          z-index: 1;
        }
        @media (max-width: 899px) {
          .kids-planet { display: none; }
        }
        .kids-badge {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 18px 8px 14px;
          border-radius: 999px;
          overflow: hidden;
          font-family: var(--font-inter), sans-serif;
          font-size: 12.5px; font-weight: 600; letter-spacing: 0.08em;
          color: #f8fafc;
          background: linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 100%);
          border: 1px solid rgba(255,255,255,0.45);
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.12),
            0 10px 28px -10px rgba(30, 58, 138, 0.35),
            inset 0 1px 0 rgba(255,255,255,0.35);
          backdrop-filter: blur(6px);
        }
        .kids-badge-dot {
          width: 7px; height: 7px; border-radius: 999px;
          background: #7da0ff;
          box-shadow: 0 0 10px 2px rgba(125,160,255,0.9);
          animation: kids-badge-pulse 2.2s ease-in-out infinite;
        }
        .kids-badge::after {
          content: "";
          position: absolute;
          top: 0; left: -130%;
          width: 60%; height: 100%;
          background: linear-gradient(
            100deg,
            transparent 0%,
            rgba(255,255,255,0) 30%,
            rgba(255,255,255,0.38) 50%,
            rgba(255,255,255,0) 70%,
            transparent 100%
          );
          transform: skewX(-18deg);
          animation: kids-badge-sheen 3.6s ease-in-out infinite;
        }
        @keyframes kids-badge-sheen {
          0%   { left: -130%; }
          55%  { left: 130%; }
          100% { left: 130%; }
        }
        @keyframes kids-badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.55; transform: scale(0.82); }
        }
        .kids-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 15px;
          border-radius: 999px;
          font-family: var(--font-inter), sans-serif;
          font-size: 13px; font-weight: 500;
          color: #f8fafc;
          background: rgba(255,255,255,0.22);
          border: 1px solid rgba(255,255,255,0.42);
          box-shadow: 0 6px 22px -8px rgba(30, 58, 138, 0.28);
          backdrop-filter: blur(8px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .kids-chip:hover {
          border-color: rgba(255,255,255,0.62);
          background: rgba(255,255,255,0.32);
        }
        .kids-star {
          width: 3px; height: 3px;
          border-radius: 50%;
          background: #cdd8ff;
          box-shadow: 0 0 6px 1px rgba(160,178,255,0.8);
          z-index: 0;
          pointer-events: none;
        }
        .kids-reveal-stars {
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
        }
        .kids-reveal-star {
          width: 4px;
          height: 4px;
          margin: -2px 0 0 -2px;
          border-radius: 50%;
          background: #eef2ff;
          box-shadow:
            0 0 12px 3px rgba(180, 196, 255, 0.95),
            0 0 4px 1px rgba(255, 255, 255, 0.8);
          will-change: transform, opacity;
        }
        .kids-reveal-star--lg {
          width: 5px;
          height: 5px;
          margin: -2.5px 0 0 -2.5px;
        }
        .kids-hero-title { margin-bottom: 0; }
        .kids-hero-title .hce-line {
          max-width: 100%;
        }
        .kids-halo {
          position: absolute;
          top: 50%;
          left: 50%;
          width: clamp(340px, 44vw, 640px);
          height: clamp(340px, 44vw, 640px);
          margin: calc(-1 * clamp(170px, 22vw, 320px)) 0 0 calc(-1 * clamp(170px, 22vw, 320px));
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.28) 0%,
            rgba(191, 219, 254, 0.38) 36%,
            rgba(96, 165, 250, 0.12) 56%,
            rgba(37, 99, 235, 0) 72%
          );
          pointer-events: none;
        }
        .kids-rocket-parallax {
          position: relative;
          z-index: 2;
        }
        .kids-rocket-stage {
          position: relative;
          width: min(100%, clamp(300px, 42vw, 540px));
        }
        .kids-rocket-clip {
          position: relative;
          overflow: hidden;
          height: clamp(360px, 50vw, 600px);
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%);
        }
        .kids-rocket-img {
          display: block;
          width: 100%;
          height: 108%;
          object-fit: cover;
          object-position: top center;
        }
        .kids-rocket-base {
          position: absolute;
          left: 50%;
          bottom: -4px;
          width: 72%;
          height: clamp(48px, 8vw, 88px);
          margin-left: -36%;
          background: radial-gradient(
            ellipse 100% 100% at 50% 0%,
            rgba(125, 160, 255, 0.35) 0%,
            rgba(37, 99, 235, 0.18) 38%,
            rgba(0, 5, 62, 0) 72%
          );
          filter: blur(14px);
          pointer-events: none;
        }
        .kids-exhaust {
          position: absolute;
          left: 50%;
          bottom: 18%;
          width: 34%;
          height: 22%;
          margin-left: -17%;
          border-radius: 50%;
          background: radial-gradient(
            ellipse at center,
            rgba(125,160,255,0.32) 0%,
            rgba(37,99,235,0.12) 55%,
            rgba(37,99,235,0) 72%
          );
          filter: blur(12px);
          pointer-events: none;
        }
        @media (max-width: 899px) {
          .kids-rocket-stage { width: min(100%, clamp(280px, 72vw, 400px)); }
          .kids-rocket-clip { height: clamp(340px, 68vw, 480px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .kids-badge::after, .kids-badge-dot { animation: none; }
        }
      `}</style>
    </HeroDark>
  );
}
