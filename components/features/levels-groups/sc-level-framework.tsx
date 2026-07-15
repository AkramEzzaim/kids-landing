"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import {
  LuGraduationCap,
  LuTrendingUp,
  LuSparkles,
  LuArrowRight,
  LuLayers,
} from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import ScrollReveal from "@/components/core/scroll-reveal";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import type { PageSegment } from "@/lib/page-segment";
import { getLevelsGroupsContent } from "@/components/features/levels-groups/_levels-groups-data";

registerGsap();

const PATHWAY_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
const BRIDGE_LEVELS = ["A2+", "B2+"] as const;

const CARD =
  "rounded-[20px] border border-[rgba(255,255,255,0.58)] bg-[rgba(255,255,255,0.42)] shadow-[0_24px_56px_-32px_rgba(10,15,76,0.2),inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-[16px] backdrop-saturate-[1.45]";

const GLASS_PILL =
  "rounded-full border border-[rgba(255,255,255,0.5)] bg-[rgba(255,255,255,0.38)] backdrop-blur-[10px] backdrop-saturate-[1.35]";

const GLASS_DISC =
  "grid place-items-center rounded-full border border-[rgba(255,255,255,0.55)] bg-[rgba(255,255,255,0.48)] shadow-[0_14px_32px_-12px_rgba(10,15,76,0.18),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-[12px] backdrop-saturate-[1.4]";

const BLUR_FROM = "blur(8px)";

function DotTopography() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.55]"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="lf-dot" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.65" fill="rgba(10,15,76,0.14)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lf-dot)" />
      <path
        d="M-40 420 C 120 360, 220 480, 380 410 S 620 320, 780 390 S 980 460, 1180 400"
        fill="none"
        stroke="rgba(10,15,76,0.08)"
        strokeWidth="1.5"
        strokeDasharray="2 8"
      />
      <path
        d="M-60 520 C 100 470, 260 560, 420 500 S 680 430, 900 510 S 1080 580, 1240 520"
        fill="none"
        stroke="rgba(37,99,235,0.1)"
        strokeWidth="1.5"
        strokeDasharray="2 8"
      />
      <path
        d="M-20 300 C 180 260, 320 340, 480 280 S 740 220, 960 290 S 1120 350, 1280 280"
        fill="none"
        stroke="rgba(10,15,76,0.06)"
        strokeWidth="1.5"
        strokeDasharray="2 10"
      />
    </svg>
  );
}

function FloatCard({
  className,
  children,
  block,
  enterX,
  enterY,
}: {
  className?: string;
  children: ReactNode;
  block: number;
  enterX: number;
  enterY: number;
}) {
  return (
    <div
      className={`lf-float pointer-events-none absolute will-change-[transform,opacity,filter] ${className ?? ""}`}
      data-lf-block={block}
      data-enter-x={enterX}
      data-enter-y={enterY}
    >
      {children}
    </div>
  );
}

function initFloat(el: HTMLElement) {
  const x = Number(el.dataset.enterX ?? 0);
  const y = Number(el.dataset.enterY ?? 0);
  gsap.set(el, {
    autoAlpha: 0,
    filter: BLUR_FROM,
    x,
    y,
    scale: 0.85,
    transformOrigin: "50% 50%",
  });
}

function addFloatEnter(
  tl: gsap.core.Timeline,
  el: HTMLElement,
  at: number,
  duration: number,
) {
  const x = Number(el.dataset.enterX ?? 0);
  const y = Number(el.dataset.enterY ?? 0);

  tl.fromTo(
    el,
    { autoAlpha: 0, filter: BLUR_FROM, x, y, scale: 0.85 },
    {
      autoAlpha: 1,
      filter: "blur(0px)",
      x: 0,
      y: 0,
      scale: 1,
      ease: "none",
      duration,
    },
    at,
  );
}

/**
 * Viewport block (~70vh) — scales 0.7 → 1 while scrolling through the section.
 * Title uses HedCursorEntry; copy uses ScrollReveal blur word stagger.
 */
