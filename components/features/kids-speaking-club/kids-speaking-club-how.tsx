"use client";

import { useRef, useState, type ComponentType } from "react";
import {
  LuClipboardCheck,
  LuUsers,
  LuCalendarCheck,
  LuMessageCircle,
} from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  MissionBadge,
  PlayfulStar,
  SpaceStarfield,
  SpacePlanet,
  OrbitRing,
} from "@/components/features/kids-shared/kids-space-decor";
import { KSC_STEPS } from "@/components/features/kids-speaking-club/_kids-speaking-club-data";
import { registerGsap, gsap, useGSAP, MQ } from "@/lib/motion";

registerGsap();

/* ============================================================
   Kids Speaking Club — "How it works" steps.
   A centered vertical timeline: three numbered cards (01 / 02 /
   03) connected by a thin vertical line. The cards alternate a
   dark→blue gradient / white / blue gradient treatment. On scroll
   progression the connecting line draws downward, a glowing comet
   head rides the drawn tip, node dots ignite with a halo pulse, and
   each card fades + rises in as the line reaches it (normal scroll,
   not pinned). Resting state (no JS / reduced motion) = all visible.
   The data-* hooks carry no styling — they are GSAP selectors only.
   ============================================================ */

// The reference shows three steps; use the first three KSC_STEPS.
const STEPS = KSC_STEPS.slice(0, 3);

const STEP_ICONS: ComponentType<{ className?: string; strokeWidth?: number }>[] = [
  LuClipboardCheck,
  LuUsers,
  LuCalendarCheck,
  LuMessageCircle,
];

type Tone = "dark" | "light" | "blue";

const TONES: Tone[] = ["dark", "light", "blue"];

const CARD_GAP = "clamp(160px,28vw,352px)";
const CARD_DOT_TOP = "clamp(80px,14vw,176px)";
const CARD_TILTS = [-2.5, 2, -1.5] as const;

const CARD_STICKERS = [
  { className: "-right-6 -top-5 w-10 text-[#fde047] rotate-12" },
  { className: "-left-7 top-[38%] w-8 text-[#c4b5fd] -rotate-6" },
  { className: "-right-5 bottom-[18%] w-9 text-[#93c5fd] rotate-[18deg]" },
] as const;

const CARD_TONE: Record<
  Tone,
  {
    card: string;
    num: string;
    title: string;
    detail: string;
    eyebrow: string;
    badge: string;
    sheen: string;
    glow: string;
  }
> = {
  dark: {
    card: "border-white/10 [background:linear-gradient(180deg,#0A0F4C_0%,#1e3a8a_55%,#2563eb_100%)]",
    num: "text-white/20",
    title: "text-white",
    detail: "text-white/65",
    eyebrow: "text-[#93c5fd]",
    badge: "bg-white/15 text-white ring-1 ring-white/25",
    sheen: "[background:radial-gradient(120%_80%_at_50%_-12%,rgba(147,197,253,0.4)_0%,transparent_62%)]",
    glow: "shadow-[0_0_64px_-4px_rgba(37,99,235,0.75)]",
  },
  light: {
    card: "border-[#2563eb]/25 bg-white",
    num: "text-[#0A0F4C]/12",
    title: "text-[#0A0F4C]",
    detail: "text-[var(--color-text-muted)]",
    eyebrow: "text-[#2563eb]",
    badge: "bg-gradient-to-br from-[#60a5fa] to-[#2563eb] text-white ring-1 ring-white/50",
    sheen: "[background:radial-gradient(120%_80%_at_50%_-12%,rgba(37,99,235,0.12)_0%,transparent_62%)]",
    glow: "shadow-[0_0_64px_-10px_rgba(37,99,235,0.5)]",
  },
  blue: {
    card: "border-white/10 [background:linear-gradient(180deg,#3b82f6_0%,#2563eb_70%,#1e40af_100%)]",
    num: "text-white/25",
    title: "text-white",
    detail: "text-white/75",
    eyebrow: "text-[#bfdbfe]",
    badge: "bg-white/15 text-white ring-1 ring-white/25",
    sheen: "[background:radial-gradient(120%_80%_at_50%_-12%,rgba(191,219,254,0.45)_0%,transparent_62%)]",
    glow: "shadow-[0_0_64px_-4px_rgba(96,165,250,0.75)]",
  },
};

