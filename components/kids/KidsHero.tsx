"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HeroDark } from "@/components/hero-dark";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import {
  FloatingTextChips,
  type FloatPlacement,
  type TextChip,
} from "@/components/patterns/floating-stat-chips";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/scroll-reveal";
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

function bindRocketCursorParallax(
  hero: HTMLElement,
  el: HTMLElement,
  depth: number,
): () => void {
  const lag = 0.45 + depth * 0.4;
  const xTo = gsap.quickTo(el, "x", { duration: lag, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: lag, ease: "power3.out" });
  const rTo = gsap.quickTo(el, "rotation", { duration: lag * 1.15, ease: "power3.out" });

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

export function KidsHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [supportPlay, setSupportPlay] = useState(false);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      heroReveal(root, { h1: false });

      const hero = root.closest<HTMLElement>(".hero-dark");
      const mm = gsap.matchMedia();
      const cleanups: (() => void)[] = [];

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
        const rocketParallax = root.querySelector<HTMLElement>("[data-rocket-parallax]");
        const rocket = root.querySelector<HTMLElement>("[data-rocket]");
        const exhaust = root.querySelector<HTMLElement>("[data-exhaust]");
        const stars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-star]"));

        if (hero && rocketParallax) {
          cleanups.push(bindRocketCursorParallax(hero, rocketParallax, 0.95));
        }

        if (rocket) {
          gsap.to(rocket, {
            y: -10,
            rotation: 1.2,
            duration: 3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }

        if (exhaust) {
          gsap.set(exhaust, { autoAlpha: 0.65 });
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
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 899px)", () => {
        const rocketParallax = root.querySelector<HTMLElement>("[data-rocket-parallax]");
        const rocket = root.querySelector<HTMLElement>("[data-rocket]");

        if (hero && rocketParallax) {
          cleanups.push(bindRocketCursorParallax(hero, rocketParallax, 0.5));
        }

        if (rocket) {
          gsap.to(rocket, {
            y: -5,
            rotation: 0.6,
            duration: 3.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      });

      return () => {
        for (const fn of cleanups) fn();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <HeroDark minHeight={760} bottomRounded>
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
              color="#aab2e0"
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
              color="#7d85b8"
              containerClassName="w-full"
              textClassName="!font-normal !tracking-[0.04em] text-left max-[899px]:text-center"
            >
              Small groups. Clear structure. Stronger foundations from the start.
            </ScrollReveal>
          </div>
        </div>

        {/* RIGHT — rocket */}
        <div className="relative flex min-h-[clamp(380px,52vw,640px)] items-center justify-center max-[899px]:order-last">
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
                  alt="A child in a starry cape riding a toy rocket — learning English as a launch into orbit"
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
        .kids-planet {
          position: absolute;
          right: -6%;
          bottom: 10%;
          width: clamp(120px, 18vw, 240px);
          height: clamp(120px, 18vw, 240px);
          border-radius: 50%;
          background: radial-gradient(
            circle at 38% 32%,
            rgba(197, 200, 236, 0.12) 0%,
            rgba(90, 95, 138, 0.06) 42%,
            rgba(10, 15, 76, 0) 72%
          );
          opacity: 0.28;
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
          color: #dfe6ff;
          background: linear-gradient(180deg, rgba(217,228,252,0.12) 0%, rgba(120,143,214,0.08) 100%);
          border: 1px solid rgba(160,178,255,0.42);
          box-shadow:
            0 0 0 1px rgba(37,99,235,0.10),
            0 8px 24px -12px rgba(37,99,235,0.55),
            inset 0 1px 0 rgba(255,255,255,0.14);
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
          color: #eaeefc;
          background: rgba(217,228,252,0.1);
          border: 1px solid rgba(160,178,255,0.38);
          box-shadow: 0 4px 18px -8px rgba(37,99,235,0.45);
          backdrop-filter: blur(8px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .kids-chip:hover {
          border-color: rgba(160,178,255,0.55);
          background: rgba(217,228,252,0.14);
        }
        .kids-star {
          width: 3px; height: 3px;
          border-radius: 50%;
          background: #cdd8ff;
          box-shadow: 0 0 6px 1px rgba(160,178,255,0.8);
          z-index: 0;
          pointer-events: none;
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
            rgba(37,99,235,0.3) 0%,
            rgba(37,99,235,0.1) 40%,
            rgba(37,99,235,0) 70%
          );
          pointer-events: none;
        }
        .kids-rocket-parallax {
          position: relative;
          z-index: 1;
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
