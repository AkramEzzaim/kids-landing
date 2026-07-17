"use client";

import Link from "next/link";
import { useRef, type ComponentType } from "react";
import {
  LuGraduationCap,
  LuZap,
  LuUserRound,
  LuMessagesSquare,
  LuClock,
  LuCalendarDays,
  LuUsers,
  LuRefreshCcw,
  LuPackage,
  LuMic,
  LuArrowRight,
  LuDot,
} from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { BorderGlow } from "@/components/core/border-glow";
import { SplitText, TITLE_SPLIT, SUB_SPLIT } from "@/components/core/split-text";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { gsap, useScrollReveal, useMotionMedia, convergeReveal } from "@/lib/motion";

type IconType = ComponentType<{ className?: string }>;
type Spec = { icon: IconType; text: string };
type Path = {
  title: string;
  icon: IconType;
  specs: Spec[];
  price: string;
  /** Small suffix beside the price, e.g. "/ month". */
  priceSuffix?: string;
  /** Small uppercase caption under the price, e.g. pack pricing. */
  priceNote?: { lead: string; value: string };
  href?: string;
  featured?: boolean;
};

const PATHS: Path[] = [
  {
    title: "Adults English Course",
    icon: LuGraduationCap,
    href: "/adults/levels-groups",
    specs: [
      { icon: LuClock, text: "8 weeks" },
      { icon: LuCalendarDays, text: "3 live classes / week" },
      { icon: LuClock, text: "90 minutes" },
      { icon: LuUsers, text: "groups of 5–8" },
    ],
    price: "4190 MDL",
  },
  {
    title: "Intensive English Course",
    icon: LuZap,
    featured: true,
    href: "/adults/intensive-english-course-for-adults",
    specs: [
      { icon: LuClock, text: "5 weeks" },
      { icon: LuCalendarDays, text: "5 live classes / week" },
      { icon: LuClock, text: "90 minutes" },
      { icon: LuUsers, text: "groups of 5–8" },
    ],
    price: "4490 MDL",
  },
  {
    title: "Private Lessons",
    icon: LuUserRound,
    specs: [
      { icon: LuClock, text: "60 minutes session" },
      { icon: LuRefreshCcw, text: "Custom schedule" },
      { icon: LuPackage, text: "Pack of 10 available" },
    ],
    price: "520 MDL",
    priceNote: { lead: "Pack of 10", value: "4900 MDL" },
  },
  {
    title: "Speaking Club",
    icon: LuMessagesSquare,
    href: "/adults/speaking-club",
    specs: [
      { icon: LuCalendarDays, text: "4 sessions per month" },
      { icon: LuMic, text: "Fluency focus" },
      { icon: LuUsers, text: "Peer feedback" },
    ],
    price: "790 MDL",
    priceSuffix: "/ month",
  },
];

/**
 * Hover spin-glow (wb pillar-card ::after pattern, blue accents): fades the
 * card's blurred conic glow in and spins it slowly while hovered. The glow
 * lives on `.ap-card::after` (see the <style> block below); gsap only drives
 * the two CSS vars, so it never touches the transforms gsap/hover own.
 */
function bindSpinGlow(shell: HTMLElement) {
  shell.style.setProperty("--ap-glow-opacity", "0");
  shell.style.setProperty("--ap-glow-rotate", "0deg");

  let spin: gsap.core.Tween | null = null;
  const state = { rotate: 0 };

  const onEnter = () => {
    gsap.to(shell, { "--ap-glow-opacity": 1, duration: 0.35, ease: "power2.out" });
    spin?.kill();
    state.rotate = 0;
    spin = gsap.to(state, {
      rotate: 360,
      duration: 9,
      repeat: -1,
      ease: "none",
      onUpdate: () => shell.style.setProperty("--ap-glow-rotate", `${state.rotate}deg`),
    });
  };

  const onLeave = () => {
    spin?.kill();
    spin = null;
    gsap.to(shell, {
      "--ap-glow-opacity": 0,
      "--ap-glow-rotate": "0deg",
      duration: 0.45,
      ease: "power2.out",
    });
  };

  shell.addEventListener("pointerenter", onEnter);
  shell.addEventListener("pointerleave", onLeave);

  return () => {
    spin?.kill();
    shell.removeEventListener("pointerenter", onEnter);
    shell.removeEventListener("pointerleave", onLeave);
    shell.style.removeProperty("--ap-glow-opacity");
    shell.style.removeProperty("--ap-glow-rotate");
  };
}

