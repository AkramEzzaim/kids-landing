"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Eyebrow } from "@/components/core/eyebrow";
import { Button } from "@/components/core/button";
import { IconBadge } from "@/components/core/icon-badge";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  getStartingSteps,
  type StartingStep,
} from "@/components/features/levels-groups/_starting-point-data";
import { getLevelsGroupsContent } from "@/components/features/levels-groups/_levels-groups-data";
import { ScLevelFramework } from "@/components/features/levels-groups/sc-level-framework";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { registerGsap, gsap, ScrollTrigger, useGSAP, M } from "@/lib/motion";
import type { PageSegment } from "@/lib/page-segment";

registerGsap();

/* ============================================================
   "How your starting point is determined"
   Header: identical pattern to ScPlacement (section 2).
   Body: 4-column step rail — hover expands one panel, others collapse.
   ============================================================ */

/* Brand tile progression — matches sc-placement DIFF_TILE / bento house style */
type StepTile = "white" | "soft" | "royal" | "navy";

const STEP_THEMES: { tile: StepTile; badge: "blue" | "soft" | "navy" }[] = [
  { tile: "white", badge: "blue" },
  { tile: "soft", badge: "blue" },
  { tile: "royal", badge: "soft" },
  { tile: "navy", badge: "blue" },
];

const TILE_SURFACE: Record<StepTile, string> = {
  white: "bg-white border border-[rgba(10,15,76,0.08)]",
  soft: "bg-blue-soft border border-[rgba(37,99,235,0.14)]",
  royal: "bg-primary border border-[rgba(255,255,255,0.2)]",
  navy: "bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] border border-[rgba(255,255,255,0.12)]",
};

const TILE_TEXT: Record<
  StepTile,
  {
    title: string;
    step: string;
    body: string;
    mesh: string;
    numDisc: string;
    num: string;
    line: string;
  }
> = {
  white: {
    title: "text-navy",
    step: "text-[rgba(10,15,76,0.45)]",
    body: "text-[var(--color-text-muted)]",
    mesh: "opacity-70",
    numDisc: "bg-[rgba(10,15,76,0.06)]",
    num: "text-navy",
    line: "bg-primary",
  },
  soft: {
    title: "text-navy",
    step: "text-[rgba(10,15,76,0.45)]",
    body: "text-[var(--color-text-muted)]",
    mesh: "opacity-60",
    numDisc: "bg-[rgba(37,99,235,0.1)]",
    num: "text-primary",
    line: "bg-primary",
  },
  royal: {
    title: "text-white",
    step: "text-white/70",
    body: "text-[rgba(255,255,255,0.88)]",
    mesh: "opacity-50",
    numDisc: "bg-[rgba(255,255,255,0.16)]",
    num: "text-white",
    line: "bg-white/55",
  },
  navy: {
    title: "text-[#eef2ff]",
    step: "text-white/60",
    body: "text-[#aab2e0]",
    mesh: "opacity-45",
    numDisc: "bg-[rgba(255,255,255,0.1)]",
    num: "text-[#eef2ff]",
    line: "bg-primary",
  },
};

/* Section wash per step — high-contrast companion to each column tile */
const STEP_SECTION_BG: {
  base: string;
  glow: string;
  accent: string;
  dark: boolean;
}[] = [
  {
    // white column → deep blue-soft room
    base: "bg-[linear-gradient(155deg,#b8cdf8_0%,#c5d4fb_38%,#d9e4fc_100%)]",
    glow:
      "bg-[radial-gradient(72%_62%_at_8%_92%,rgba(37,99,235,0.32)_0%,transparent_64%)]",
    accent:
      "bg-[radial-gradient(48%_38%_at_96%_8%,rgba(197,200,236,0.55)_0%,transparent_72%)]",
    dark: false,
  },
  {
    // soft column → clean paper white
    base: "bg-[linear-gradient(180deg,#ffffff_0%,#f7f8fc_54%,#eef0f5_100%)]",
    glow:
      "bg-[radial-gradient(58%_42%_at_100%_12%,rgba(10,15,76,0.05)_0%,transparent_70%)]",
    accent:
      "bg-[radial-gradient(52%_48%_at_0%_88%,rgba(217,228,252,0.42)_0%,transparent_74%)]",
    dark: false,
  },
  {
    // royal column → navy immersion
    base: "bg-[linear-gradient(180deg,#0a0f4c_0%,#04082e_55%,#00053e_100%)]",
    glow:
      "bg-[radial-gradient(78%_58%_at_50%_112%,rgba(37,99,235,0.65)_0%,transparent_60%)]",
    accent:
      "bg-[radial-gradient(42%_34%_at_92%_6%,rgba(147,197,253,0.18)_0%,transparent_72%)]",
    dark: true,
  },
  {
    // navy column → bright sky periwinkle
    base: "bg-[linear-gradient(160deg,#ffffff_0%,#eef2ff_42%,#dbe4ff_100%)]",
    glow:
      "bg-[radial-gradient(82%_58%_at_78%_0%,rgba(96,165,250,0.28)_0%,transparent_58%)]",
    accent:
      "bg-[radial-gradient(50%_44%_at_12%_100%,rgba(37,99,235,0.12)_0%,transparent_70%)]",
    dark: false,
  },
];

