"use client";

import { useRef, type ComponentType } from "react";
import { LuClipboardCheck, LuUsers, LuCreditCard, LuRocket } from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { MissionBadge, OrbitRing, SpacePlanet, SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";
import { KEC_STEPS } from "@/components/features/kids-english-course/_kids-english-course-data";
import { registerGsap, gsap, useGSAP, MQ } from "@/lib/motion";

registerGsap();

const STEPS = KEC_STEPS;
const STEP_ICONS: ComponentType<{ className?: string; strokeWidth?: number }>[] = [
  LuClipboardCheck,
  LuUsers,
  LuCreditCard,
  LuRocket,
];
const TONES = ["dark", "light", "blue", "dark"] as const;
const CARD_GAP = "clamp(140px,24vw,300px)";
const CARD_DOT_TOP = "clamp(72px,12vw,160px)";
const CARD_TILTS = [-2.5, 2, -1.5, 2] as const;

const CARD_TONE = {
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
} as const;

function StepCard({ step, index, tone }: { step: (typeof STEPS)[number]; index: number; tone: (typeof TONES)[number] }) {
  const num = String(index + 1).padStart(2, "0");
  const t = CARD_TONE[tone];
  const Icon = STEP_ICONS[index] ?? LuClipboardCheck;
  return (
    <article
      data-step-card
      data-card-tilt={CARD_TILTS[index] ?? 0}
      className={`group relative z-[1] flex min-h-[360px] w-full max-w-[460px] flex-col items-center justify-center overflow-hidden rounded-[clamp(32px,3.5vw,40px)] border px-[clamp(32px,4vw,52px)] py-[clamp(36px,4.5vw,56px)] text-center shadow-[0_36px_90px_-32px_rgba(10,15,76,0.5)] will-change-transform ${t.card}`}
    >
      <span className={`pointer-events-none absolute inset-0 ${t.sheen}`} aria-hidden />
      <span data-card-glow className={`pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 ${t.glow}`} aria-hidden />
      <span className={`pointer-events-none absolute -bottom-6 right-2 font-[family-name:var(--font-gotham)] text-[clamp(100px,14vw,180px)] font-black leading-none ${t.num}`} aria-hidden>
        {num}
      </span>
      <div className="relative flex flex-col items-center">
        <span className={`grid size-[clamp(52px,6vw,68px)] place-items-center rounded-[22px] ${t.badge}`}>
          <Icon className="size-[clamp(24px,2.8vw,32px)]" strokeWidth={2.2} aria-hidden />
        </span>
        <span className={`mt-[clamp(18px,2.2vw,26px)] font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.22em] ${t.eyebrow}`}>
          Step {num} / {String(STEPS.length).padStart(2, "0")}
        </span>
        <h3 className={`mt-[clamp(8px,1.2vw,14px)] m-0 font-[family-name:var(--font-gotham)] text-[clamp(22px,2.6vw,32px)] font-bold leading-[1.12] tracking-[-0.025em] ${t.title}`}>
          {step.title}
        </h3>
        <p className={`mt-[clamp(14px,1.8vw,20px)] m-0 max-w-[34ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.62] ${t.detail}`}>
          {step.detail}
        </p>
      </div>
    </article>
  );
}

export function KidsEnglishCourseHow() {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const cometRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const timeline = timelineRef.current;
      const lineFill = lineFillRef.current;
      if (!timeline || !lineFill) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-step-card]", timeline);
      const glows = gsap.utils.toArray<HTMLElement>("[data-card-glow]", timeline);
      const dots = gsap.utils.toArray<HTMLElement>("[data-step-dot]", timeline);
      const halos = gsap.utils.toArray<HTMLElement>("[data-dot-halo]", timeline);
      const comet = cometRef.current;
      const mm = gsap.matchMedia();

      const cardTilt = (el: HTMLElement) => Number.parseFloat(el.dataset.cardTilt ?? "0");
      const trackH = () => timeline.getBoundingClientRect().height;

      // Raw matchMedia kept: both branches are width-independent (the
      // timeline scrub and the reduce restore run at any width) — not
      // useMotionMedia's width-gated {desktop, static} pair. The scrub is a
      // multi-target choreography, not a scrubDrift/pinnedTimeline shape.
      mm.add(MQ.motionOk, () => {
        gsap.set(lineFill, { scaleY: 0, transformOrigin: "top center" });
        gsap.set(cards, (i: number, el: Element) => ({
          autoAlpha: 0,
          y: 56,
          scale: 0.92,
          rotation: cardTilt(el as HTMLElement) + (i % 2 === 0 ? -4 : 4),
        }));
        gsap.set(dots, { scale: 0.35, autoAlpha: 0.2 });
        gsap.set(halos, { scale: 0.3, autoAlpha: 0 });
        gsap.set(glows, { autoAlpha: 0 });
        if (comet) gsap.set(comet, { autoAlpha: 0, y: 0, scale: 0.6 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: timeline, start: "top 78%", end: "+=3600", scrub: 0.75, invalidateOnRefresh: true },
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
          if (dot) tl.to(dot, { scale: 1.1, autoAlpha: 1, ease: "back.out(2)", duration: slice * 0.35 }, at + slice * 0.04);
          if (halo) tl.fromTo(halo, { scale: 0.3, autoAlpha: 0.95 }, { scale: 3, autoAlpha: 0, ease: "power2.out", duration: slice * 0.5 }, at + slice * 0.04);
          tl.to(card, { autoAlpha: 1, y: 0, scale: 1, rotation: tilt, ease: "back.out(1.5)", duration: slice * 0.68 }, at + slice * 0.12);
          tl.to(glows[i], { autoAlpha: 0.85, duration: slice * 0.25 }, at + slice * 0.12);
          tl.to(glows[i], { autoAlpha: 0.32, duration: slice * 0.4 }, at + slice * 0.5);
        }

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(lineFill, { scaleY: 1 });
        gsap.set(cards, (_i: number, el: Element) => ({ autoAlpha: 1, y: 0, scale: 1, rotation: cardTilt(el as HTMLElement) }));
        gsap.set(dots, { scale: 1, autoAlpha: 1 });
        if (comet) gsap.set(comet, { autoAlpha: 0 });
      });

      const planetFloat = planetRef.current
        ? gsap.to(planetRef.current, { y: "+=20", duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" })
        : null;

      return () => {
        mm.revert();
        planetFloat?.kill();
      };
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="how-it-works" className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <SpaceStarfield density={1} sparkles palette="blue" />
        <div ref={planetRef} className="absolute right-[7%] top-[12%] will-change-transform max-[767px]:hidden">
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
          <HedCursorEntry lead="How enrollment" accent="works" align="center" size="clamp(28px, 4vw, 46px)" />
        </div>

        <div ref={timelineRef} className="relative mx-auto flex w-full max-w-[460px] flex-col items-center px-2">
          <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-0 w-px -translate-x-1/2 bg-[rgba(37,99,235,0.14)]" aria-hidden />
          <div ref={lineFillRef} className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#60a5fa] via-[#2563eb] to-[#1e40af]" aria-hidden />
          <div ref={cometRef} className="pointer-events-none absolute left-1/2 top-0 z-[2] -translate-x-1/2 will-change-transform" aria-hidden>
            <span className="relative block size-4 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_8px_rgba(96,165,250,0.95)]" />
          </div>

          {STEPS.map((step, i) => (
            <div key={step.title} className="relative flex w-full justify-center" style={i === 0 ? undefined : { paddingTop: CARD_GAP }}>
              {i > 0 ? (
                <span className="pointer-events-none absolute left-1/2 z-[2] -translate-x-1/2" style={{ top: CARD_DOT_TOP }}>
                  <span data-dot-halo className="absolute left-1/2 top-1/2 size-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563eb]/45" aria-hidden />
                  <span data-step-dot className="relative grid size-[22px] place-items-center rounded-full border-[3px] border-white bg-[#2563eb]" aria-hidden>
                    <span className="size-2 rounded-full bg-white/95" />
                  </span>
                </span>
              ) : null}
              <StepCard step={step} index={i} tone={TONES[i] ?? "dark"} />
            </div>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