/** BorderGlow presets for the price cards (brand blues, ie-is-this-you idiom). */
const GLOW_LIGHT = {
  tone: "light" as const,
  glowColor: "221 83 58",
  borderRadius: 14,
  glowRadius: 24,
  glowIntensity: 1.35,
  coneSpread: 32,
  animated: false,
  colors: ["#2563eb", "#7da0ff", "#d9e4fc"],
  fillOpacity: 0.7,
};

const GLOW_DARK = {
  tone: "dark" as const,
  glowColor: "217 91 65",
  backgroundColor: "#0a1240",
  borderRadius: 14,
  glowRadius: 24,
  glowIntensity: 1,
  coneSpread: 28,
  animated: false,
  colors: ["#60a5fa", "#93c5fd", "#2563eb"],
  fillOpacity: 0.5,
};

function PathCard({ path }: { path: Path }) {
  const dark = !!path.featured;
  const Icon = path.icon;

  // Transform layers stay separate so they never fight: gsap owns .ap-card
  // (converge scrub), the hover lift lives on this wrapper, and BorderGlow
  // keeps its own inline translate3d hack on its root.
  const inner = (
    <div
      className={`relative z-[1] h-full rounded-[14px] transition-[transform,box-shadow] duration-300 ease-out group-hover:-translate-y-1.5 ${
        dark
          ? "shadow-[0_30px_60px_-24px_rgba(10,15,76,0.55)] min-[1080px]:scale-[1.06] min-[1080px]:group-hover:-translate-y-2"
          : "shadow-[0_16px_40px_-28px_rgba(10,15,76,0.35)] group-hover:shadow-[0_26px_50px_-26px_rgba(10,15,76,0.45)]"
      }`}
    >
      <BorderGlow {...(dark ? GLOW_DARK : GLOW_LIGHT)} className="h-full">
        <div
          className={`flex h-full flex-col gap-5 rounded-[13px] p-[clamp(22px,1.9vw,30px)] ${
            dark
              ? "text-white [background:radial-gradient(140%_120%_at_15%_0%,#111c66_0%,#0a1240_100%)]"
              : "bg-white text-navy"
          }`}
        >
      <span
        className={`grid size-10 place-items-center rounded-[10px] ${
          dark ? "bg-white/12 text-white" : "bg-[#e8edfb] text-[#2563eb]"
        }`}
      >
        <Icon className="size-5" aria-hidden />
      </span>

      <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(17px,1.35vw,20px)] font-semibold leading-[1.2]">
        {path.title}
      </h3>

      <ul className="flex flex-col gap-2.5">
        {path.specs.map((s) => (
          <li
            key={s.text}
            className={`flex items-center gap-2.5 font-[family-name:var(--font-inter)] text-[13.5px] leading-none ${
              dark ? "text-white/75" : "text-text-muted"
            }`}
          >
            <s.icon className={`size-4 shrink-0 ${dark ? "text-white/55" : "text-[#8a90b8]"}`} aria-hidden />
            {s.text}
          </li>
        ))}
      </ul>

      <div
        className={`mt-auto border-t pt-4 ${dark ? "border-white/15" : "border-[#e8eaf4]"}`}
      >
        <p className="font-[family-name:var(--font-gotham)] text-[clamp(20px,1.6vw,24px)] font-bold leading-none">
          {path.price}
          {path.priceSuffix ? (
            <span
              className={`ml-1.5 font-[family-name:var(--font-inter)] text-[13px] font-normal ${
                dark ? "text-white/60" : "text-text-muted"
              }`}
            >
              {path.priceSuffix}
            </span>
          ) : null}
        </p>
        {path.priceNote ? (
          <p className="mt-2 flex items-center font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2563eb]">
            {path.priceNote.lead}
            <LuDot className="size-4" aria-hidden />
            {path.priceNote.value}
          </p>
        ) : null}
      </div>
        </div>
      </BorderGlow>
    </div>
  );

  return path.href ? (
    <Link href={path.href} className="ap-card group relative block h-full will-change-transform">
      {inner}
    </Link>
  ) : (
    <div className="ap-card group relative h-full will-change-transform">{inner}</div>
  );
}