export function ScLevelFramework({ segment = "adults" }: { segment?: PageSegment }) {
  const { pathwayLabel, pathwayHeading } = getLevelsGroupsContent(segment).starting;
  const root = useRef<HTMLDivElement>(null);
  const copyStarted = useRef(false);

  const [eyebrowPlay, setEyebrowPlay] = useState(false);
  const [titlePlay, setTitlePlay] = useState(false);
  const [subPlay, setSubPlay] = useState(false);
  const [bodyPlay, setBodyPlay] = useState(false);

  const triggerTitle = useCallback(() => setTitlePlay(true), []);
  const triggerSub = useCallback(() => setSubPlay(true), []);
  const triggerBody = useCallback(() => setBodyPlay(true), []);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      // Raw matchMedia kept: width-independent motion-preference branches (no-preference vs. reduce).
      // Doesn't map onto useMotionMedia's desktop/staticFallback pair.
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const floats = gsap.utils.toArray<HTMLElement>("[data-lf-block]", section);

        gsap.set(section, { scale: 0.7, transformOrigin: "50% 50%", force3D: true });
        floats.forEach(initFloat);

        const revealDur = 0.07;
        const floatStart = 0.24;
        const floatGap = 0.03;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate(self) {
              if (!copyStarted.current && self.progress >= 0.14) {
                copyStarted.current = true;
                setEyebrowPlay(true);
              }
            },
          },
        });

        tl.fromTo(
          section,
          { scale: 0.7, transformOrigin: "50% 50%" },
          { scale: 1, ease: "none", duration: 0.5 },
          0,
        ).to(section, { scale: 1, ease: "none", duration: 0.5 }, 0.5);

        floats.forEach((block, i) => {
          addFloatEnter(tl, block, floatStart + i * floatGap, revealDur);
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(section, { scale: 1 });
        gsap.set(section.querySelectorAll("[data-lf-block]"), {
          autoAlpha: 1,
          filter: "blur(0px)",
          x: 0,
          y: 0,
          scale: 1,
        });
        setEyebrowPlay(true);
        setTitlePlay(true);
        setSubPlay(true);
        setBodyPlay(true);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="lf-root relative mt-[clamp(72px,10vw,120px)] h-[70vh] min-h-[70vh] will-change-transform motion-reduce:transform-none"
      aria-labelledby="lf-heading"
    >
      <div className="lf-shell absolute inset-0 overflow-hidden rounded-[clamp(28px,3.5vw,40px)] bg-[linear-gradient(180deg,#f7f8fb_0%,#eef1f6_52%,#f3f5f9_100%)] px-[clamp(16px,3vw,28px)] py-[clamp(48px,8vw,88px)]">
        <div className="lf-rig relative flex h-full w-full items-center justify-center overflow-hidden">
          <DotTopography />

          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_40%,rgba(217,228,252,0.45)_0%,transparent_68%)]"
            aria-hidden
          />

          <FloatCard block={6} enterX={140} enterY={-100} className="right-[4%] top-[8%] z-[2] hidden max-w-[148px] min-[900px]:block">
            <div className={`${CARD} p-3.5`}>
              <span className="grid size-9 place-items-center rounded-[10px] border border-[rgba(255,255,255,0.45)] bg-[rgba(255,255,255,0.35)] text-primary backdrop-blur-sm">
                <LuGraduationCap size={18} strokeWidth={2.2} />
              </span>
              <p className="mt-2.5 font-[family-name:var(--font-gotham)] text-[13px] font-bold leading-snug text-navy">
                Foundation
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-inter)] text-[11px] text-[var(--color-text-muted)]">
                A1 – A2
              </p>
            </div>
          </FloatCard>

          <FloatCard block={7} enterX={160} enterY={-80} className="right-[18%] top-[22%] z-[2] hidden max-w-[148px] min-[900px]:block">
            <div className={`${CARD} p-3.5`}>
              <span className="grid size-9 place-items-center rounded-[10px] border border-[rgba(255,255,255,0.45)] bg-[rgba(255,255,255,0.35)] text-[#2563eb] backdrop-blur-sm">
                <LuTrendingUp size={18} strokeWidth={2.2} />
              </span>
              <p className="mt-2.5 font-[family-name:var(--font-gotham)] text-[13px] font-bold leading-snug text-navy">
                Independent
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-inter)] text-[11px] text-[var(--color-text-muted)]">
                B1 – B2
              </p>
            </div>
          </FloatCard>

          <FloatCard block={5} enterX={-180} enterY={120} className="bottom-[10%] left-[3%] z-[2] hidden w-[min(220px,28vw)] min-[900px]:block">
            <div className={`${CARD} p-4`}>
              <p className="font-[family-name:var(--font-inter)] text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                {pathwayLabel}
              </p>
              <p className="mt-1 font-[family-name:var(--font-gotham)] text-[22px] font-bold tracking-[-0.02em] text-navy">
                A1 to C2
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {PATHWAY_LEVELS.map((level) => (
                  <span
                    key={level}
                    className={`${GLASS_PILL} px-2 py-0.5 font-[family-name:var(--font-gotham)] text-[11px] font-bold text-primary`}
                  >
                    {level}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-[12px] border border-[rgba(255,255,255,0.42)] bg-[rgba(255,255,255,0.28)] px-3 py-2 backdrop-blur-sm">
                <LuSparkles size={14} className="shrink-0 text-primary" />
                <p className="font-[family-name:var(--font-inter)] text-[11px] leading-snug text-[var(--color-text-muted)]">
                  CEFR-based structure
                </p>
              </div>
            </div>
          </FloatCard>

          <FloatCard block={8} enterX={180} enterY={110} className="bottom-[14%] right-[6%] z-[2] hidden min-[900px]:block">
            <div className="relative h-[88px] w-[140px]">
              <span className="absolute left-0 top-4 grid size-[52px] place-items-center rounded-full border border-[rgba(37,99,235,0.25)] bg-[linear-gradient(145deg,rgba(37,99,235,0.92)_0%,rgba(29,78,216,0.88)_100%)] text-[13px] font-bold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.55)] backdrop-blur-[6px]">
                {BRIDGE_LEVELS[0]}
              </span>
              <span className={`absolute left-[52px] top-0 size-[56px] ${GLASS_DISC} text-[13px] font-bold text-navy`}>
                {BRIDGE_LEVELS[1]}
              </span>
              <span className={`absolute right-0 top-6 size-[44px] ${GLASS_DISC} text-primary`}>
                <LuLayers size={18} strokeWidth={2.2} />
              </span>
            </div>
          </FloatCard>

          <div className="lf-copy relative z-[1] mx-auto max-w-[min(720px,92vw)] text-center">
            <ScrollReveal
              play={eyebrowPlay}
              as="div"
              enableBlur
              centered
              baseOpacity={0.1}
              baseRotation={2}
              blurStrength={4}
              size="11px"
              color="var(--color-text-muted)"
              containerClassName="w-full"
              textClassName="!font-semibold !uppercase !tracking-[0.18em]"
              onComplete={triggerTitle}
            >
              CEFR progression
            </ScrollReveal>

            <div className="mt-4">
              <HedCursorEntry
                id="lf-heading"
                lead="Level"
                accent="framework"
                size="clamp(32px, 5vw, 56px)"
                align="center"
                as="h2"
                play={titlePlay}
                onComplete={triggerSub}
              />
            </div>

            <div className="mt-5">
              <ScrollReveal
                play={subPlay}
                as="div"
                enableBlur
                centered
                baseOpacity={0.1}
                baseRotation={3}
                blurStrength={4}
                size="clamp(18px, 2.2vw, 24px)"
                color="var(--color-primary)"
                containerClassName="w-full"
                textClassName="!font-bold !tracking-[-0.02em]"
                onComplete={triggerBody}
              >
                {pathwayHeading}
              </ScrollReveal>
            </div>

            <div className="mx-auto mt-6 max-w-[520px]">
              <ScrollReveal
                play={bodyPlay}
                as="div"
                enableBlur
                centered
                baseOpacity={0.1}
                baseRotation={3}
                blurStrength={4}
                size="clamp(15px, 1.5vw, 17px)"
                color="var(--color-text-muted)"
                containerClassName="w-full"
                textClassName="!font-normal !leading-[1.72]"
              >
                Bridgeway uses a CEFR-based structure. Bridge levels such as A2+ and
                B2+ may be used where relevant.
              </ScrollReveal>
            </div>

            <div
              data-lf-block={10}
              data-enter-x={0}
              data-enter-y={36}
              className="lf-float mt-10 min-[900px]:hidden"
            >
              <div className="flex flex-wrap justify-center gap-2">
                {PATHWAY_LEVELS.map((level) => (
                  <span
                    key={level}
                    className={`${GLASS_PILL} px-3 py-1 font-[family-name:var(--font-gotham)] text-[12px] font-bold text-primary shadow-[0_8px_24px_-16px_rgba(10,15,76,0.14)]`}
                  >
                    {level}
                  </span>
                ))}
                {BRIDGE_LEVELS.map((level) => (
                  <span
                    key={level}
                    className="rounded-full border border-[rgba(37,99,235,0.22)] bg-primary px-3 py-1 font-[family-name:var(--font-gotham)] text-[12px] font-bold text-white shadow-[0_8px_24px_-16px_rgba(37,99,235,0.35)]"
                  >
                    {level}
                  </span>
                ))}
              </div>
            </div>

            <div
              data-lf-block={9}
              data-enter-x={0}
              data-enter-y={32}
              className="lf-float mx-auto mt-8 hidden max-w-[420px] min-[900px]:block"
            >
              <div className={`${CARD} flex items-center justify-center gap-3 px-5 py-3.5`}>
                <span className="font-[family-name:var(--font-inter)] text-[13px] text-[var(--color-text-muted)]">
                  Structured progression from first words to full fluency
                </span>
                <LuArrowRight size={16} className="shrink-0 text-primary" aria-hidden />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
