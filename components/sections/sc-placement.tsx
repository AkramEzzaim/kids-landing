"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  LuTriangleAlert,
  LuSparkles,
  LuGauge,
  LuUsers,
  LuTrendingUp,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { registerGsap, gsap, ScrollTrigger, useGSAP, M } from "@/lib/motion";

registerGsap();

/* ============================================================
   "Why placement matters for adults" — pinned switcher.
   Soft slate field · compact nav · large table cards · caption below.
   Panels crossfade in from the right; multicolor glow behind cards.
   ============================================================ */

const COLUMN_GAP = 96;
const SCROLL_PER_PANEL = 540;
const SCROLL_HOLD_LAST = 320;
const SCROLL_TRANSITION = 1400; // Increased to give the multi-stage camera sequence breathing room
const SCROLL_FINALE = 1040;
const WAVE_COVERAGE_BUFFER = 2.15; // Slightly bumped for guaranteed viewport coverage across unusual displays
const FINALE_COPY =
  "For adults, the right starting point is not a detail. It is one of the strongest drivers of progress.";
const PANEL_ENTER_X = 52;
const PANEL_ENTER_Y = 40;
const PANEL_EXIT_X = -28;
const PANEL_EXIT_Y = -24;
const NAV_ACTIVE_SCALE = 1.14;
const NAV_IDLE_SCALE = 0.88;
const NAV_IDLE_OPACITY = 0.38;
const PANEL_CROSSFADE_BLUR = 14;
const PANEL_ACTIVE_SCALE = 1;
const PANEL_ENTER_SCALE = 0.82;
const PANEL_EXIT_SCALE = 0.82;

function splitFinaleWords(text: string, keyPrefix: string) {
  return text.split(/(\s+)/).map((part, i) =>
    part.match(/^\s+$/) ? (
      part
    ) : (
      <span
        key={`${keyPrefix}-${i}`}
        className="wp-finale-word inline-block will-change-[opacity,filter,transform]"
      >
        {part}
      </span>
    ),
  );
}

function FinaleHeadline({ light = false }: { light?: boolean }) {
  const tone = light ? "text-[#f3f6ff]" : "text-navy";

  return (
    <h2
      className={`wp-finale-headline mx-auto w-full max-w-[min(920px,92vw)] font-[family-name:var(--font-gotham)] text-[clamp(28px,4.2vw,48px)] font-bold leading-[1.15] tracking-[-0.02em] text-balance ${tone}`}
    >
      <span className="wp-finale-root block" style={{ transformOrigin: "50% 50%" }}>
        <span className="block text-center">{splitFinaleWords(FINALE_COPY, "fin")}</span>
      </span>
    </h2>
  );
}

/** Lock transform-origin on the camera rig so scale zooms perfectly toward the target focal dot. */
function lockCameraOrigins(
  cameraRig: HTMLElement,
  sourceDot: HTMLElement,
  catalyst: HTMLElement,
) {
  const rigRect = cameraRig.getBoundingClientRect();
  const dotRect = sourceDot.getBoundingClientRect();
  
  // Calculate center points relative to the parent layout container
  const ox = ((dotRect.left + dotRect.width / 2 - rigRect.left) / rigRect.width) * 100;
  const oy = ((dotRect.top + dotRect.height / 2 - rigRect.top) / rigRect.height) * 100;
  const origin = `${ox}% ${oy}%`;

  // Use smooth structural sets with force3D enabled
  gsap.set(cameraRig, { transformOrigin: origin, force3D: true });
  gsap.set(catalyst, { transformOrigin: "50% 50%", force3D: true });
}

/** Place the propagation dot exactly over the active structural tracker coordinates. */
function syncCatalystPosition(
  pinEl: HTMLElement,
  sourceDot: HTMLElement,
  catalyst: HTMLElement,
) {
  const pinRect = pinEl.getBoundingClientRect();
  const dotRect = sourceDot.getBoundingClientRect();
  
  // Clean offset geometry calculation preventing sub-pixel misalignment jumps during scrub
  const computedLeft = dotRect.left - pinRect.left + dotRect.width / 2;
  const computedTop = dotRect.top - pinRect.top + dotRect.height / 2;

  gsap.set(catalyst, {
    left: computedLeft,
    top: computedTop,
    xPercent: -50,
    yPercent: -50,
  });
}

/** Compute the scale needed for the wave circle to blanket the pin viewport from its focal origin. */
function getViewportWaveScale(pinEl: HTMLElement, catalyst: HTMLElement): number {
  const pinRect = pinEl.getBoundingClientRect();
  const catalystRect = catalyst.getBoundingClientRect();
  const cx = catalystRect.left - pinRect.left + catalystRect.width / 2;
  const cy = catalystRect.top - pinRect.top + catalystRect.height / 2;
  const radius = Math.max(catalystRect.width / 2, 1);

  const corners: [number, number][] = [
    [0, 0],
    [pinRect.width, 0],
    [0, pinRect.height],
    [pinRect.width, pinRect.height],
  ];

  let maxReach = 0;
  for (const [x, y] of corners) {
    maxReach = Math.max(maxReach, Math.hypot(x - cx, y - cy));
  }

  return (maxReach / radius) * WAVE_COVERAGE_BUFFER;
}

/**
 * Enhanced Multi-Stage Cinematic Finale on one continuous scrub timeline:
 * Optimized with smooth step overlaps to create an elite, professional transition.
 */