export function AdultsPaths() {
  const section = useRef<HTMLElement>(null);
  const head = useScrollReveal<HTMLDivElement>({ mode: "inOut" });
  const grid = useRef<HTMLDivElement>(null);

  // Cards converge in from the bottom-left / bottom-right on scroll
  // progression (scrubbed + reversible — the house card signature), plus the
  // hover spin-glow binding per card.
  useMotionMedia(section, {
    motion: () => {
      if (!grid.current) return;
      const cleanups: (() => void)[] = [convergeReveal(grid.current, ".ap-card")];
      gsap.utils
        .toArray<HTMLElement>(".ap-card", grid.current)
        .forEach((shell) => cleanups.push(bindSpinGlow(shell)));
      return () => cleanups.forEach((fn) => fn());
    },
  });

  return (
    <section
      ref={section}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#f5f6fa] py-[clamp(80px,10vw,130px)] text-navy"
    >
      <PageRail>
        {/* Header — scrub-linked reveal */}
        <div ref={head} className="flex flex-col items-start gap-[clamp(20px,2.6vw,30px)]">
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(44px,7.5vw,88px)] font-bold leading-[0.98] tracking-[-0.03em]">
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="Structured" className="block text-navy" />
            <SplitText {...TITLE_SPLIT} tag="span" textAlign="left" text="Adult Paths" className="block text-[#2563eb]" />
          </h2>
          <SplitText
            {...SUB_SPLIT}
            tag="p"
            textAlign="left"
            text="Precisely engineered programs designed for professional progress."
            className="font-[family-name:var(--font-inter)] text-[clamp(14px,1.3vw,16px)] leading-[1.6] text-text-muted"
          />
          <div data-reveal className="flex flex-wrap gap-3">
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

        {/* Paths — converge on scroll progression */}
        <div
          ref={grid}
          className="mt-[clamp(48px,6vw,72px)] grid grid-cols-1 items-stretch gap-5 min-[640px]:grid-cols-2 min-[1080px]:grid-cols-4"
        >
          {PATHS.map((p) => (
            <PathCard key={p.title} path={p} />
          ))}
        </div>

        {/* Hover spin-glow skin — blurred conic gradient in blue accents,
           driven by the --ap-glow-* vars bindSpinGlow animates. */}
        <style>{`
          .ap-card::after {
            content: "";
            position: absolute;
            inset: -26px;
            z-index: 0;
            pointer-events: none;
            border-radius: 36px;
            opacity: var(--ap-glow-opacity, 0);
            background: conic-gradient(
              from 200deg at 50% 50%,
              rgba(37, 99, 235, 0.55) 0deg,
              rgba(96, 165, 250, 0.5) 80deg,
              rgba(217, 228, 252, 0.42) 150deg,
              rgba(30, 67, 207, 0.52) 225deg,
              rgba(147, 197, 253, 0.48) 300deg,
              rgba(37, 99, 235, 0.55) 360deg
            );
            filter: blur(42px);
            transform: rotate(var(--ap-glow-rotate, 0deg)) scale(1.04);
            will-change: transform, opacity;
          }
          @media (prefers-reduced-motion: reduce) {
            .ap-card::after {
              display: none;
            }
          }
        `}</style>
      </PageRail>
    </section>
  );
}