function StepCard({
  step,
  index,
  tone,
}: {
  step: (typeof STEPS)[number];
  index: number;
  tone: Tone;
}) {
  const num = String(index + 1).padStart(2, "0");
  const total = String(STEPS.length).padStart(2, "0");
  const t = CARD_TONE[tone];
  const Icon = STEP_ICONS[index] ?? LuClipboardCheck;
  const tilt = CARD_TILTS[index] ?? 0;
  const sticker = CARD_STICKERS[index];

  return (
    <article
      data-step-card
      data-card-tilt={tilt}
      className={`group relative z-[1] flex min-h-[380px] w-full max-w-[460px] flex-col items-center justify-center overflow-hidden rounded-[clamp(32px,3.5vw,40px)] border px-[clamp(32px,4vw,52px)] py-[clamp(36px,4.5vw,56px)] text-center shadow-[0_36px_90px_-32px_rgba(10,15,76,0.5)] transition-[transform] duration-500 will-change-transform hover:-translate-y-2 hover:rotate-0 ${t.card}`}
    >
      {sticker ? (
        <span
          data-card-sticker
          className={`pointer-events-none absolute z-[3] will-change-transform ${sticker.className}`}
          aria-hidden
        >
          <PlayfulStar className="h-full w-full drop-shadow-[0_0_12px_currentColor]" />
        </span>
      ) : null}
      {/* top sheen */}
      <span className={`pointer-events-none absolute inset-0 ${t.sheen}`} aria-hidden />
      {/* accent arc along the top edge */}
      <span
        className={`pointer-events-none absolute -top-px left-1/2 h-1.5 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r ${step.accent} opacity-90`}
        aria-hidden
      />
      {/* breathing glow, brightened by GSAP as the card activates */}
      <span
        data-card-glow
        className={`pointer-events-none absolute inset-0 rounded-[clamp(32px,3.5vw,40px)] opacity-0 ${t.glow}`}
        aria-hidden
      />
      {/* oversized watermark numeral */}
      <span
        data-card-watermark
        className={`pointer-events-none absolute -bottom-6 right-2 select-none font-[family-name:var(--font-gotham)] text-[clamp(120px,16vw,200px)] font-black leading-none tracking-[-0.06em] will-change-transform ${t.num}`}
        aria-hidden
      >
        {num}
      </span>

      <div className="relative flex flex-col items-center">
        <span
          data-card-icon
          className={`grid size-[clamp(52px,6vw,68px)] place-items-center rounded-[22px] ${t.badge} shadow-[0_18px_36px_-14px_rgba(10,15,76,0.65)] will-change-transform`}
        >
          <Icon className="size-[clamp(24px,2.8vw,32px)]" strokeWidth={2.2} aria-hidden />
        </span>

        <span
          className={`mt-[clamp(18px,2.2vw,26px)] font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.22em] ${t.eyebrow}`}
        >
          Step {num} / {total}
        </span>

        <h3
          className={`mt-[clamp(8px,1.2vw,14px)] m-0 font-[family-name:var(--font-gotham)] text-[clamp(24px,2.8vw,34px)] font-bold leading-[1.12] tracking-[-0.025em] ${t.title}`}
        >
          {step.title}
        </h3>
        <p
          className={`mt-[clamp(14px,1.8vw,20px)] m-0 max-w-[32ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.62] ${t.detail}`}
        >
          {step.detail}
        </p>
      </div>
    </article>
  );
}

