"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { KidsHowItWorksBackdrop } from "@/components/features/kids-shared/kids-how-it-works-backdrop";
import { KidsMoon } from "@/components/features/kids-shared/kids-moon";
import { MissionBadge, SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useMotionMedia, pinnedTimeline, useScrollReveal, M } from "@/lib/motion";

registerGsap();

const ACCENT_YELLOW = "#fde047";

const STEPS: {
  lead: string;
  highlight: string;
  tail: string;
  line: string;
  illustration: "children" | "rocket-kid" | "moon" | "astronaut";
  blobPos: string;
  cardBg: string;
  blobClass: string;
  hideBlob?: boolean;
}[] = [
  {
    lead: "Tell us about",
    highlight: "your child",
    tail: "Age, level, and the support that fits.",
    line: "Tell us about your child: age, level, and the support that fits.",
    illustration: "children",
    blobPos: "left-[8%] top-[18%]",
    cardBg:
      "[background:radial-gradient(130%_90%_at_12%_0%,#93c5fd_0%,#3b82f6_42%,#2563eb_100%)]",
    blobClass: "bg-[#bfdbfe] shadow-[0_0_80px_24px_rgba(191,219,254,0.55)]",
  },
  {
    lead: "We guide",
    highlight: "the placement",
    tail: "Best-fit path and the right group.",
    line: "We guide the placement: best-fit path and the right group.",
    illustration: "rocket-kid",
    blobPos: "left-[12%] top-[22%]",
    cardBg:
      "[background:radial-gradient(130%_90%_at_18%_0%,#7dd3fc_0%,#38bdf8_35%,#3b82f6_100%)]",
    blobClass: "bg-[#e0f2fe] shadow-[0_0_80px_24px_rgba(224,242,254,0.6)]",
  },
  {
    lead: "Secure the place",
    highlight: "online",
    tail: "Clean, straightforward enrollment.",
    line: "Secure the place online: clean, straightforward enrollment.",
    illustration: "moon",
    blobPos: "left-[6%] top-[20%]",
    hideBlob: true,
    cardBg:
      "[background:radial-gradient(130%_90%_at_10%_0%,#60a5fa_0%,#2563eb_48%,#1d4ed8_100%)]",
    blobClass: "",
  },
  {
    lead: "We confirm,",
    highlight: "your child starts",
    tail: "Group and timetable confirmed within 1 business day, then access through the platform.",
    line: "We confirm, and your child starts. Group and timetable confirmed within 1 business day, then access through the platform.",
    illustration: "astronaut",
    blobPos: "left-[10%] top-[16%]",
    cardBg:
      "[background:radial-gradient(130%_90%_at_14%_0%,#bae6fd_0%,#60a5fa_38%,#3b82f6_100%)]",
    blobClass: "bg-[#dbeafe] shadow-[0_0_80px_24px_rgba(219,234,254,0.55)]",
  },
];

const STEP_COUNT = STEPS.length;
const SCROLL_PER_STEP = 540;
const PIN_HOLD = 320;
const PIN_SCROLL = (STEP_COUNT - 1) * SCROLL_PER_STEP + PIN_HOLD;
const STACK_PEEK = 22;
const STACK_SCALE = 0.048;
const BLUR_STEP = 6;
const STACK_Z = ["z-[1]", "z-[2]", "z-[3]", "z-[4]"] as const;
const CARD_STACK_HEIGHT_CLASS = "h-[min(880px,calc(100svh-48px))]";

function WaveSquiggle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 200 80"
      fill="none"
      aria-hidden
    >
      <path
        d="M4 42C38 18 62 58 96 34C128 12 152 48 188 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