function appendCinematicFinale(
  tl: gsap.core.Timeline,
  pinEl: HTMLElement,
  cameraRig: HTMLElement,
  navDots: HTMLElement[],
  navLabels: HTMLElement[],
  panels: HTMLElement[],
  glows: HTMLElement[],
  transitionStart: number,
  transitionSpan: number,
  finaleSpan: number,
  bgSoft?: HTMLElement | null,
  bgNavy?: HTMLElement | null,
) {
  const overlay = pinEl.querySelector<HTMLElement>(".wp-cinematic-overlay");
  const catalyst = pinEl.querySelector<HTMLElement>(".wp-catalyst");
  const cinematicBg = pinEl.querySelector<HTMLElement>(".wp-cinematic-bg");
  const glowA = pinEl.querySelector<HTMLElement>(".wp-glow-a");
  const glowB = pinEl.querySelector<HTMLElement>(".wp-glow-b");
  const words = gsap.utils.toArray<HTMLElement>(".wp-finale-word", pinEl);
  const sourceDot = navDots[DIFFERENCE_PANEL_INDEX];

  if (!overlay || !catalyst || !cinematicBg || !sourceDot) return;

  // Isolate text and cards to blur smoothly without hitching full frame wrappers
  const dofTargets = [
    ...navLabels,
    ...navDots.filter((_, i) => i !== DIFFERENCE_PANEL_INDEX),
    ...panels,
    ...glows,
  ];

  const t0 = transitionStart;
  
  // Re-engineered structural duration pacing for seamless interpolation
  const dofDur = transitionSpan * 0.40;     // Soft onset depth of field transition window
  const zoomDur = transitionSpan * 0.60;    // Extended camera dolly overlap
  const dotDur = transitionSpan * 0.38;     // Smooth but highly accelerated wave canvas blend
  
  const zoomAt = t0 + transitionSpan * 0.05; // Engage zoom sooner to sync flawlessly with the incoming blur
  const dotAt = t0 + transitionSpan * 0.55;  // Fire wave circle exactly at peak deceleration velocity
  const glowAt = t0 + transitionSpan * 0.78;
  const textAt = t0 + transitionSpan * 0.88 + finaleSpan * 0.05;

  // Initialize base performance styles cleanly
  gsap.set(cameraRig, { scale: 1, autoAlpha: 1, force3D: true });
  gsap.set(dofTargets, { filter: "blur(0px)", opacity: 1, scale: 1, force3D: true });
  gsap.set(sourceDot, {
    filter: "blur(0px)",
    opacity: 1,
    scale: 1,
    force3D: true,
    willChange: "transform, opacity, filter",
  });
  gsap.set(overlay, { autoAlpha: 0, visibility: "hidden" });
  gsap.set(catalyst, { autoAlpha: 0, scale: 1 });
  gsap.set(cinematicBg, { opacity: 0 });
  gsap.set([glowA, glowB].filter(Boolean), { scale: 0.3, opacity: 0, force3D: true });
  gsap.set(words, { opacity: 0, filter: "blur(25px)", scale: 0.93, force3D: true });

  // Pre-calculate structural offsets cleanly on timeline entry lifecycle points
  tl.add(() => {
    lockCameraOrigins(cameraRig, sourceDot, catalyst);
    syncCatalystPosition(pinEl, sourceDot, catalyst);
  }, t0);

  // STAGE 1 — DEPTH OF FIELD BLUR (The Setup)
  tl.to(
    dofTargets,
    {
      filter: "blur(20px)",
      opacity: 0.1,
      scale: 0.95,
      ease: "power2.out",
      duration: dofDur,
    },
    t0,
  );

  // Focus emphasis directly locked onto the final item dot
  tl.to(
    sourceDot,
    { 
      scale: 1.6, 
      boxShadow: "0 0 30px rgba(37,99,235,1)",
      ease: "power2.inOut", 
      duration: dofDur 
    },
    t0,
  );

  // STAGE 2 — SPATIAL CAMERA DOLLY ZOOM (Smooth acceleration)
  tl.to(
    cameraRig,
    { 
      scale: 1.35, 
      ease: "power2.in", 
      duration: zoomDur 
    },
    zoomAt,
  );

  // STAGE 3 — VIEWPORT WAVE CIRCLE EXPANSION
  tl.add(() => {
    syncCatalystPosition(pinEl, sourceDot, catalyst);
    gsap.set(catalyst, { scale: 1, force3D: true });
  }, dotAt);
  tl.set(catalyst, { autoAlpha: 1 }, dotAt);
  tl.set(sourceDot, { autoAlpha: 0 }, dotAt);
  tl.set(overlay, { autoAlpha: 1, visibility: "visible" }, dotAt);

  tl.to(
    catalyst,
    {
      scale: () => getViewportWaveScale(pinEl, catalyst),
      ease: "power3.in",
      duration: dotDur,
      force3D: true,
    },
    dotAt,
  );

  // Morph canvas context directly to the rich brand navy background
  tl.to(
    cinematicBg,
    { opacity: 1, ease: "power1.inOut", duration: dotDur * 0.7 },
    dotAt + dotDur * 0.05,
  );
  if (bgSoft) {
    tl.to(
      bgSoft,
      { autoAlpha: 0, ease: "power2.inOut", duration: dotDur * 0.55 },
      dotAt,
    );
  }
  if (bgNavy) {
    tl.to(
      bgNavy,
      { autoAlpha: 1, ease: "power1.inOut", duration: dotDur * 0.6 },
      dotAt + dotDur * 0.04,
    );
  }
  tl.to(
    catalyst,
    { autoAlpha: 0, ease: "power2.in", duration: dotDur * 0.25 },
    dotAt + dotDur * 0.75,
  );
  tl.to(
    dofTargets,
    { autoAlpha: 0, ease: "power2.in", duration: dotDur * 0.4 },
    dotAt,
  );
  tl.to(
    cameraRig,
    { autoAlpha: 0, ease: "power2.in", duration: dotDur * 0.4 },
    dotAt + dotDur * 0.05,
  );

  // STAGE 4 — ATMOSPHERIC GLOW & LENS-BLUR HEADLINE FOCUS
  if (glowA) {
    tl.to(
      glowA,
      { scale: 1.25, opacity: 0.88, ease: "power3.out", duration: finaleSpan * 0.55 },
      glowAt,
    );
  }
  if (glowB) {
    tl.to(
      glowB,
      { scale: 1.4, opacity: 0.68, ease: "power3.out", duration: finaleSpan * 0.58 },
      glowAt + finaleSpan * 0.04,
    );
  }
  tl.to(
    words,
    {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      stagger: { each: 0.02, from: "start" },
      ease: "power4.out",
      duration: finaleSpan * 0.7,
    },
    textAt,
  );
}

function setupMobileFinale(section: HTMLElement) {
  const block = section.querySelector<HTMLElement>(".wp-finale-mobile");
  if (!block) return;

  const bg = block.querySelector<HTMLElement>(".wp-finale-mobile-bg");
  const glowA = block.querySelector<HTMLElement>(".wp-glow-a");
  const glowB = block.querySelector<HTMLElement>(".wp-glow-b");
  const words = gsap.utils.toArray<HTMLElement>(".wp-finale-word", block);

  gsap.set(bg, { opacity: 0.4 });
  gsap.set([glowA, glowB].filter(Boolean), { scale: 0.4, opacity: 0 });
  gsap.set(words, { opacity: 0, filter: "blur(25px)", scale: 0.93 });

  const pinTl = gsap.timeline({ defaults: { ease: "none" } });
  pinTl.to(bg, { opacity: 1, duration: 0.18 }, 0);
  if (glowA) pinTl.to(glowA, { scale: 1.15, opacity: 0.8, duration: 0.35 }, 0.08);
  if (glowB) pinTl.to(glowB, { scale: 1.3, opacity: 0.55, duration: 0.38 }, 0.14);
  pinTl.to(
    words,
    {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      stagger: { each: 0.03, from: "start" },
      ease: "power2.out",
      duration: 0.55,
    },
    0.22,
  );

  return ScrollTrigger.create({
    trigger: block,
    start: "top top",
    end: `+=${SCROLL_FINALE}`,
    pin: true,
    scrub: 1,
    animation: pinTl,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  });
}