function SectionBgWash({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {STEP_SECTION_BG.map((bg, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-200 ${
            activeIndex === i ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className={`absolute inset-0 ${bg.base}`} />
          <div className={`absolute inset-0 ${bg.glow}`} />
          <div className={`absolute inset-0 ${bg.accent}`} />
        </div>
      ))}
    </div>
  );
}

const TILE_MESH: Record<StepTile, [string, string]> = {
  white: [
    "bg-[radial-gradient(circle,rgba(217,228,252,0.9)_0%,transparent_68%)]",
    "bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)]",
  ],
  soft: [
    "bg-[radial-gradient(circle,rgba(255,255,255,0.55)_0%,transparent_68%)]",
    "bg-[radial-gradient(circle,rgba(37,99,235,0.14)_0%,transparent_70%)]",
  ],
  royal: [
    "bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,transparent_68%)]",
    "bg-[radial-gradient(circle,rgba(96,165,250,0.32)_0%,transparent_70%)]",
  ],
  navy: [
    "bg-[radial-gradient(circle,rgba(37,99,235,0.48)_0%,transparent_68%)]",
    "bg-[radial-gradient(circle,rgba(147,197,253,0.18)_0%,transparent_70%)]",
  ],
};

function BrandMesh({ tile }: { tile: StepTile }) {
  const [a, b] = TILE_MESH[tile];
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${TILE_TEXT[tile].mesh}`}
      aria-hidden
    >
      <div
        className={`absolute -right-[18%] -top-[22%] h-[78%] w-[72%] rounded-[42%] blur-[1px] ${a}`}
      />
      <div
        className={`absolute -bottom-[28%] -left-[12%] h-[72%] w-[68%] rounded-[48%] ${b}`}
      />
    </div>
  );
}

function StepColumn({
  step,
  index,
  active,
  onActivate,
}: {
  step: StartingStep;
  index: number;
  active: boolean;
  onActivate: () => void;
}) {
  const theme = STEP_THEMES[index];
  const text = TILE_TEXT[theme.tile];
  const Icon = step.icon;

  return (
    <article
      className={`sp-step-col group relative flex min-h-[220px] min-w-0 flex-col overflow-hidden rounded-[clamp(24px,2.8vw,40px)] shadow-[0_24px_60px_-34px_rgba(10,15,76,0.18)] outline-none ${TILE_SURFACE[theme.tile]} ${active ? "is-active" : ""}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      tabIndex={0}
      aria-expanded={active}
      aria-label={`${step.title}. ${step.body}`}
    >
      <BrandMesh tile={theme.tile} />

      <div className="relative z-[1] flex min-h-[inherit] flex-1 flex-col">
        {/* Collapsed — step number (top) + vertical title */}
        <div className="sp-step-collapsed" aria-hidden={active}>
          <div className="sp-step-collapsed-label flex h-full w-full flex-col items-start">
            <span
              className={`grid h-[clamp(44px,4.4vw,52px)] w-[clamp(44px,4.4vw,52px)] shrink-0 place-items-center rounded-full font-[family-name:var(--font-gotham)] text-[clamp(14px,1.4vw,18px)] font-bold tracking-[-0.02em] ${text.numDisc} ${text.num}`}
            >
              {step.num}
            </span>
            <div className="flex min-h-0 flex-1 w-full items-center justify-center">
              <p
                className={`font-[family-name:var(--font-gotham)] text-[clamp(15px,1.4vw,20px)] font-bold leading-none tracking-[-0.02em] [writing-mode:vertical-rl] [text-orientation:mixed] rotate-180 max-[899px]:[writing-mode:horizontal-tb] max-[899px]:rotate-0 max-[899px]:text-center ${text.title}`}
              >
                {step.title}
              </p>
            </div>
          </div>
        </div>

        {/* Expanded — icon, title, body */}
        <div className="sp-step-expanded flex flex-1 flex-col" aria-hidden={!active}>
          <span
            className={`font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.18em] ${text.step}`}
          >
            Step {step.num}
          </span>

          <div className="mt-4 flex items-start gap-3">
            <IconBadge icon={Icon} size={48} tone={theme.badge} />
            <div className="min-w-0">
              <h3
                className={`font-[family-name:var(--font-gotham)] text-[clamp(20px,2vw,28px)] font-bold leading-[1.1] tracking-[-0.02em] ${text.title}`}
              >
                {step.title}
              </h3>
              <span
                className={`mt-3 block h-px w-[clamp(28px,3vw,40px)] ${text.line}`}
                aria-hidden
              />
            </div>
          </div>

          <p
            className={`mt-5 max-w-[36ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.35vw,16px)] leading-[1.68] ${text.body}`}
          >
            {step.body}
          </p>
        </div>
      </div>
    </article>
  );
}