export function KidsSpeakingClubHow() {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const cometRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const root = rootRef.current;
      const timeline = timelineRef.current;
      const lineFill = lineFillRef.current;
      if (!root || !timeline || !lineFill) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-step-card]", timeline);
      const glows = gsap.utils.toArray<HTMLElement>("[data-card-glow]", timeline);
      const dots = gsap.utils.toArray<HTMLElement>("[data-step-dot]", timeline);
      const halos = gsap.utils.toArray<HTMLElement>("[data-dot-halo]", timeline);
      const comet = cometRef.current;
      const mm = gsap.matchMedia();

      const cardTilt = (el: HTMLElement) =>
        Number.parseFloat(el.dataset.cardTilt ?? "0");

      const trackH = () => timeline.getBoundingClientRect().height;

      mm.add(MQ.motionOk, () => {
        gsap.set(lineFill, { scaleY: 0, transformOrigin: "top center" });
        gsap.set(cards, (i: number, el: Element) => {
          const card = el as HTMLElement;
          return {
            autoAlpha: 0,
            y: 56,
            scale: 0.92,
            rotation: cardTilt(card) + (i % 2 === 0 ? -4 : 4),
          };
        });
        gsap.set(dots, { scale: 0.35, autoAlpha: 0.2 });
        gsap.set(halos, { scale: 0.3, autoAlpha: 0 });
        gsap.set(glows, { autoAlpha: 0 });
        if (comet) gsap.set(comet, { autoAlpha: 0, y: 0, scale: 0.6 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: timeline,
            start: "top 78%",
            end: "+=3200",
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        const n = cards.length;

        if (comet) {
          tl.to(comet, { autoAlpha: 1, scale: 1, duration: 0.04 }, 0);
          tl.to(comet, { y: () => trackH(), ease: "none", duration: 1 }, 0);
          tl.to(comet, { autoAlpha: 0, scale: 0.8, duration: 0.05 }, 0.96);
        }

        for (let i = 0; i < n; i++) {
          const at = i / n;
          const slice = 1 / n;
          const card = cards[i];
          const tilt = cardTilt(card);

          tl.to(lineFill, { scaleY: (i + 1) / n, duration: slice }, at);

          const dot = i > 0 ? dots[i - 1] : null;
          const halo = i > 0 ? halos[i - 1] : null;
          if (dot) {
            tl.to(
              dot,
              { scale: 1.1, autoAlpha: 1, ease: "back.out(2)", duration: slice * 0.35 },
              at + slice * 0.04,
            );
            tl.to(
              dot,
              { scale: 1, ease: "elastic.out(1, 0.5)", duration: slice * 0.2 },
              at + slice * 0.18,
            );
          }
          if (halo) {
            tl.fromTo(
              halo,
              { scale: 0.3, autoAlpha: 0.95 },
              { scale: 3, autoAlpha: 0, ease: "power2.out", duration: slice * 0.5 },
              at + slice * 0.04,
            );
          }

          tl.to(
            card,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotation: tilt,
              ease: "back.out(1.5)",
              duration: slice * 0.68,
            },
            at + slice * 0.12,
          );

          tl.to(glows[i], { autoAlpha: 0.85, duration: slice * 0.25 }, at + slice * 0.12);
          tl.to(glows[i], { autoAlpha: 0.32, duration: slice * 0.4 }, at + slice * 0.5);
        }

        const planetFloat = planetRef.current
          ? gsap.to(planetRef.current, {
              y: "+=20",
              duration: 7,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            })
          : null;

        const cardFloats = cards.map((card, i) =>
          gsap.to(card, {
            y: "+=8",
            rotation: `+=${i % 2 === 0 ? 0.5 : -0.5}`,
            duration: 2.8 + i * 0.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.2 + i * 0.2,
          }),
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          planetFloat?.kill();
          cardFloats.forEach((t) => t.kill());
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(lineFill, { scaleY: 1 });
        gsap.set(cards, (_i: number, el: Element) => ({
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotation: cardTilt(el as HTMLElement),
        }));
        gsap.set(dots, { scale: 1, autoAlpha: 1 });
        gsap.set(halos, { autoAlpha: 0 });
        gsap.set(glows, { autoAlpha: 0.3 });
        if (comet) gsap.set(comet, { autoAlpha: 0 });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      {/* ambient space decor */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <SpaceStarfield density={1} sparkles palette="blue" />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_18%_8%,rgba(255,255,255,0.75)_0%,transparent_42%),radial-gradient(circle_at_88%_92%,rgba(191,219,254,0.45)_0%,transparent_48%)]" />
        <div
          ref={planetRef}
          className="absolute right-[7%] top-[12%] will-change-transform max-[767px]:hidden"
        >
          <OrbitRing className="absolute -inset-10 text-[#2563eb]/30" />
          <SpacePlanet size={116} tone="blue" />
        </div>
      </div>

      <PageRail className="relative z-[1]">
        <div className="mx-auto mb-[clamp(40px,6vw,72px)] max-w-[560px] text-center">
          <div className="mb-4 flex justify-center">
            <MissionBadge className="!border-[#2563eb]/30 !bg-white/80 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]">
              How it works
            </MissionBadge>
          </div>
          <HedCursorEntry
            lead="How to"
            accent="join"
            align="center"
            size="clamp(28px, 4vw, 46px)"
            onComplete={() => setSubPlay(true)}
          />
          <div className="mx-auto mt-5 max-w-[46ch]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.15}
              blurStrength={3}
              size="clamp(15px,1.5vw,17px)"
              color="var(--color-text-muted)"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62] text-center"
            >
              Three clear steps from fit check to regular speaking practice.
            </ScrollReveal>
          </div>
        </div>

        {/* Centered vertical timeline */}
        <div
          ref={timelineRef}
          className="relative mx-auto flex w-full max-w-[460px] flex-col items-center px-2"
        >
          {/* track + drawing fill — runs the full height behind the cards */}
          <div
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-0 w-px -translate-x-1/2 bg-[rgba(37,99,235,0.14)]"
            aria-hidden
          />
          <div
            ref={lineFillRef}
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#60a5fa] via-[#2563eb] to-[#1e40af] shadow-[0_0_18px_3px_rgba(37,99,235,0.45)]"
            aria-hidden
          />
          {/* comet head riding the drawn tip */}
          <div
            ref={cometRef}
            className="pointer-events-none absolute left-1/2 top-0 z-[2] -translate-x-1/2 will-change-transform"
            aria-hidden
          >
            <span className="relative block size-4 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_8px_rgba(96,165,250,0.95),0_0_36px_14px_rgba(37,99,235,0.6)]">
              <span className="absolute inset-0 animate-pulse rounded-full bg-[#bfdbfe]/60 blur-[2px]" />
            </span>
          </div>

          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="relative flex w-full justify-center"
              style={i === 0 ? undefined : { paddingTop: CARD_GAP }}
            >
              {i > 0 ? (
                <span
                  className="pointer-events-none absolute left-1/2 z-[2] -translate-x-1/2"
                  style={{ top: CARD_DOT_TOP }}
                >
                  <span
                    data-dot-halo
                    className="absolute left-1/2 top-1/2 size-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563eb]/45 will-change-transform"
                    aria-hidden
                  />
                  <span
                    data-step-dot
                    className="relative grid size-[22px] place-items-center rounded-full border-[3px] border-white bg-[#2563eb] shadow-[0_0_16px_4px_rgba(37,99,235,0.55)] will-change-transform"
                    aria-hidden
                  >
                    <span className="size-2 rounded-full bg-white/95" />
                  </span>
                </span>
              ) : null}
              <StepCard step={step} index={i} tone={TONES[i]} />
            </div>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