const PANELS = [
  {
    id: "low",
    menuTitle: "Level is too low",
    headline: "Level is too low",
    body: "The course feels slow, redundant, and frustrating.",
    caption:
      "When the level sits below your real ability, every session feels like repetition instead of progress.",
    metrics: [
      { label: "Pace", value: "Feels redundant" },
      { label: "Motivation", value: "Drops quickly" },
      { label: "ROI", value: "Time feels wasted" },
    ],
    variant: "risk" as const,
  },
  {
    id: "high",
    menuTitle: "Level is too high",
    headline: "Level is too high",
    body: "Speaking confidence drops and you start holding back.",
    caption:
      "A group that moves too fast quietly trains hesitation — especially in live speaking moments.",
    metrics: [
      { label: "Confidence", value: "Erodes in live use" },
      { label: "Participation", value: "You hold back" },
      { label: "Momentum", value: "Hard to sustain" },
    ],
    variant: "risk" as const,
  },
  {
    id: "group",
    menuTitle: "Group fit is weak",
    headline: "Group fit is weak",
    body: "Participation becomes harder and momentum breaks.",
    caption:
      "Even the right level fails when the group rhythm, pace, and participation style do not match you.",
    metrics: [
      { label: "Engagement", value: "Inconsistent" },
      { label: "Rhythm", value: "Breaks early" },
      { label: "Progress", value: "Feels uneven" },
    ],
    variant: "risk" as const,
  },
  {
    id: "difference",
    menuTitle: "The Bridgeway Difference",
    headline: "The Bridgeway Difference",
    body: "Placement shapes four things.",
    caption:
      "Placement protects your time — comfort, pace, participation, and return.",
    points: [
      {
        term: "Comfort",
        detail: "How confident you feel speaking up.",
        icon: LuSparkles,
        tile: "white",
        badge: "soft",
      },
      {
        term: "Pace",
        detail: "Challenged without burning out.",
        icon: LuGauge,
        tile: "royal",
        badge: "blue",
      },
      {
        term: "Participation",
        detail: "Active engagement, not passive listening.",
        icon: LuUsers,
        tile: "soft",
        badge: "blue",
      },
      {
        term: "ROI",
        detail: "Every hour feels worth your time.",
        icon: LuTrendingUp,
        tile: "navy",
        badge: "blue",
      },
    ],
    variant: "difference" as const,
  },
] as const;

type Panel = (typeof PANELS)[number];

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[rgba(10,15,76,0.08)] py-3.5 last:border-b-0">
      <span className="font-[var(--font-inter),sans-serif] text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
        {label}
      </span>
      <span className="font-[var(--font-gotham),sans-serif] text-[clamp(14px,1.4vw,16px)] font-bold text-navy">
        {value}
      </span>
    </div>
  );
}

type GlowBlob = {
  pos: string;
  color: string;
  blur: string;
  shape?: string;
};

const GLOW_VARIANTS: GlowBlob[][] = [
  [
    { pos: "-left-[10%] -top-[24%] h-[80%] w-[62%]", color: "rgba(37,99,235,0.78)", blur: "blur-[80px]" },
    { pos: "left-[20%] -top-[8%] h-[45%] w-[80%]", color: "rgba(59,130,246,0.52)", blur: "blur-[64px]", shape: "rounded-[42%]" },
    { pos: "-right-[12%] bottom-[-20%] h-[70%] w-[58%]", color: "rgba(10,15,76,0.62)", blur: "blur-[72px]" },
    { pos: "right-[5%] top-[40%] h-[35%] w-[30%]", color: "rgba(197,200,236,0.48)", blur: "blur-[54px]" },
  ],
  [
    { pos: "-right-[14%] -top-[10%] h-[95%] w-[48%]", color: "rgba(251,191,36,0.32)", blur: "blur-[74px]", shape: "rounded-[38%]" },
    { pos: "right-[8%] top-[15%] h-[50%] w-[55%]", color: "rgba(59,130,246,0.52)", blur: "blur-[68px]" },
    { pos: "-left-[8%] bottom-[-16%] h-[55%] w-[70%]", color: "rgba(10,15,76,0.56)", blur: "blur-[66px]" },
    { pos: "left-[5%] top-[55%] h-[30%] w-[40%]", color: "rgba(96,165,250,0.42)", blur: "blur-[56px]", shape: "rounded-[45%]" },
  ],
  [
    { pos: "left-[5%] -top-[18%] h-[50%] w-[95%]", color: "rgba(59,130,246,0.58)", blur: "blur-[72px]", shape: "rounded-[35%]" },
    { pos: "-left-[12%] top-[30%] h-[65%] w-[50%]", color: "rgba(10,15,76,0.64)", blur: "blur-[78px]" },
    { pos: "right-[0%] bottom-[-12%] h-[48%] w-[65%]", color: "rgba(37,99,235,0.55)", blur: "blur-[66px]" },
    { pos: "left-[45%] bottom-[10%] h-[38%] w-[42%]", color: "rgba(197,200,236,0.4)", blur: "blur-[58px]" },
  ],
  [
    { pos: "-right-[6%] -top-[22%] h-[68%] w-[72%]", color: "rgba(37,99,235,0.72)", blur: "blur-[76px]", shape: "rounded-[40%]" },
    { pos: "left-[25%] top-[5%] h-[40%] w-[55%]", color: "rgba(147,197,253,0.52)", blur: "blur-[62px]" },
    { pos: "-left-[10%] bottom-[-18%] h-[72%] w-[54%]", color: "rgba(10,15,76,0.62)", blur: "blur-[72px]" },
    { pos: "right-[10%] bottom-[5%] h-[45%] w-[38%]", color: "rgba(96,165,250,0.45)", blur: "blur-[64px]", shape: "rounded-[48%]" },
  ],
];

/** Section field per panel — alternates mood as cards switch during the pin */
const PANEL_SECTION_BG = [
  {
    base: "bg-[linear-gradient(180deg,#eef1f6_0%,#e6eaf2_48%,#e9edf4_100%)]",
    glow: "bg-[radial-gradient(90%_60%_at_100%_0%,rgba(217,228,252,0.75)_0%,transparent_55%)]",
    accent: "bg-[radial-gradient(70%_50%_at_0%_100%,rgba(37,99,235,0.1)_0%,transparent_65%)]",
    orbA:
      "left-[72%] top-[-8%] h-[min(480px,55vw)] w-[min(480px,55vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.26)_0%,transparent_68%)] blur-[84px]",
    orbB:
      "left-[8%] bottom-[-12%] h-[min(360px,42vw)] w-[min(360px,42vw)] rounded-full bg-[radial-gradient(circle,rgba(197,200,236,0.4)_0%,transparent_70%)] blur-[72px]",
    dark: false,
  },
  {
    base: "bg-[linear-gradient(180deg,#faf9f6_0%,#f3f0ea_50%,#ebe6de_100%)]",
    glow: "bg-[radial-gradient(62%_48%_at_88%_8%,rgba(251,191,36,0.16)_0%,transparent_62%)]",
    accent: "bg-[radial-gradient(58%_52%_at_4%_92%,rgba(37,99,235,0.12)_0%,transparent_68%)]",
    orbA:
      "left-[85%] top-[5%] h-[min(420px,50vw)] w-[min(420px,50vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.22)_0%,transparent_65%)] blur-[78px]",
    orbB:
      "left-[5%] bottom-[0%] h-[min(340px,40vw)] w-[min(340px,40vw)] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.24)_0%,transparent_68%)] blur-[70px]",
    dark: false,
  },
  {
    base: "bg-[linear-gradient(155deg,#dbe4ff_0%,#c5d4fb_42%,#d9e4fc_100%)]",
    glow: "bg-[radial-gradient(78%_58%_at_50%_112%,rgba(37,99,235,0.32)_0%,transparent_60%)]",
    accent: "bg-[radial-gradient(48%_38%_at_96%_8%,rgba(255,255,255,0.58)_0%,transparent_72%)]",
    orbA:
      "left-[50%] bottom-[-15%] h-[min(520px,60vw)] w-[min(520px,60vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.36)_0%,transparent_62%)] blur-[92px]",
    orbB:
      "left-[92%] top-[-5%] h-[min(300px,35vw)] w-[min(300px,35vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.42)_0%,transparent_70%)] blur-[68px]",
    dark: false,
  },
  {
    base: "bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_48%,#00053e_100%)]",
    glow: "bg-[radial-gradient(78%_58%_at_50%_112%,rgba(37,99,235,0.58)_0%,transparent_58%)]",
    accent: "bg-[radial-gradient(42%_34%_at_92%_6%,rgba(147,197,253,0.24)_0%,transparent_72%)]",
    orbA:
      "left-[68%] top-[38%] h-[min(560px,65vw)] w-[min(560px,65vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.52)_0%,transparent_65%)] blur-[104px]",
    orbB:
      "left-[18%] top-[62%] h-[min(400px,48vw)] w-[min(400px,48vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.36)_0%,transparent_68%)] blur-[88px]",
    dark: true,
  },
] as const;