function StepColumnRail({
  columnsRef,
  activeIndex,
  onActiveChange,
  steps,
}: {
  columnsRef: RefObject<HTMLDivElement | null>;
  activeIndex: number;
  onActiveChange: (index: number) => void;
  steps: readonly StartingStep[];
}) {
  return (
    <>
      <style>{`
        .sp-step-columns {
          display: flex;
          gap: clamp(12px, 1.2vw, 18px);
          min-height: clamp(380px, 42vw, 520px);
        }
        .sp-step-col {
          flex: 1 1 0;
          cursor: pointer;
          transition: flex 0.62s cubic-bezier(0.22, 1, 0.36, 1);
          min-height: clamp(380px, 42vw, 520px);
        }
        .sp-step-col.is-active {
          flex: 2.85 1 0;
          box-shadow: 0 28px 72px -28px rgba(10, 15, 76, 0.32);
        }
        #starting-point[data-sp-step="3"] .sp-step-col.is-active {
          box-shadow: 0 32px 84px -24px rgba(37, 99, 235, 0.55);
        }
        #starting-point[data-sp-step="4"] .sp-step-col.is-active {
          box-shadow: 0 28px 72px -26px rgba(10, 15, 76, 0.28);
        }
        .sp-step-col:focus-visible {
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.45);
        }

        .sp-step-collapsed,
        .sp-step-expanded {
          position: absolute;
          inset: 0;
          padding: clamp(18px, 2vw, 28px);
        }
        .sp-step-collapsed {
          display: block;
          pointer-events: none;
        }
        .sp-step-expanded {
          pointer-events: none;
        }

        .sp-step-collapsed-label,
        .sp-step-expanded {
          will-change: opacity, filter, transform;
        }

        .sp-step-collapsed-label {
          opacity: 1;
          filter: blur(0);
          transform: translateY(0) scale(1);
          transition:
            opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.34s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
          transition-delay: 0.26s;
        }

        .sp-step-expanded {
          opacity: 0;
          filter: blur(10px);
          transform: translateY(10px);
          transition:
            opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.42s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
          transition-delay: 0s;
        }

        .sp-step-col.is-active .sp-step-collapsed {
          visibility: hidden;
          transition: visibility 0s linear 0.34s;
        }
        .sp-step-col:not(.is-active) .sp-step-collapsed {
          visibility: visible;
          transition: visibility 0s linear 0.26s;
        }

        .sp-step-col.is-active .sp-step-collapsed-label {
          opacity: 0;
          filter: blur(9px);
          transform: translateY(-6px) scale(0.96);
          transition-delay: 0s;
        }

        .sp-step-col.is-active .sp-step-expanded {
          opacity: 1;
          filter: blur(0);
          transform: translateY(0);
          pointer-events: auto;
          transition-delay: 0.24s;
        }

        .sp-step-col:not(.is-active) .sp-step-expanded {
          opacity: 0;
          filter: blur(10px);
          transform: translateY(8px);
          pointer-events: none;
          transition-delay: 0s;
        }

        @media (max-width: 899px) {
          .sp-step-columns {
            flex-direction: column;
            min-height: 0;
          }
          .sp-step-col,
          .sp-step-col.is-active {
            flex: none;
            min-height: 0;
          }
          .sp-step-col.is-active {
            min-height: clamp(280px, 52vw, 360px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sp-step-col {
            transition: none;
          }
          .sp-step-collapsed-label,
          .sp-step-expanded {
            filter: none !important;
            transform: none !important;
            transition: opacity 0.15s ease !important;
            transition-delay: 0s !important;
          }
        }
      `}</style>

      <div
        ref={columnsRef}
        className="sp-step-columns relative z-[1] mt-40"
        onMouseLeave={() => onActiveChange(0)}
      >
        {steps.map((step, i) => (
          <StepColumn
            key={step.num}
            step={step}
            index={i}
            active={activeIndex === i}
            onActivate={() => onActiveChange(i)}
          />
        ))}
      </div>
    </>
  );
}