function HandDrawnOval({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block px-1">
      <svg
        className="pointer-events-none absolute -left-2 -top-1 h-[calc(100%+0.5rem)] w-[calc(100%+1rem)]"
        viewBox="0 0 120 48"
        preserveAspectRatio="none"
        aria-hidden
      >
        <ellipse
          cx="60"
          cy="24"
          rx="56"
          ry="20"
          fill="none"
          stroke={ACCENT_YELLOW}
          strokeWidth="3"
          transform="rotate(-3 60 24)"
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

function StepIllustration({ type }: { type: (typeof STEPS)[number]["illustration"] }) {
  switch (type) {
    case "children":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/kids/illustrations/children.svg"
          alt=""
          className="relative z-[2] h-auto max-h-[min(58vh,520px)] w-[min(68vw,480px)] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.35)]"
        />
      );
    case "rocket-kid":
      return (
        <Image
          src="/rocket_kid.png"
          alt=""
          width={800}
          height={1000}
          priority
          sizes="(max-width: 899px) 68vw, 480px"
          className="relative z-[2] h-auto max-h-[min(62vh,540px)] w-[min(68vw,480px)] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,0,0,0.4)]"
        />
      );
    case "moon":
      return (
        <KidsMoon
          variant="hero"
          sizes="(max-width: 899px) 64vw, 460px"
          className="khiw-moon-hero"
        />
      );
    case "astronaut":
      return (
        <Image
          src="/small-astronaut.png"
          alt=""
          width={600}
          height={800}
          sizes="(max-width: 899px) 52vw, 380px"
          className="relative z-[2] h-auto max-h-[min(64vh,560px)] w-[min(52vw,380px)] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,0,0,0.38)]"
        />
      );
  }
}

function StepCard({
  step,
  index,
  stacked = false,
}: {
  step: (typeof STEPS)[number];
  index: number;
  stacked?: boolean;
}) {
  const stepNum = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`khiw-card will-change-[transform,filter] ${
        stacked
          ? `absolute inset-0 ${STACK_Z[index] ?? "z-[1]"}`
          : `relative ${CARD_STACK_HEIGHT_CLASS}`
      }`}
    >
      <div
        className={`relative grid h-full w-full overflow-hidden rounded-[clamp(28px,3vw,40px)] ${step.cardBg} min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_minmax(260px,22%)] min-[900px]:items-stretch`}
      >
        <WaveSquiggle className="khiw-squiggle absolute left-[4%] top-[8%] w-32 text-white/90 max-[899px]:hidden" />
        <WaveSquiggle className="khiw-squiggle absolute bottom-[12%] right-[38%] w-40 rotate-12 text-[#dbeafe] max-[899px]:hidden" />

        {/* Left — headline */}
        <div className="khiw-headline relative z-[3] flex min-w-0 flex-col justify-center px-[clamp(28px,5vw,64px)] py-[clamp(32px,5vh,48px)]">
          <p className="khiw-eyebrow m-0 font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.2em] text-white/55">
            Step {index + 1} of {STEP_COUNT}
          </p>
          <h3 className="khiw-title mt-4 m-0 font-[family-name:var(--font-gotham)] text-[clamp(28px,3.8vw,52px)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            {step.lead}{" "}
            <HandDrawnOval>
              <span className="text-white">{step.highlight}</span>
            </HandDrawnOval>
          </h3>
          <p className="khiw-sub mt-5 m-0 max-w-[34ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,18px)] leading-[1.62] text-white/70">
            {step.tail}
          </p>

          <div className="khiw-cta mt-8 flex flex-wrap items-center gap-3.5">
            <Button variant="primary">Get Started</Button>
            <Button variant="ghost" dark>
              Talk to Us
            </Button>
          </div>
        </div>

        {/* Center — hero + sky blob */}
        <div
          className="relative flex min-h-[280px] min-w-0 items-end justify-center overflow-visible px-[clamp(12px,2vw,24px)] pb-[clamp(16px,3vh,32px)] min-[900px]:min-h-0"
          aria-hidden
        >
          {!step.hideBlob ? (
            <div
              className={`khiw-accent-blob pointer-events-none absolute aspect-square w-[min(72vw,420px)] rounded-full ${step.blobClass} ${step.blobPos}`}
            />
          ) : null}
          <div className="khiw-decor-hero relative flex h-full w-full items-end justify-center">
            <StepIllustration type={step.illustration} />
          </div>
        </div>

        {/* Right — glass panel */}
        <div className="relative z-[4] flex min-w-0 items-center px-[clamp(20px,3vw,40px)] py-[clamp(24px,4vh,40px)] min-[900px]:px-[clamp(16px,2vw,28px)] min-[900px]:py-8">
          <div className="khiw-glass-panel w-full rounded-[clamp(24px,2.5vw,32px)] border border-white/35 bg-white/20 p-[clamp(24px,3vw,36px)] shadow-[0_24px_64px_-16px_rgba(37,99,235,0.35)] backdrop-blur-xl">
            <div className="flex items-start justify-between gap-3">
              <span className="khiw-glass-num font-[family-name:var(--font-gotham)] text-[clamp(40px,5vw,56px)] font-bold leading-none tracking-[-0.04em] text-white">
                {stepNum}
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm">
                <LuArrowUpRight className="size-4" strokeWidth={2.5} aria-hidden />
              </span>
            </div>
            <p className="khiw-glass-line mt-5 m-0 font-[family-name:var(--font-inter)] text-[clamp(14px,1.35vw,16px)] leading-[1.62] text-white/85">
              {step.line}
            </p>
            <div className="khiw-glass-dots mt-6 flex items-center gap-2">
              {STEPS.map((_, i) => (
                <span
                  key={i}
                  className={`size-2.5 rounded-full transition-colors ${
                    i === index
                      ? i === 3
                        ? "bg-[#fb923c]"
                        : "bg-[#fde047]"
                      : "bg-white/35"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function KidsHowItWorks() {
  const revealRef = useScrollReveal<HTMLElement>();
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useMotionMedia(
    pinRef,
    {
      static: () => {
        const stack = stackRef.current;
        if (!stack || !mounted) return;
        gsap.set(stack.querySelectorAll(".khiw-card, .khiw-headline > *, .khiw-glass-panel, .khiw-accent-blob, .khiw-decor-hero, .khiw-squiggle"), {
          clearProps: "all",
        });
      },

      desktop: () => {
        const pin = pinRef.current;
        const stack = stackRef.current;
        if (!pin || !stack || !mounted) return;
        const cards = gsap.utils.toArray<HTMLElement>(".khiw-card", stack);
        if (cards.length < 2) return;

        const headlineBits = (card: HTMLElement) =>
          card.querySelectorAll<HTMLElement>(
            ".khiw-eyebrow, .khiw-title, .khiw-sub, .khiw-cta",
          );
        const glassBits = (card: HTMLElement) =>
          card.querySelectorAll<HTMLElement>(".khiw-glass-num, .khiw-glass-line, .khiw-glass-dots");

        cards.forEach((card) => {
          gsap.set(card, { transformOrigin: "50% 0%" });
          gsap.set(headlineBits(card), { y: 36, autoAlpha: 0 });
          gsap.set(glassBits(card), { y: 28, autoAlpha: 0 });
          gsap.set(card.querySelector(".khiw-glass-panel"), { scale: 0.92 });
          const blob = card.querySelector<HTMLElement>(".khiw-accent-blob");
          const hero = card.querySelector<HTMLElement>(".khiw-decor-hero");
          const squiggles = card.querySelectorAll<HTMLElement>(".khiw-squiggle");
          if (blob) gsap.set(blob, { scale: 0.75, autoAlpha: 0 });
          if (hero) gsap.set(hero, { y: 56, scale: 0.88 });
          gsap.set(squiggles, { autoAlpha: 0, x: -20 });
        });

        gsap.set(cards[0], { y: 0, scale: 1, rotation: 0, filter: "blur(0px)", autoAlpha: 1 });
        gsap.set(headlineBits(cards[0]), { y: 0, autoAlpha: 1 });
        gsap.set(glassBits(cards[0]), { y: 0, autoAlpha: 1 });
        gsap.set(cards[0].querySelector(".khiw-glass-panel"), { scale: 1 });
        gsap.set(cards[0].querySelector(".khiw-accent-blob"), { scale: 1, autoAlpha: 1 });
        gsap.set(cards[0].querySelector(".khiw-decor-hero"), { y: 0, scale: 1 });
        gsap.set(cards[0].querySelectorAll(".khiw-squiggle"), { autoAlpha: 1, x: 0 });

        cards.slice(1).forEach((card) => {
          gsap.set(card, {
            y: "115%",
            scale: 0.94,
            rotation: 2.5,
            filter: "blur(10px)",
            autoAlpha: 1,
          });
        });

        const section = sectionRef.current;
        const stepDur = 1;

        const pinCleanup = pinnedTimeline({
          trigger: pin,
          end: `+=${PIN_SCROLL}`,
          scrub: 0.55,
          vars: {
            toggleClass: section
              ? { targets: section, className: "khiw-section--pinned" }
              : undefined,
          },
          build: (tl) => {
            for (let i = 1; i < cards.length; i++) {
              const label = `cover-${i}`;
              tl.addLabel(label, (i - 1) * stepDur);
              const incoming = cards[i];
              const panel = incoming.querySelector<HTMLElement>(".khiw-glass-panel");

              tl.fromTo(
                incoming,
                { y: "115%", scale: 0.94, rotation: 2.5, filter: "blur(10px)" },
                {
                  y: 0,
                  scale: 1,
                  rotation: 0,
                  filter: "blur(0px)",
                  ease: M.easeOut,
                  duration: stepDur,
                },
                label,
              );

              tl.to(
                headlineBits(incoming),
                { y: 0, autoAlpha: 1, stagger: 0.07, ease: M.easeOut, duration: stepDur * 0.75 },
                `${label}+=${stepDur * 0.12}`,
              );

              tl.to(
                panel,
                { scale: 1, ease: "back.out(1.4)", duration: stepDur * 0.7 },
                `${label}+=${stepDur * 0.15}`,
              );

              tl.to(
                glassBits(incoming),
                { y: 0, autoAlpha: 1, stagger: 0.05, ease: M.easeOut, duration: stepDur * 0.65 },
                `${label}+=${stepDur * 0.2}`,
              );

              tl.fromTo(
                incoming.querySelector(".khiw-accent-blob"),
                { scale: 0.75, autoAlpha: 0 },
                { scale: 1, autoAlpha: 1, ease: "back.out(1.6)", duration: stepDur * 0.85 },
                label,
              );

              tl.fromTo(
                incoming.querySelector(".khiw-decor-hero"),
                { y: 56, scale: 0.88 },
                { y: 0, scale: 1, ease: M.easeOut, duration: stepDur * 0.9 },
                `${label}+=${stepDur * 0.08}`,
              );

              tl.to(
                incoming.querySelectorAll(".khiw-squiggle"),
                { autoAlpha: 1, x: 0, stagger: 0.06, ease: "power2.out", duration: stepDur * 0.5 },
                `${label}+=${stepDur * 0.25}`,
              );

              for (let j = 0; j < i; j++) {
                const depth = i - j;
                const buried = cards[j];
                tl.to(
                  buried,
                  {
                    y: -depth * STACK_PEEK,
                    scale: 1 - depth * STACK_SCALE,
                    rotation: depth * -1.8,
                    filter: `blur(${Math.min(depth * BLUR_STEP, 20)}px)`,
                    autoAlpha: 1 - depth * 0.1,
                    ease: M.easeInOut,
                    duration: stepDur,
                  },
                  label,
                );

                tl.to(
                  buried.querySelector(".khiw-glass-panel"),
                  {
                    scale: 1 - depth * 0.03,
                    autoAlpha: Math.max(0.2, 1 - depth * 0.25),
                    ease: "none",
                    duration: stepDur,
                  },
                  label,
                );

                tl.to(
                  headlineBits(buried),
                  {
                    y: -10 * depth,
                    autoAlpha: Math.max(0.12, 1 - depth * 0.3),
                    stagger: 0.02,
                    ease: "none",
                    duration: stepDur * 0.85,
                  },
                  label,
                );

                const buriedHero = buried.querySelector<HTMLElement>(".khiw-decor-hero");
                const buriedBlob = buried.querySelector<HTMLElement>(".khiw-accent-blob");
                if (buriedHero) {
                  tl.to(
                    buriedHero,
                    { y: -14 * depth, scale: 1 - depth * 0.05, ease: "none", duration: stepDur },
                    label,
                  );
                }
                if (buriedBlob) {
                  tl.to(
                    buriedBlob,
                    { scale: 1 - depth * 0.06, autoAlpha: 1 - depth * 0.15, ease: "none", duration: stepDur },
                    label,
                  );
                }
              }
            }

            tl.to({}, { duration: 0.35 });
          },
        });

        cards.forEach((card, ci) => {
          const blob = card.querySelector<HTMLElement>(".khiw-accent-blob");
          if (blob) {
            gsap.to(blob, {
              scale: "+=0.04",
              duration: 3.2 + ci * 0.3,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          }
          card.querySelectorAll<HTMLElement>(".khiw-squiggle").forEach((el, si) => {
            gsap.to(el, {
              x: `+=${12 + si * 6}`,
              y: `+=${6}`,
              duration: 2.6 + si * 0.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: ci * 0.1,
            });
          });
        });

        return pinCleanup;
      },
    },
    [mounted],
  );

  return (
    <section
      ref={(node) => {
        revealRef.current = node;
        sectionRef.current = node;
      }}
      id="how-it-works"
      className="relative overflow-x-clip rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#1e40af_0%,#2563eb_38%,#60a5fa_72%,#bfdbfe_100%)] pb-[clamp(48px,8vw,80px)] pt-[clamp(72px,10vw,120px)] text-white"
    >
      <KidsHowItWorksBackdrop sectionRef={sectionRef} />
      <SpaceStarfield density={1.4} sparkles />

      <div
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.12)_0%,transparent_40%),radial-gradient(circle_at_85%_60%,rgba(147,197,253,0.35)_0%,transparent_45%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1]">
        <div data-reveal className="mb-5">
          <MissionBadge>How it works</MissionBadge>
        </div>

        <div className="max-w-[640px]">
          <HedCursorEntry
            lead="Simple for parents."
            accent="Clear for children."
            tone="dark"
            size="clamp(30px, 4.5vw, 52px)"
          />
        </div>
      </PageRail>

      <PageRail className="relative z-[1] mt-[clamp(40px,6vw,64px)] min-[900px]:hidden">
        <div className="flex flex-col gap-6">
          {STEPS.map((step, i) => (
            <StepCard key={step.line} step={step} index={i} />
          ))}
        </div>
      </PageRail>

      {mounted && (
        <div
          ref={pinRef}
          className="khiw-pin relative z-[1] mt-[clamp(40px,6vw,64px)] hidden min-h-[100svh] w-full items-center justify-center py-6 min-[900px]:flex"
        >
          <div
            ref={stackRef}
            className={`relative mx-auto ${CARD_STACK_HEIGHT_CLASS} w-full max-w-[100vw] px-[clamp(20px,3vw,48px)]`}
          >
            {STEPS.map((step, i) => (
              <StepCard key={step.line} step={step} index={i} stacked />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