function PanelSectionBgLayers() {
  return (
    <>
      {PANEL_SECTION_BG.map((bg, i) => (
        <div
          key={i}
          className="wp-panel-bg absolute inset-0 will-change-[opacity,transform]"
          data-panel-bg={i}
          style={{ opacity: i === 0 ? 1 : 0 }}
          aria-hidden
        >
          <div className={`absolute inset-0 ${bg.base}`} />
          <div className={`absolute inset-0 ${bg.glow}`} />
          <div className={`absolute inset-0 ${bg.accent}`} />
          <div className={`pointer-events-none absolute ${bg.orbA}`} aria-hidden />
          <div className={`pointer-events-none absolute ${bg.orbB}`} aria-hidden />
        </div>
      ))}
    </>
  );
}

const GLOW_DUR = 2;

function PanelGlowMesh({
  variant,
  outerRef,
}: {
  variant: number;
  outerRef: RefObject<HTMLDivElement | null>;
}) {
  const liveRef = useRef<HTMLDivElement>(null);
  const blobs = GLOW_VARIANTS[variant % GLOW_VARIANTS.length];

  useGSAP(
    () => {
      const live = liveRef.current;
      const outer = outerRef.current;
      if (!live) return;

      const blobEls = gsap.utils.toArray<HTMLElement>(".wp-glow-blob", live);
      const mesh = live.querySelector<HTMLElement>(".wp-glow-mesh");

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (mesh) {
          gsap.to(mesh, {
            rotation: 360,
            duration: GLOW_DUR,
            repeat: -1,
            ease: "none",
            transformOrigin: "50% 50%",
          });
          gsap.to(mesh, {
            scale: 1.14,
            duration: GLOW_DUR,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "50% 50%",
          });
        }

        if (outer) {
          gsap.fromTo(
            outer,
            { "--wp-glow-rotate": "0deg" },
            {
              "--wp-glow-rotate": "360deg",
              duration: GLOW_DUR,
              repeat: -1,
              ease: "none",
            },
          );
          gsap.to(outer, {
            "--wp-glow-scale": 1.14,
            duration: GLOW_DUR,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          gsap.fromTo(
            outer,
            {
              "--wp-glow-opacity": 0.48,
              "--wp-glow-shift-x": "0px",
              "--wp-glow-shift-y": "0px",
            },
            {
              "--wp-glow-opacity": 0.92,
              "--wp-glow-shift-x": "32px",
              "--wp-glow-shift-y": "-26px",
              duration: GLOW_DUR,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
          );
        }

        blobEls.forEach((el, i) => {
          const driftX = 36 + (i % 3) * 22;
          const driftY = 28 + (i % 2) * 18;

          gsap.fromTo(
            el,
            { x: 0, y: 0, scale: 1, opacity: 0.92 },
            {
              x: i % 2 === 0 ? driftX : -driftX,
              y: i % 3 === 0 ? -driftY : driftY,
              scale: 1.08 + (i % 3) * 0.05,
              opacity: 0.65,
              duration: GLOW_DUR,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: i * 0.12,
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: liveRef, dependencies: [variant] },
  );

  return (
    <div className="wp-panel-glow pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div ref={liveRef} className="wp-panel-glow-live absolute inset-0">
        <div
          className="wp-glow-mesh absolute inset-0 opacity-70 blur-[90px]"
          style={{
            background: [
              "conic-gradient(from 200deg at 50% 50%, rgba(37,99,235,0.55) 0deg, rgba(10,15,76,0.65) 120deg, rgba(59,130,246,0.45) 220deg, rgba(37,99,235,0.5) 360deg)",
            ].join(", "),
          }}
        />
        {blobs.map((blob, i) => (
          <div
            key={i}
            className={`wp-glow-blob absolute will-change-[transform,opacity] ${blob.pos} ${blob.shape ?? "rounded-full"} ${blob.blur}`}
            style={{ backgroundColor: blob.color }}
          />
        ))}
      </div>
    </div>
  );
}

function PanelFrame({
  children,
  glowVariant,
}: {
  children: ReactNode;
  glowVariant: number;
}) {
  const outerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={outerRef}
      className="wp-panel-glow-wrap relative"
      data-glow-variant={glowVariant}
      style={{
        ["--wp-glow-rotate" as string]: "0deg",
        ["--wp-glow-scale" as string]: "1",
        ["--wp-glow-opacity" as string]: "0.62",
        ["--wp-glow-shift-x" as string]: "0px",
        ["--wp-glow-shift-y" as string]: "0px",
      }}
    >
      <div className="wp-panel-frame relative z-[1] min-h-[400px] overflow-hidden rounded-[40px] bg-[#eef1f8] px-[clamp(28px,3.5vw,44px)] py-[clamp(56px,7vw,88px)]">
        <PanelGlowMesh variant={glowVariant} outerRef={outerRef} />

        <article className="wp-panel-card relative z-[1] flex min-h-[320px] flex-col overflow-hidden rounded-[28px] bg-white p-[clamp(28px,3.5vw,40px)] shadow-[0_16px_48px_-16px_rgba(10,15,76,0.2)]">
          {children}
        </article>
      </div>

      <style>{`
        .wp-panel-glow-wrap::before,
        .wp-panel-glow-wrap::after {
          content: "";
          position: absolute;
          pointer-events: none;
          border-radius: 52px;
          transform-origin: 50% 50%;
          will-change: transform, opacity;
        }
        .wp-panel-glow-wrap::before {
          inset: -40px;
          z-index: 0;
          background: conic-gradient(
            from 200deg at 50% 50%,
            rgba(37, 99, 235, 0.62) 0deg,
            rgba(10, 15, 76, 0.65) 120deg,
            rgba(59, 130, 246, 0.42) 220deg,
            rgba(37, 99, 235, 0.48) 360deg
          );
          filter: blur(72px);
          opacity: var(--wp-glow-opacity);
          transform: translate(var(--wp-glow-shift-x), var(--wp-glow-shift-y))
            scale(var(--wp-glow-scale)) rotate(var(--wp-glow-rotate));
        }
        .wp-panel-glow-wrap::after {
          inset: -22px;
          z-index: 0;
          background:
            radial-gradient(ellipse 78% 58% at 22% 12%, rgba(37, 99, 235, 0.52), transparent 68%),
            radial-gradient(ellipse 68% 52% at 82% 88%, rgba(10, 15, 76, 0.48), transparent 64%),
            radial-gradient(ellipse 50% 40% at 55% 45%, rgba(59, 130, 246, 0.28), transparent 70%);
          filter: blur(52px);
          opacity: calc(var(--wp-glow-opacity) * 0.92);
          transform: translate(
              calc(var(--wp-glow-shift-x) * -0.65),
              calc(var(--wp-glow-shift-y) * -0.55)
            )
            scale(calc(var(--wp-glow-scale) * 1.06))
            rotate(var(--wp-glow-rotate));
        }
        .wp-panel-glow-wrap[data-glow-variant="1"]::after {
          background:
            radial-gradient(ellipse 52% 78% at 88% 18%, rgba(251, 191, 36, 0.28), transparent 66%),
            radial-gradient(ellipse 72% 48% at 12% 82%, rgba(37, 99, 235, 0.48), transparent 62%);
        }
        .wp-panel-glow-wrap[data-glow-variant="2"]::after {
          background:
            radial-gradient(ellipse 90% 42% at 50% 0%, rgba(59, 130, 246, 0.52), transparent 68%),
            radial-gradient(ellipse 55% 65% at 8% 72%, rgba(10, 15, 76, 0.54), transparent 64%);
        }
        .wp-panel-glow-wrap[data-glow-variant="3"]::after {
          background:
            radial-gradient(ellipse 70% 60% at 92% 8%, rgba(96, 165, 250, 0.55), transparent 66%),
            radial-gradient(ellipse 62% 70% at 6% 92%, rgba(37, 99, 235, 0.52), transparent 62%);
        }
        @media (prefers-reduced-motion: reduce) {
          .wp-panel-glow-wrap::before,
          .wp-panel-glow-wrap::after {
            opacity: 0.55;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}

const DIFFERENCE_PANEL_INDEX = 3;
const FLIP_TO_BACK = 0.42;
const FLIP_TO_FRONT = 0.42;
const FLIP_HOLD_BACK = 1.15;
const FLIP_HOLD_FRONT = 1.35;
const FLIP_STAGGER = 0.1;

function buildDifferenceFlipLoop(inners: HTMLElement[]) {
  if (!inners.length) return null;
  gsap.set(inners, { rotateY: 0 });
  return gsap
    .timeline({ repeat: -1 })
    .to(inners, {
      rotateY: 180,
      duration: FLIP_TO_BACK,
      stagger: FLIP_STAGGER,
      ease: "power2.inOut",
    })
    .to({}, { duration: FLIP_HOLD_BACK })
    .to(inners, {
      rotateY: 0,
      duration: FLIP_TO_FRONT,
      stagger: FLIP_STAGGER,
      ease: "power2.inOut",
    })
    .to({}, { duration: FLIP_HOLD_FRONT });
}

function stopDifferenceFlipLoop(
  loop: gsap.core.Timeline | null,
  inners: HTMLElement[],
) {
  loop?.kill();
  if (inners.length) gsap.set(inners, { rotateY: 0 });
  return null;
}

type DifferencePoint = {
  term: string;
  detail: string;
  icon: IconType;
  tile: "white" | "royal" | "soft" | "navy";
  badge: "blue" | "soft" | "navy";
};

const DIFF_TILE: Record<DifferencePoint["tile"], string> = {
  white: "bg-white border-[rgba(10,15,76,0.08)] text-navy",
  royal: "bg-primary border-[rgba(255,255,255,0.2)] text-white",
  soft: "bg-blue-soft border-[rgba(37,99,235,0.14)] text-navy",
  navy: "bg-navy border-[rgba(255,255,255,0.12)] text-[#eef2ff]",
};

const DIFF_DETAIL: Record<DifferencePoint["tile"], string> = {
  white: "text-[var(--color-text-muted)]",
  royal: "text-[rgba(255,255,255,0.88)]",
  soft: "text-[var(--color-text-muted)]",
  navy: "text-[#aab2e0]",
};

function DifferenceFlipTile({ item }: { item: DifferencePoint }) {
  return (
    <li className="wp-diff-flip aspect-[5/4] list-none [perspective:900px]">
      <div className="wp-diff-flip-inner relative h-full w-full [transform-style:preserve-3d]">
        <div
          className={`wp-diff-face wp-diff-front absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-[20px] border p-4 shadow-[0_12px_32px_-20px_rgba(10,15,76,0.22)] [backface-visibility:hidden] sm:gap-4 sm:rounded-[22px] sm:p-5 ${DIFF_TILE[item.tile]}`}
        >
          <IconBadge icon={item.icon} size={52} tone={item.badge} />
          <span
            className={`font-[var(--font-gotham),sans-serif] text-[clamp(15px,1.5vw,18px)] font-bold tracking-[-0.02em]`}
          >
            {item.term}
          </span>
        </div>
        <div
          className={`wp-diff-face wp-diff-back absolute inset-0 flex items-center justify-center rounded-[20px] border p-4 text-center shadow-[0_12px_32px_-20px_rgba(10,15,76,0.22)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:rounded-[22px] sm:p-5 ${DIFF_TILE[item.tile]}`}
        >
          <p
            className={`font-[var(--font-inter),sans-serif] text-[clamp(13px,1.35vw,15px)] leading-[1.55] ${DIFF_DETAIL[item.tile]}`}
          >
            {item.detail}
          </p>
        </div>
      </div>
    </li>
  );
}

function PanelCard({ panel, index }: { panel: Panel; index: number }) {
  return (
    <div className="wp-panel-card-wrap relative w-full">
      <PanelFrame glowVariant={index}>
        {panel.variant === "difference" && "points" in panel ? (
          <>
            <h3 className="font-[var(--font-gotham),sans-serif] text-[clamp(20px,2.2vw,26px)] font-bold leading-snug text-navy">
              {panel.headline}
            </h3>
            <p className="mt-3 text-[clamp(16px,1.6vw,18px)] leading-[1.68] text-[var(--color-text-muted)]">
              {panel.body}
            </p>
            <ul
              className="wp-diff-grid m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4"
              aria-label="What placement shapes"
            >
              {panel.points.map((item) => (
                <DifferenceFlipTile key={item.term} item={item} />
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="flex gap-4">
              <span
                className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[rgba(37,99,235,0.08)] text-primary"
                aria-hidden
              >
                <LuTriangleAlert size={18} strokeWidth={2.25} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-[var(--font-gotham),sans-serif] text-[clamp(20px,2.2vw,26px)] font-bold leading-snug text-navy">
                  {panel.headline}
                </p>
                <p className="mt-3 text-[clamp(16px,1.6vw,18px)] leading-[1.68] text-[var(--color-text-muted)]">
                  {panel.body}
                </p>
              </div>
            </div>

            {"metrics" in panel && (
              <div className="mt-8 rounded-[14px] border border-[rgba(10,15,76,0.08)] bg-[#f5f7fc] px-6 py-2">
                {panel.metrics.map((metric) => (
                  <MetricRow key={metric.label} {...metric} />
                ))}
              </div>
            )}
          </>
        )}
      </PanelFrame>
    </div>
  );
}

function PanelCaption({ panel }: { panel: Panel }) {
  return (
    <p className="wp-panel-caption mt-6 max-w-[480px] text-[15px] leading-[1.72] text-[rgba(10,15,76,0.55)]">
      {panel.caption}
    </p>
  );
}

export function ScPlacement() {
  const root = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const bgSoftRef = useRef<HTMLDivElement>(null);
  const bgNavyRef = useRef<HTMLDivElement>(null);
  const subtitleTriggered = useRef(false);
  const [subtitlePlay, setSubtitlePlay] = useState(false);

  const triggerSubtitle = () => {
    if (subtitleTriggered.current) return;
    subtitleTriggered.current = true;
    setSubtitlePlay(true);
  };

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    if (
      section.querySelector("[data-hce-played]") &&
      !section.querySelector("[data-sr-played]")
    ) {
      triggerSubtitle();
    }
  }, []);

  useGSAP(
    () => {
      const section = root.current;
      const pinEl = pinRef.current;
      if (!section || !pinEl) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(".wp-panel", pinEl);
        const navItems = gsap.utils.toArray<HTMLElement>(".wp-nav-item", pinEl);
        const navDots = gsap.utils.toArray<HTMLElement>(".wp-nav-dot", pinEl);
        const navLabels = gsap.utils.toArray<HTMLElement>(".wp-nav-label", pinEl);
        const glows = gsap.utils.toArray<HTMLElement>(".wp-panel-glow", pinEl);
        const panelBgs = gsap.utils.toArray<HTMLElement>(".wp-panel-bg", section);
        if (!panels.length || !navItems.length) return;

        const refresh = () => ScrollTrigger.refresh();

        const setNavState = (activeIndex: number) => {
          navItems.forEach((item, i) => {
            item.classList.toggle("is-active", i === activeIndex);
          });
          navDots.forEach((dot, i) => {
            const on = i === activeIndex;
            gsap.set(dot, { scale: on ? 1 : 0, autoAlpha: on ? 1 : 0 });
          });
          navLabels.forEach((label, i) => {
            const on = i === activeIndex;
            gsap.set(label, {
              scale: on ? NAV_ACTIVE_SCALE : NAV_IDLE_SCALE,
              opacity: on ? 1 : NAV_IDLE_OPACITY,
              filter: "blur(0px)",
              transformOrigin: "left center",
            });
          });
        };

        const setNavActiveClass = (activeIndex: number) => {
          navItems.forEach((item, i) => {
            item.classList.toggle("is-active", i === activeIndex);
          });
        };

        panels.forEach((panel, i) => {
          gsap.set(panel, {
            autoAlpha: i === 0 ? 1 : 0,
            x: i === 0 ? 0 : PANEL_ENTER_X,
            y: i === 0 ? 0 : PANEL_ENTER_Y,
            scale: i === 0 ? PANEL_ACTIVE_SCALE : PANEL_ENTER_SCALE,
            filter: "blur(0px)",
            transformOrigin: "50% 46%",
            force3D: true,
          });
        });
        glows.forEach((glow, i) => {
          gsap.set(glow, { autoAlpha: i === 0 ? 1 : 0, scale: 1, transformOrigin: "50% 50%" });
        });
        panelBgs.forEach((bg, i) => {
          gsap.set(bg, {
            autoAlpha: i === 0 ? 1 : 0,
            scale: 1,
            transformOrigin: "50% 42%",
          });
        });
        section.dataset.wpActivePanel = "0";
        setNavState(0);

        const pinStage = pinStageRef.current;
        if (!pinStage) return;

        const PANEL_COUNT = panels.length;
        const TOTAL_SCROLL =
          PANEL_COUNT * SCROLL_PER_PANEL +
          SCROLL_HOLD_LAST +
          SCROLL_TRANSITION +
          SCROLL_FINALE;

        const PANEL_PHASE = (PANEL_COUNT * SCROLL_PER_PANEL) / TOTAL_SCROLL;
        const TRANSITION_START =
          (PANEL_COUNT * SCROLL_PER_PANEL + SCROLL_HOLD_LAST) / TOTAL_SCROLL;
        const TRANSITION_SPAN = SCROLL_TRANSITION / TOTAL_SCROLL;
        const FINALE_SPAN = SCROLL_FINALE / TOTAL_SCROLL;

        const SEGMENT = PANEL_PHASE / PANEL_COUNT;
        const PANEL_CROSSFADE = SEGMENT * 0.62;
        const NAV_CROSSFADE = SEGMENT * 0.28;

        const diffPanel = panels[DIFFERENCE_PANEL_INDEX];
        const diffInners = diffPanel
          ? gsap.utils.toArray<HTMLElement>(".wp-diff-flip-inner", diffPanel)
          : [];
        let diffFlipLoop: gsap.core.Timeline | null = null;
        let diffLoopRunning = false;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: `+=${TOTAL_SCROLL}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: (progress) => {
                if (progress >= TRANSITION_START) return progress;
                if (progress <= PANEL_PHASE) {
                  const step = PANEL_PHASE / PANEL_COUNT;
                  return Math.round(progress / step) * step;
                }
                return (PANEL_PHASE + TRANSITION_START) / 2;
              },
              duration: { min: 0.15, max: 0.4 },
              delay: 0.02,
              ease: "power2.out",
            },
            onUpdate: (self) => {
              if (self.progress >= TRANSITION_START) {
                if (diffLoopRunning) {
                  diffLoopRunning = false;
                  diffFlipLoop = stopDifferenceFlipLoop(diffFlipLoop, diffInners);
                }
                return;
              }

              const active = Math.min(
                PANEL_COUNT - 1,
                Math.floor((self.progress / PANEL_PHASE) * PANEL_COUNT + 0.001),
              );
              setNavActiveClass(active);
              section.dataset.wpActivePanel = String(active);

              const showDiffLoop = active === DIFFERENCE_PANEL_INDEX;
              if (showDiffLoop && !diffLoopRunning) {
                diffLoopRunning = true;
                diffFlipLoop = buildDifferenceFlipLoop(diffInners);
              } else if (!showDiffLoop && diffLoopRunning) {
                diffLoopRunning = false;
                diffFlipLoop = stopDifferenceFlipLoop(diffFlipLoop, diffInners);
              }
            },
          },
        });

        for (let i = 1; i < PANEL_COUNT; i++) {
          const at = i * SEGMENT;
          const prev = panels[i - 1];
          const next = panels[i];
          const prevGlow = glows[i - 1];
          const nextGlow = glows[i];
          const prevBg = panelBgs[i - 1];
          const nextBg = panelBgs[i];
          const prevDot = navDots[i - 1];
          const nextDot = navDots[i];
          const prevLabel = navLabels[i - 1];
          const nextLabel = navLabels[i];
          const panelT = at - PANEL_CROSSFADE * 0.42;
          const navT = at - NAV_CROSSFADE * 0.4;

          tl.fromTo(
            prev,
            {
              autoAlpha: 1,
              scale: PANEL_ACTIVE_SCALE,
              filter: "blur(0px)",
              x: 0,
              y: 0,
              force3D: true,
            },
            {
              autoAlpha: 0,
              scale: PANEL_EXIT_SCALE,
              filter: `blur(${PANEL_CROSSFADE_BLUR}px)`,
              x: PANEL_EXIT_X,
              y: PANEL_EXIT_Y,
              ease: "power2.inOut",
              duration: PANEL_CROSSFADE,
              force3D: true,
            },
            panelT,
          );
          tl.fromTo(
            next,
            {
              autoAlpha: 0,
              scale: PANEL_ENTER_SCALE,
              filter: `blur(${PANEL_CROSSFADE_BLUR}px)`,
              x: PANEL_ENTER_X,
              y: PANEL_ENTER_Y,
              force3D: true,
            },
            {
              autoAlpha: 1,
              scale: PANEL_ACTIVE_SCALE,
              filter: "blur(0px)",
              x: 0,
              y: 0,
              ease: "power2.inOut",
              duration: PANEL_CROSSFADE,
              force3D: true,
            },
            panelT,
          );

          if (prevGlow) {
            tl.to(
              prevGlow,
              {
                autoAlpha: 0,
                scale: 0.94,
                ease: "power2.inOut",
                duration: PANEL_CROSSFADE,
              },
              panelT,
            );
          }
          if (nextGlow) {
            tl.fromTo(
              nextGlow,
              { autoAlpha: 0, scale: 0.9 },
              {
                autoAlpha: 1,
                scale: 1,
                ease: "power2.out",
                duration: PANEL_CROSSFADE * 1.05,
              },
              panelT,
            );
          }

          if (prevBg) {
            tl.to(
              prevBg,
              {
                autoAlpha: 0,
                scale: 1.04,
                ease: "power2.inOut",
                duration: PANEL_CROSSFADE,
              },
              panelT,
            );
          }
          if (nextBg) {
            tl.fromTo(
              nextBg,
              { autoAlpha: 0, scale: 1.06 },
              {
                autoAlpha: 1,
                scale: 1,
                ease: "power2.out",
                duration: PANEL_CROSSFADE * 1.08,
              },
              panelT,
            );
          }

          if (prevDot) {
            tl.to(
              prevDot,
              { scale: 0, autoAlpha: 0, ease: "power1.inOut", duration: NAV_CROSSFADE },
              navT,
            );
          }
          if (nextDot) {
            tl.fromTo(
              nextDot,
              { scale: 0, autoAlpha: 0 },
              { scale: 1, autoAlpha: 1, ease: "power1.inOut", duration: NAV_CROSSFADE },
              navT,
            );
          }

          if (prevLabel) {
            tl.to(
              prevLabel,
              {
                scale: NAV_IDLE_SCALE,
                opacity: NAV_IDLE_OPACITY,
                transformOrigin: "left center",
                ease: "power1.inOut",
                duration: NAV_CROSSFADE,
              },
              navT,
            );
          }
          if (nextLabel) {
            tl.fromTo(
              nextLabel,
              { scale: NAV_IDLE_SCALE, opacity: NAV_IDLE_OPACITY },
              {
                scale: NAV_ACTIVE_SCALE,
                opacity: 1,
                transformOrigin: "left center",
                ease: "power1.inOut",
                duration: NAV_CROSSFADE,
              },
              navT,
            );
          }
        }

        const cameraRig = pinEl.querySelector<HTMLElement>(".wp-camera-rig");
        const bgSoft = bgSoftRef.current;
        const bgNavy = bgNavyRef.current;
        if (cameraRig) {
          appendCinematicFinale(
            tl,
            pinEl,
            cameraRig,
            navDots,
            navLabels,
            panels,
            glows,
            TRANSITION_START,
            TRANSITION_SPAN,
            FINALE_SPAN,
            bgSoft,
            bgNavy,
          );
        }

        window.addEventListener("resize", refresh);

        return () => {
          diffFlipLoop = stopDifferenceFlipLoop(diffFlipLoop, diffInners);
          window.removeEventListener("resize", refresh);
        };
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: reduce)", () => {
        const pin = pinRef.current;
        const stage = pinStageRef.current;
        const rig = pin?.querySelector<HTMLElement>(".wp-camera-rig");
        if (!pin) return;
        const overlay = pin.querySelector<HTMLElement>(".wp-cinematic-overlay");
        const words = gsap.utils.toArray<HTMLElement>(".wp-finale-word", pin);
        const glowA = pin.querySelector<HTMLElement>(".wp-glow-a");
        const glowB = pin.querySelector<HTMLElement>(".wp-glow-b");
        const cinematicBg = pin.querySelector<HTMLElement>(".wp-cinematic-bg");
        if (rig) gsap.set(rig, { autoAlpha: 0, scale: 1 });
        if (stage) gsap.set(stage, { autoAlpha: 0 });
        if (overlay) gsap.set(overlay, { autoAlpha: 1, visibility: "visible" });
        if (cinematicBg) gsap.set(cinematicBg, { opacity: 1 });
        gsap.set([glowA, glowB].filter(Boolean), { scale: 1, opacity: 0.7 });
        gsap.set(words, { opacity: 1, filter: "blur(0px)", scale: 1 });
        if (bgSoftRef.current) gsap.set(bgSoftRef.current, { autoAlpha: 0 });
        if (bgNavyRef.current) gsap.set(bgNavyRef.current, { autoAlpha: 1 });
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const blocks = gsap.utils.toArray<HTMLElement>(".wp-mobile-block", section);
        if (!blocks.length) return;

        gsap.from(blocks, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });

        const mobileFinaleSt = setupMobileFinale(section);
        return () => mobileFinaleSt?.kill();
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: reduce)", () => {
        const block = section.querySelector<HTMLElement>(".wp-finale-mobile");
        if (!block) return;
        const words = gsap.utils.toArray<HTMLElement>(".wp-finale-word", block);
        gsap.set(block.querySelector(".wp-finale-mobile-bg"), { opacity: 1 });
        gsap.set(words, { opacity: 1, filter: "blur(0px)", scale: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const introItems = gsap.utils.toArray<HTMLElement>(
          section.querySelectorAll("[data-wp-intro]"),
        );
        if (!introItems.length) return;

        if (section.dataset.wpIntroPlayed === "1") {
          gsap.set(introItems, { autoAlpha: 1, y: 0 });
          return;
        }

        const tl = gsap.timeline({
          paused: true,
          onComplete: () => {
            section.dataset.wpIntroPlayed = "1";
          },
        });

        tl.from(introItems, {
          autoAlpha: 0,
          y: M.distSm,
          duration: M.dur,
          stagger: M.staggerTight,
          ease: M.ease,
        });

        const st = ScrollTrigger.create({
          trigger: section,
          start: "top 82%",
          once: true,
          onEnter: () => tl.play(0),
        });

        if (st.isActive) tl.play(0);

        return () => st.kill();
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="why-placement"
      ref={root}
      data-wp-active-panel="0"
      className="relative overflow-hidden rounded-[var(--radius-section)] pt-[clamp(160px,20vw,280px)] pb-0 text-[var(--color-text)]"
    >
      {/* Navy field — persists after the pin releases so the section ends on brand navy */}
      <div
        ref={bgNavyRef}
        className="wp-section-navy-base pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_48%,#00053e_100%)] opacity-0 motion-reduce:opacity-100"
        aria-hidden
      />
      {/* Light field — alternates per panel during the pin */}
      <div
        ref={bgSoftRef}
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden motion-reduce:opacity-0"
        aria-hidden
      >
        <PanelSectionBgLayers />
      </div>
      <PageRail className="relative z-[1]">
        <header className="wp-intro w-full">
          <div data-wp-intro className="mb-4">
            <Eyebrow tick={false}>Why placement matters for adults</Eyebrow>
          </div>

          <HedCursorEntry
            lead="For adults, the wrong level"
            accent="costs the most"
            size="clamp(28px, 4.2vw, 48px)"
            onComplete={triggerSubtitle}
          />

          <div className="mt-6 flex justify-end">
            <div className="wp-intro-subtitle max-w-[480px]">
              <ScrollReveal
                play={subtitlePlay}
                as="div"
                enableBlur
                baseOpacity={0.1}
                baseRotation={3}
                blurStrength={4}
                size="16px"
                color="var(--color-text-muted)"
                containerClassName="w-full"
                textClassName="!font-normal !leading-[1.68] text-right max-[899px]:!text-left"
              >
                Wrong placement slows progress and weakens confidence. For adults,
                fit matters because time does.
              </ScrollReveal>
            </div>
          </div>
        </header>
      </PageRail>

      <style>{`
        .wp-pin-viewport {
          overflow: visible;
        }
        .wp-camera-rig {
          transform-style: preserve-3d;
          backface-visibility: hidden;
          transform: translate3d(0, 0, 0);
        }
        .wp-catalyst {
          transform-origin: 50% 50%;
          will-change: transform, opacity;
        }
        .wp-focal-dot {
          isolation: isolate;
          transform: translate3d(0, 0, 0);
        }
        #why-placement[data-wp-active-panel="3"] .wp-nav-label {
          color: #eef2ff;
        }
        #why-placement[data-wp-active-panel="3"] .wp-nav-item:not(.is-active) .wp-nav-label {
          color: rgba(238, 242, 255, 0.38);
        }
        #why-placement[data-wp-active-panel="3"] .wp-nav-dot {
          box-shadow: 0 0 14px rgba(96, 165, 250, 0.85);
        }
      `}</style>

      <div
        ref={pinRef}
        className="wp-pin-viewport relative z-[1] mt-40 hidden min-h-[100svh] overflow-visible min-[900px]:block motion-reduce:min-[900px]:block motion-reduce:!hidden"
      >
        <PageRail className="relative min-h-[100svh] overflow-visible">
          <div className="wp-camera-rig relative min-h-[100svh] w-full will-change-[transform,opacity,filter] [transform:translate3d(0,0,0)]">
            <div
              ref={pinStageRef}
              className="wp-pin-stage relative z-[1] grid min-h-[100svh] items-center"
              style={{
                gridTemplateColumns: "42fr 58fr",
                columnGap: COLUMN_GAP,
              }}
            >
              <nav aria-label="Placement topics" className="wp-nav self-center py-10">
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {PANELS.map((panel, i) => (
                    <li key={panel.id}>
                      <span
                        className={`wp-nav-item flex cursor-default items-center gap-2.5 py-1 ${i === 0 ? "is-active" : ""}`}
                        data-index={i}
                      >
                        <span
                          className={`wp-nav-dot h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_rgba(37,99,235,0.6)] will-change-[transform,opacity,filter] ${i === DIFFERENCE_PANEL_INDEX ? "wp-focal-dot" : ""}`}
                          aria-hidden
                          style={{
                            transform: i === 0 ? "scale(1)" : "scale(0)",
                            opacity: i === 0 ? 1 : 0,
                          }}
                        />
                        <span
                          className={`wp-nav-label origin-left font-[var(--font-gotham),sans-serif] text-[clamp(22px,2.4vw,26px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy will-change-[transform,opacity,filter] ${i === 0 ? "opacity-100" : "opacity-[0.38]"}`}
                          style={{
                            transform: `scale(${i === 0 ? NAV_ACTIVE_SCALE : NAV_IDLE_SCALE})`,
                          }}
                        >
                          {panel.menuTitle}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </nav>

              <div
                className="wp-display relative min-h-[min(72vh,680px)] w-full py-6"
                aria-live="polite"
              >
                {PANELS.map((panel, i) => (
                  <div
                    key={panel.id}
                    className={`wp-panel absolute inset-x-0 top-6 bottom-6 flex w-full flex-col justify-center will-change-[transform,opacity,filter] ${i === 0 ? "" : "pointer-events-none invisible opacity-0"}`}
                    data-panel={panel.id}
                  >
                    <PanelCard panel={panel} index={i} />
                    <PanelCaption panel={panel} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageRail>

        <div
          className="wp-cinematic-overlay pointer-events-none invisible absolute inset-0 z-[40] overflow-hidden opacity-0 motion-reduce:visible motion-reduce:opacity-100"
          aria-hidden
        >
          <div
            className="wp-cinematic-bg absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_48%,#00053e_100%)] opacity-0 motion-reduce:opacity-100"
            aria-hidden
          />
          <div
            className="wp-catalyst wp-wave-circle pointer-events-none absolute z-20 h-3 w-3 rounded-full bg-primary shadow-[0_0_28px_rgba(37,99,235,0.95)] will-change-[transform,opacity] motion-reduce:hidden [transform:translate3d(0,0,0)]"
            aria-hidden
          />
          <div className="wp-cinematic-glows pointer-events-none absolute inset-0 z-[10]" aria-hidden>
            <div className="wp-glow-a absolute left-[38%] top-[42%] h-[min(520px,70vw)] w-[min(520px,70vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.55)_0%,rgba(37,99,235,0)_68%)] opacity-0 blur-[120px] will-change-[transform,opacity] motion-reduce:opacity-70 [transform:translate3d(0,0,0)]" />
            <div className="wp-glow-b absolute left-[62%] top-[58%] h-[min(440px,58vw)] w-[min(440px,58vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.42)_0%,rgba(37,99,235,0)_72%)] opacity-0 blur-[120px] will-change-[transform,opacity] motion-reduce:opacity-50 [transform:translate3d(0,0,0)]" />
          </div>
          <div className="wp-cinematic-content relative z-30 flex min-h-[100svh] items-center justify-center px-[clamp(20px,5vw,80px)] py-16 text-center">
            <FinaleHeadline light />
          </div>
        </div>
      </div>

      <PageRail className="relative z-[1] mt-32 flex flex-col min-[900px]:hidden motion-reduce:min-[900px]:flex">
        <div className="flex flex-col gap-24">
          {PANELS.map((panel, i) => (
            <article key={panel.id} className="wp-mobile-block">
              <h3 className="mb-5 font-[var(--font-gotham),sans-serif] text-[clamp(24px,6vw,32px)] font-bold leading-snug tracking-[-0.02em] text-navy">
                {panel.menuTitle}
              </h3>
              <PanelCard panel={panel} index={i} />
              <PanelCaption panel={panel} />
            </article>
          ))}
        </div>
      </PageRail>

      <div className="wp-finale-mobile relative z-[1] mt-40 hidden min-h-[100svh] min-[900px]:hidden motion-reduce:block">
        <div
          className="wp-finale-mobile-bg pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_48%,#00053e_100%)] motion-reduce:opacity-100"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="wp-glow-a absolute left-1/2 top-[44%] h-[min(400px,80vw)] w-[min(400px,80vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.5)_0%,transparent_70%)] blur-[90px] opacity-0 motion-reduce:opacity-60" />
          <div className="wp-glow-b absolute left-1/2 top-[62%] h-[min(320px,65vw)] w-[min(320px,65vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.35)_0%,transparent_72%)] blur-[100px] opacity-0 motion-reduce:opacity-40" />
        </div>
        <PageRail className="relative z-[1] flex min-h-[100svh] items-center justify-center px-[clamp(20px,5vw,40px)] py-16 text-center">
          <FinaleHeadline light />
        </PageRail>
      </div>
    </section>
  );
}