export function ScStartingSplit({ segment = "adults" }: { segment?: PageSegment }) {
  const startingCopy = getLevelsGroupsContent(segment).starting;
  const steps = getStartingSteps(segment);
  const root = useRef<HTMLElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);
  const subtitleTriggered = useRef(false);
  const [subtitlePlay, setSubtitlePlay] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionBg = STEP_SECTION_BG[activeIndex] ?? STEP_SECTION_BG[0];
  const isDarkBg = sectionBg.dark;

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
      const rail = columnsRef.current;
      if (!section) return;

      // Both branches split purely on motion preference — the animated
      // column-rail fade runs at every width, not just desktop — so neither
      // query maps onto useMotionMedia's width-anchored {desktop, static}
      // without dropping the animation on mobile or wrongly forcing mobile
      // (which also matches `static`'s query) into the reduced-motion resting
      // state. Kept as a direct gsap.matchMedia.
      const mm = gsap.matchMedia();
      const cols = rail
        ? gsap.utils.toArray<HTMLElement>(".sp-step-col", rail)
        : [];

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (cols.length) gsap.set(cols, { autoAlpha: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const introItems = gsap.utils.toArray<HTMLElement>(
          section.querySelectorAll("[data-sp-intro]"),
        );

        if (introItems.length) {
          if (section.dataset.spIntroPlayed === "1") {
            gsap.set(introItems, { autoAlpha: 1, y: 0 });
          } else {
            const introTl = gsap.timeline({
              paused: true,
              onComplete: () => {
                section.dataset.spIntroPlayed = "1";
              },
            });

            introTl.from(introItems, {
              autoAlpha: 0,
              y: M.distSm,
              duration: M.dur,
              stagger: M.staggerTight,
              ease: M.ease,
            });

            const introSt = ScrollTrigger.create({
              trigger: section,
              start: "top 82%",
              once: true,
              onEnter: () => introTl.play(0),
            });

            if (introSt.isActive) introTl.play(0);
          }
        }

        if (!rail || !cols.length) return;

        gsap.set(cols, { autoAlpha: 0, y: M.distSm });

        const COL_STAGGER = 0.07;
        const COL_FADE = 0.26;
        const COL_HOLD = 0.18;
        const fadeInEnd = (cols.length - 1) * COL_STAGGER + COL_FADE;
        const fadeOutStart = fadeInEnd + COL_HOLD;

        const colTl = gsap.timeline({
          scrollTrigger: {
            trigger: rail,
            start: "top 88%",
            end: "bottom 12%",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        cols.forEach((col, i) => {
          colTl.fromTo(
            col,
            { autoAlpha: 0, y: M.distSm },
            { autoAlpha: 1, y: 0, duration: COL_FADE, ease: "none" },
            i * COL_STAGGER,
          );
        });

        cols.forEach((col, i) => {
          colTl.to(
            col,
            { autoAlpha: 0, y: -M.distSm, duration: COL_FADE, ease: "none" },
            fadeOutStart + i * COL_STAGGER,
          );
        });

        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="starting-point"
      ref={root}
      data-sp-step={activeIndex + 1}
      className={`relative overflow-hidden rounded-[var(--radius-section)] py-[clamp(160px,20vw,280px)] transition-colors duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-200 ${
        isDarkBg ? "text-white" : "text-[var(--color-text)]"
      }`}
    >
      <SectionBgWash activeIndex={activeIndex} />

      <PageRail className="relative z-[1]">
        <header className="sp-intro w-full">
          <div data-sp-intro className="mb-4">
            <Eyebrow tick={false} dark={isDarkBg}>
              {startingCopy.eyebrow}
            </Eyebrow>
          </div>

          <HedCursorEntry
            lead={startingCopy.lead}
            accent={startingCopy.accent}
            size="clamp(28px, 4.2vw, 48px)"
            tone={isDarkBg ? "dark" : "light"}
            onComplete={triggerSubtitle}
          />

          <div className="mt-6 flex flex-col items-end gap-6 max-[899px]:items-start">
            <div className="sp-intro-subtitle max-w-[480px]">
              <ScrollReveal
                play={subtitlePlay}
                as="div"
                enableBlur
                baseOpacity={0.1}
                baseRotation={3}
                blurStrength={4}
                size="16px"
                color={isDarkBg ? "#aab2e0" : "var(--color-text-muted)"}
                containerClassName="w-full"
                textClassName="!font-normal !leading-[1.68] text-right max-[899px]:!text-left"
              >
                {startingCopy.subtitle}
              </ScrollReveal>
            </div>
            <div data-sp-intro className="sp-intro-cta">
              <Button variant="primary" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
            </div>
          </div>
        </header>

        <StepColumnRail
          columnsRef={columnsRef}
          activeIndex={activeIndex}
          onActiveChange={setActiveIndex}
          steps={steps}
        />

        <ScLevelFramework segment={segment} />
      </PageRail>
    </section>
  );
}
