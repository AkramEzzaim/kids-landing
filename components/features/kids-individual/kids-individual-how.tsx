"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { KidsHowItWorksBackdrop } from "@/components/features/kids-shared/kids-how-it-works-backdrop";
import {
  KidCloud,
  KidComet,
  MissionBadge,
  PlayfulStar,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import { KIP_STEPS } from "@/components/features/kids-individual/_kids-individual-data";
import { registerGsap, gsap, useMotionMedia, pinnedTimeline, useScrollReveal, M } from "@/lib/motion";

registerGsap();

const STEPS = KIP_STEPS;
const STEP_COUNT = STEPS.length;
const SCROLL_PER_STEP = 620;
const PIN_HOLD = 380;
const PIN_SCROLL = (STEP_COUNT - 1) * SCROLL_PER_STEP + PIN_HOLD;
const STACK_PEEK = 24;
const STACK_SCALE = 0.05;
const BLUR_STEP = 7;
const STACK_Z = ["z-[1]", "z-[2]", "z-[3]", "z-[4]"] as const;
const CARD_STACK_HEIGHT_CLASS = "h-[min(880px,calc(100svh-48px))]";
const ACCENT_YELLOW = "#fde047";

function WaveSquiggle({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none ${className}`} viewBox="0 0 200 80" fill="none" aria-hidden>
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
    case "astronaut":
      return (
        <Image
          src="/small-astronaut.png"
          alt=""
          width={600}
          height={800}
          sizes="(max-width: 899px) 52vw, 380px"
          className="relative z-[2] h-auto max-h-[min(64vh,560px)] w-[min(52vw,380px)] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,0,0,0.38)]"
          style={{ height: "auto" }}
        />
      );
    case "rocket":
      return (
        <Image
          src="/rocket_no-bg.png"
          alt=""
          width={800}
          height={1000}
          sizes="(max-width: 899px) 68vw, 480px"
          className="relative z-[2] h-auto max-h-[min(62vh,540px)] w-[min(68vw,480px)] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,0,0,0.4)]"
          style={{ height: "auto" }}
        />
      );
    case "rocket-launch":
      return (
        <Image
          src="/rocket_kid.png"
          alt=""
          width={800}
          height={1000}
          priority={false}
          sizes="(max-width: 899px) 68vw, 480px"
          className="relative z-[2] h-auto max-h-[min(62vh,540px)] w-[min(68vw,480px)] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(0,0,0,0.4)]"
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
      className={`kihiw-card will-change-[transform,filter] ${
        stacked
          ? `absolute inset-0 ${STACK_Z[index] ?? "z-[1]"}`
          : `relative ${CARD_STACK_HEIGHT_CLASS}`
      }`}
    >
      <div
        className={`relative grid h-full w-full overflow-hidden rounded-[clamp(28px,3vw,40px)] border-[3px] border-white/25 ${step.cardBg} min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_minmax(240px,22%)] min-[900px]:items-stretch`}
      >
        <WaveSquiggle className="kihiw-squiggle absolute left-[4%] top-[8%] w-32 text-white/90 max-[899px]:hidden" />
        <WaveSquiggle className="kihiw-squiggle absolute bottom-[12%] right-[38%] w-40 rotate-12 text-[#dbeafe] max-[899px]:hidden" />
        <PlayfulStar className="kihiw-squiggle pointer-events-none absolute right-[28%] top-[6%] size-5 text-[#fde047]/80 max-[899px]:hidden" />

        <div className="kihiw-headline relative z-[3] flex min-w-0 flex-col justify-center px-[clamp(28px,5vw,64px)] py-[clamp(32px,5vh,48px)]">
          <p className="kihiw-eyebrow m-0 font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.2em] text-white/55">
            Step {index + 1} of {STEP_COUNT}
          </p>
          <h3 className="kihiw-title mt-4 m-0 font-[family-name:var(--font-gotham)] text-[clamp(28px,3.8vw,52px)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            {step.lead}{" "}
            <HandDrawnOval>
              <span className="text-white">{step.highlight}</span>
            </HandDrawnOval>
          </h3>
          <p className="kihiw-sub mt-5 m-0 max-w-[34ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,18px)] leading-[1.62] text-white/70">
            {step.tail}
          </p>
        </div>

        <div
          className="relative flex min-h-[280px] min-w-0 items-end justify-center overflow-visible px-[clamp(12px,2vw,24px)] pb-[clamp(16px,3vh,32px)] min-[900px]:min-h-0"
          aria-hidden
        >
          {!step.hideBlob ? (
            <div
              className={`kihiw-accent-blob pointer-events-none absolute aspect-square w-[min(72vw,420px)] rounded-full ${step.blobClass} ${step.blobPos}`}
            />
          ) : null}
          <div className="kihiw-decor-hero relative flex h-full w-full items-end justify-center">
            <StepIllustration type={step.illustration} />
          </div>
        </div>

        <div className="relative z-[4] flex min-w-0 items-center px-[clamp(20px,3vw,40px)] py-[clamp(24px,4vh,40px)] min-[900px]:px-[clamp(16px,2vw,28px)] min-[900px]:py-8">
          <div className="kihiw-glass-panel w-full rounded-[clamp(24px,2.5vw,32px)] border border-white/35 bg-white/20 p-[clamp(24px,3vw,36px)] shadow-[0_24px_64px_-16px_rgba(37,99,235,0.35)] backdrop-blur-xl">
            <div className="flex items-start justify-between gap-3">
              <span className="kihiw-glass-num font-[family-name:var(--font-gotham)] text-[clamp(40px,5vw,56px)] font-bold leading-none tracking-[-0.04em] text-white">
                {stepNum}
              </span>
              <SparkleDoodle className="size-8 shrink-0 text-[#fde047]/90" />
            </div>
            <p className="kihiw-glass-line mt-5 m-0 font-[family-name:var(--font-inter)] text-[clamp(14px,1.35vw,16px)] leading-[1.62] text-white/85">
              {step.line}
            </p>
            <div className="kihiw-glass-dots mt-6 flex items-center gap-2">
              {STEPS.map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-7 bg-[#fde047]" : "w-2.5 bg-white/35"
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

export function KidsIndividualHow() {
  const revealRef = useScrollReveal<HTMLElement>();
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const rocketTrailRef = useRef<SVGPathElement>(null);
  const rocketShipRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useMotionMedia(
    pinRef,
    {
      static: () => {
        const stack = stackRef.current;
        if (!stack || !mounted) return;
        gsap.set(
          stack.querySelectorAll(
            ".kihiw-card, .kihiw-headline > *, .kihiw-glass-panel, .kihiw-accent-blob, .kihiw-decor-hero, .kihiw-squiggle",
          ),
          { clearProps: "all" },
        );
      },

      desktop: () => {
        const pin = pinRef.current;
        const stack = stackRef.current;
        if (!pin || !stack || !mounted) return;
        const cards = gsap.utils.toArray<HTMLElement>(".kihiw-card", stack);
        if (cards.length < 2) return;

        const headlineBits = (card: HTMLElement) =>
          card.querySelectorAll<HTMLElement>(".kihiw-eyebrow, .kihiw-title, .kihiw-sub");
        const glassBits = (card: HTMLElement) =>
          card.querySelectorAll<HTMLElement>(".kihiw-glass-num, .kihiw-glass-line, .kihiw-glass-dots");

        cards.forEach((card) => {
          gsap.set(card, { transformOrigin: "50% 0%" });
          gsap.set(headlineBits(card), { y: 40, autoAlpha: 0 });
          gsap.set(glassBits(card), { y: 32, autoAlpha: 0 });
          gsap.set(card.querySelector(".kihiw-glass-panel"), { scale: 0.9 });
          const blob = card.querySelector<HTMLElement>(".kihiw-accent-blob");
          const hero = card.querySelector<HTMLElement>(".kihiw-decor-hero");
          const squiggles = card.querySelectorAll<HTMLElement>(".kihiw-squiggle");
          if (blob) gsap.set(blob, { scale: 0.7, autoAlpha: 0 });
          if (hero) gsap.set(hero, { y: 64, scale: 0.86, rotation: -4 });
          gsap.set(squiggles, { autoAlpha: 0, x: -24, rotation: -8 });
        });

        gsap.set(cards[0], { y: 0, scale: 1, rotation: 0, filter: "blur(0px)", autoAlpha: 1 });
        gsap.set(headlineBits(cards[0]), { y: 0, autoAlpha: 1 });
        gsap.set(glassBits(cards[0]), { y: 0, autoAlpha: 1 });
        gsap.set(cards[0].querySelector(".kihiw-glass-panel"), { scale: 1 });
        const firstBlob = cards[0].querySelector<HTMLElement>(".kihiw-accent-blob");
        if (firstBlob) gsap.set(firstBlob, { scale: 1, autoAlpha: 1 });
        const firstHero = cards[0].querySelector<HTMLElement>(".kihiw-decor-hero");
        if (firstHero) gsap.set(firstHero, { y: 0, scale: 1, rotation: 0 });
        gsap.set(cards[0].querySelectorAll(".kihiw-squiggle"), { autoAlpha: 1, x: 0, rotation: 0 });

        cards.slice(1).forEach((card) => {
          gsap.set(card, {
            y: "118%",
            scale: 0.92,
            rotation: 3,
            filter: "blur(12px)",
            autoAlpha: 1,
          });
        });

        const section = sectionRef.current;
        const trail = rocketTrailRef.current;
        const ship = rocketShipRef.current;

        if (trail) {
          const len = trail.getTotalLength();
          gsap.set(trail, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.65 });
        }

        const stepDur = 1;

        const pinCleanup = pinnedTimeline({
          trigger: pin,
          end: `+=${PIN_SCROLL}`,
          scrub: 0.5,
          vars: {
            toggleClass: section ? { targets: section, className: "kihiw-section--pinned" } : undefined,
          },
          build: (tl) => {
            if (trail && ship) {
              tl.to(trail, { strokeDashoffset: 0, ease: "none", duration: STEP_COUNT - 1 }, 0);
              tl.to(
                ship,
                {
                  motionPath: {
                    path: trail,
                    align: trail,
                    alignOrigin: [0.5, 0.5],
                    autoRotate: true,
                  },
                  ease: "none",
                  duration: STEP_COUNT - 1,
                },
                0,
              );
            }

            for (let i = 1; i < cards.length; i++) {
              const label = `cover-${i}`;
              tl.addLabel(label, (i - 1) * stepDur);
              const incoming = cards[i];
              const panel = incoming.querySelector<HTMLElement>(".kihiw-glass-panel");
              const accentBlob = incoming.querySelector<HTMLElement>(".kihiw-accent-blob");
              const decorHero = incoming.querySelector<HTMLElement>(".kihiw-decor-hero");

              tl.fromTo(
                incoming,
                { y: "118%", scale: 0.92, rotation: 3, filter: "blur(12px)" },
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
                { y: 0, autoAlpha: 1, stagger: 0.08, ease: M.easeOut, duration: stepDur * 0.78 },
                `${label}+=${stepDur * 0.1}`,
              );

              if (panel) {
                tl.to(
                  panel,
                  { scale: 1, ease: "back.out(1.5)", duration: stepDur * 0.72 },
                  `${label}+=${stepDur * 0.14}`,
                );
              }

              tl.to(
                glassBits(incoming),
                { y: 0, autoAlpha: 1, stagger: 0.06, ease: M.easeOut, duration: stepDur * 0.68 },
                `${label}+=${stepDur * 0.18}`,
              );

              if (accentBlob) {
                tl.fromTo(
                  accentBlob,
                  { scale: 0.7, autoAlpha: 0 },
                  { scale: 1, autoAlpha: 1, ease: "back.out(1.7)", duration: stepDur * 0.88 },
                  label,
                );
              }

              if (decorHero) {
                tl.fromTo(
                  decorHero,
                  { y: 64, scale: 0.86, rotation: -4 },
                  { y: 0, scale: 1, rotation: 0, ease: M.easeOut, duration: stepDur * 0.92 },
                  `${label}+=${stepDur * 0.06}`,
                );
              }

              tl.to(
                incoming.querySelectorAll(".kihiw-squiggle"),
                { autoAlpha: 1, x: 0, rotation: 0, stagger: 0.07, ease: "back.out(1.4)", duration: stepDur * 0.55 },
                `${label}+=${stepDur * 0.22}`,
              );

              for (let j = 0; j < i; j++) {
                const depth = i - j;
                const buried = cards[j];
                tl.to(
                  buried,
                  {
                    y: -depth * STACK_PEEK,
                    scale: 1 - depth * STACK_SCALE,
                    rotation: depth * -2,
                    filter: `blur(${Math.min(depth * BLUR_STEP, 22)}px)`,
                    autoAlpha: 1 - depth * 0.12,
                    ease: M.easeInOut,
                    duration: stepDur,
                  },
                  label,
                );

                tl.to(
                  buried.querySelector(".kihiw-glass-panel"),
                  {
                    scale: 1 - depth * 0.035,
                    autoAlpha: Math.max(0.18, 1 - depth * 0.28),
                    ease: "none",
                    duration: stepDur,
                  },
                  label,
                );

                tl.to(
                  headlineBits(buried),
                  {
                    y: -12 * depth,
                    autoAlpha: Math.max(0.1, 1 - depth * 0.32),
                    stagger: 0.02,
                    ease: "none",
                    duration: stepDur * 0.88,
                  },
                  label,
                );

                const buriedHero = buried.querySelector<HTMLElement>(".kihiw-decor-hero");
                const buriedBlob = buried.querySelector<HTMLElement>(".kihiw-accent-blob");
                if (buriedHero) {
                  tl.to(
                    buriedHero,
                    { y: -16 * depth, scale: 1 - depth * 0.06, rotation: depth * 2, ease: "none", duration: stepDur },
                    label,
                  );
                }
                if (buriedBlob) {
                  tl.to(
                    buriedBlob,
                    { scale: 1 - depth * 0.08, autoAlpha: 1 - depth * 0.18, ease: "none", duration: stepDur },
                    label,
                  );
                }
              }
            }

            tl.to({}, { duration: 0.4 });
          },
        });

        cards.forEach((card, ci) => {
          const blob = card.querySelector<HTMLElement>(".kihiw-accent-blob");
          if (blob) {
            gsap.to(blob, {
              scale: "+=0.05",
              duration: 3.4 + ci * 0.35,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          }
          const hero = card.querySelector<HTMLElement>(".kihiw-decor-hero");
          if (hero) {
            gsap.to(hero, {
              y: "+=10",
              rotation: "+=1.5",
              duration: 3.1 + ci * 0.25,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: ci * 0.15,
            });
          }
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
      <SpaceStarfield density={1.45} sparkles shine />

      <KidCloud className="pointer-events-none absolute left-[2%] top-[8%] w-[min(22vw,130px)] text-white/70" />
      <KidComet className="pointer-events-none absolute right-[4%] top-[14%] w-[min(16vw,96px)] text-[#6366f1]/50" />

      <div
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.12)_0%,transparent_40%),radial-gradient(circle_at_85%_60%,rgba(147,197,253,0.35)_0%,transparent_45%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1]">
        <div data-reveal className="mb-5">
          <MissionBadge>How it works</MissionBadge>
        </div>

        <div data-reveal className="max-w-[640px]">
          <HedCursorEntry
            lead="How enrollment"
            accent="works"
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
          className="kihiw-pin relative z-[1] mt-[clamp(40px,6vw,64px)] hidden min-h-[100svh] w-full items-center justify-center py-6 min-[900px]:flex"
        >
          <svg
            className="pointer-events-none absolute left-[clamp(12px,2vw,28px)] top-1/2 z-[5] hidden h-[min(72vh,640px)] w-[clamp(80px,10vw,120px)] -translate-y-1/2 min-[1100px]:block"
            viewBox="0 0 120 640"
            fill="none"
            aria-hidden
          >
            <path
              ref={rocketTrailRef}
              d="M60 20 C 20 120, 100 220, 60 320 S 20 520, 60 620"
              stroke="rgba(253,224,71,0.55)"
              strokeWidth="3"
              strokeDasharray="8 10"
              strokeLinecap="round"
            />
          </svg>

          <div
            ref={rocketShipRef}
            className="pointer-events-none absolute left-[clamp(28px,3vw,48px)] top-[18%] z-[6] hidden w-[clamp(56px,7vw,80px)] min-[1100px]:block"
            aria-hidden
          >
            <Image
              src="/rocket_no-bg.png"
              alt=""
              width={80}
              height={100}
              className="h-auto w-full -rotate-[55deg] drop-shadow-[0_8px_20px_rgba(37,99,235,0.45)]"
              style={{ height: "auto" }}
            />
          </div>

          <div
            ref={stackRef}
            className={`relative mx-auto ${CARD_STACK_HEIGHT_CLASS} w-full max-w-[100vw] px-[clamp(20px,3vw,48px)] min-[1100px]:pl-[clamp(100px,12vw,140px)]`}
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
