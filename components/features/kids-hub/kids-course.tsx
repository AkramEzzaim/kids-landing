"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  LuCalendarDays,
  LuClock,
  LuRefreshCcw,
  LuTrendingUp,
  LuUserCheck,
  LuUsers,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { LottieIllustration } from "@/components/core/lottie-illustration";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  MissionBadge,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import { KidsCourseBackdrop } from "@/components/features/kids-shared/kids-course-backdrop";
import {
  registerGsap,
  gsap,
  useGSAP,
  useScrollReveal,
  useMotionMedia,
  scrubDrift,
  pinnedTimeline,
  M,
  MQ,
} from "@/lib/motion";

registerGsap();

const SPEC_CARDS: { label: string; hint: string; icon: IconType; accent: string }[] = [
  {
    label: "8-week cycle",
    hint: "Clear finish lines",
    icon: LuCalendarDays,
    accent: "from-[#fef9c3] to-[#fde047] border-[#eab308] shadow-[#eab308]/25",
  },
  {
    label: "3 live classes/week",
    hint: "Steady rhythm",
    icon: LuRefreshCcw,
    accent: "from-[#dbeafe] to-[#93c5fd] border-[#3b82f6] shadow-[#3b82f6]/25",
  },
  {
    label: "60 min",
    hint: "Focused sessions",
    icon: LuClock,
    accent: "from-[#ede9fe] to-[#c4b5fd] border-[#8b5cf6] shadow-[#8b5cf6]/25",
  },
  {
    label: "groups of 5–8",
    hint: "Small groups",
    icon: LuUsers,
    accent: "from-[#fce7f3] to-[#f9a8d4] border-[#ec4899] shadow-[#ec4899]/25",
  },
  {
    label: "Pre-A1 → B2+",
    hint: "Full pathway",
    icon: LuTrendingUp,
    accent: "from-[#d1fae5] to-[#6ee7b7] border-[#10b981] shadow-[#10b981]/25",
  },
  {
    label: "placed by age & level",
    hint: "Right-fit groups",
    icon: LuUserCheck,
    accent: "from-[#ffedd5] to-[#fdba74] border-[#f97316] shadow-[#f97316]/25",
  },
];

const CARD_COUNT = SPEC_CARDS.length;
const SCROLL_PER_CARD = 320;
const SCROLL_HOLD = 260;
const PIN_SCROLL = CARD_COUNT * SCROLL_PER_CARD + SCROLL_HOLD;

const MISSION_TILTS = ["-rotate-[2deg]", "rotate-[2deg]", "-rotate-[1.5deg]", "rotate-[2.5deg]", "-rotate-[2deg]", "rotate-[1.5deg]"];

const GOALS = [
  {
    title: "Build confidence first",
    detail:
      "Children learn faster when they can follow, respond, and succeed.",
    illustration: "/kids/illustrations/children.svg",
    variant: "feature" as const,
  },
  {
    title: "Create rhythm",
    detail:
      "Three classes a week keep English active without ever feeling scattered.",
    variant: "compact" as const,
    accent: "from-[#ede9fe] to-[#ddd6fe]",
  },
  {
    title: "Speak from the start",
    detail:
      "Grammar and vocabulary support communication; they don't replace it.",
    variant: "compact" as const,
    accent: "from-[#e0f2fe] to-[#bae6fd]",
  },
  {
    title: "Move along a clear route",
    detail:
      "Part of a real progression, not an isolated block with no next step.",
    illustration: "/kids/illustrations/progression.svg",
    variant: "banner" as const,
  },
] as const;

function MissionCard({
  label,
  hint,
  icon: Icon,
  accent,
  index,
}: {
  label: string;
  hint: string;
  icon: IconType;
  accent: string;
  index: number;
}) {
  return (
    <article
      className={`kc-spec-card relative bg-gradient-to-br p-[1px] ${accent} rounded-[22px] shadow-lg transition-transform duration-300 hover:scale-[1.03] hover:rotate-0 ${MISSION_TILTS[index]}`}
    >
      <div className="flex h-full flex-col items-center rounded-[21px] bg-white/95 px-4 py-5 text-center backdrop-blur-sm sm:px-5 sm:py-6">
        <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-[#2563eb] font-[family-name:var(--font-inter)] text-[11px] font-bold text-white shadow-md">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="mx-auto grid size-11 place-items-center rounded-2xl bg-[#eff6ff] text-[#2563eb]">
          <Icon className="size-5" strokeWidth={2.2} />
        </span>
        <p className="mt-3.5 m-0 font-[family-name:var(--font-gotham)] text-[clamp(14px,1.35vw,16px)] font-bold leading-snug tracking-[-0.01em] text-[#1e3a8a]">
          {label}
        </p>
        <p className="mt-1 m-0 font-[family-name:var(--font-inter)] text-[12px] leading-snug text-[#64748b]">
          {hint}
        </p>
      </div>
    </article>
  );
}

function GoalIllustration({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className={className} aria-hidden />
  );
}

function GoalCard({
  title,
  detail,
  variant,
  ...rest
}: (typeof GOALS)[number]) {
  const illustration = "illustration" in rest ? rest.illustration : undefined;
  const accent = "accent" in rest ? rest.accent : undefined;
  const isFeature = variant === "feature";
  const isCompact = variant === "compact";
  const isBanner = variant === "banner";
  const rootRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const illusRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const tilt = tiltRef.current;
      if (!root || !tilt) return;

      const mm = gsap.matchMedia();

      // Two width-independent queries (motion-only drift; hover+motion tilt) —
      // neither is useMotionMedia's desktop/staticFallback pair, so the raw
      // matchMedia scaffold stays. The drift itself folds into scrubDrift
      // (start/end/scrub all equal to its defaults — scrub was 0.65 = M.scrub).
      mm.add(MQ.motionOk, () => {
        const scrollDepth = isFeature ? 52 : isBanner ? 40 : 28;

        return scrubDrift(root, {
          from: { y: scrollDepth * 0.45 },
          to: { y: -scrollDepth * 0.45 },
          trigger: root,
        });
      });

      // Kept bespoke (not hoverTilt): asymmetric per-axis rotation (tiltY !=
      // tiltX, varying per card variant), pointer listeners on the card root
      // while tweens target the inner tilt layer (hoverTilt binds both to one
      // element), transformPerspective 1400 (hoverTilt hardcodes 800), lift
      // driven on move with its own 0.5s duration, plus coupled illustration/
      // sparkle parallax followers. The `(hover: hover)` clause also has no
      // MQ constant.
      mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(tilt, { transformPerspective: 1400, force3D: true, transformOrigin: "50% 50%" });

        const rotXTo = gsap.quickTo(tilt, "rotationX", { duration: 0.55, ease: M.easeOut });
        const rotYTo = gsap.quickTo(tilt, "rotationY", { duration: 0.55, ease: M.easeOut });
        const liftTo = gsap.quickTo(tilt, "y", { duration: 0.5, ease: M.easeOut });
        const illus = illusRef.current;
        const illusXTo = illus
          ? gsap.quickTo(illus, "x", { duration: 0.65, ease: M.easeOut })
          : null;
        const illusYTo = illus
          ? gsap.quickTo(illus, "y", { duration: 0.65, ease: M.easeOut })
          : null;
        const sparkle = root.querySelector<HTMLElement>(".kc-goal-sparkle");
        const sparkleXTo = sparkle
          ? gsap.quickTo(sparkle, "x", { duration: 0.7, ease: M.easeOut })
          : null;
        const sparkleYTo = sparkle
          ? gsap.quickTo(sparkle, "y", { duration: 0.7, ease: M.easeOut })
          : null;

        const tiltY = isFeature ? 11 : isBanner ? 9 : 8;
        const tiltX = isFeature ? 9 : isBanner ? 7 : 6;
        const illusShift = isFeature ? 18 : 14;

        const onMove = (e: PointerEvent) => {
          const r = root.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
          rotYTo(nx * tiltY);
          rotXTo(-ny * tiltX);
          liftTo(-8);
          illusXTo?.(nx * illusShift);
          illusYTo?.(ny * illusShift * 0.85);
          sparkleXTo?.(nx * 6);
          sparkleYTo?.(ny * 5);
        };

        const onLeave = () => {
          rotXTo(0);
          rotYTo(0);
          liftTo(0);
          illusXTo?.(0);
          illusYTo?.(0);
          sparkleXTo?.(0);
          sparkleYTo?.(0);
        };

        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerleave", onLeave);

        return () => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <article
      ref={rootRef}
      data-reveal
      tabIndex={0}
      className={`kc-goal-card group relative [perspective:1400px] will-change-transform ${
        isFeature ? "min-[900px]:row-span-2" : ""
      } ${isCompact ? "min-[900px]:h-full" : isFeature ? "min-h-[min(72vw,340px)] min-[900px]:h-full" : "min-h-[min(72vw,300px)]"}`}
    >
      <div
        ref={tiltRef}
        className={`kc-goal-tilt relative flex h-full min-h-[inherit] flex-col overflow-hidden rounded-[clamp(28px,3.5vw,36px)] shadow-[0_20px_50px_-20px_rgba(30,58,138,0.45)] [transform-style:preserve-3d] will-change-transform ${
          isCompact && accent
            ? `bg-gradient-to-br ${accent} p-[clamp(22px,2.5vw,32px)]`
            : isBanner
              ? "bg-[linear-gradient(135deg,#0a0f4c_0%,#1e40af_100%)]"
              : ""
        }`}
      >
        {isFeature && illustration && (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(160deg,#1e3a8a_0%,#2563eb_45%,#3b82f6_100%)]">
              <div
                ref={illusRef}
                className="kc-goal-illus absolute inset-x-0 top-[6%] h-[62%] will-change-transform"
              >
                <GoalIllustration
                  src={illustration}
                  className="h-full w-full object-contain px-[clamp(16px,4vw,32px)] drop-shadow-[0_16px_32px_rgba(10,15,76,0.25)]"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgba(10,15,76,0.82)_72%,rgba(10,15,76,0.95)_100%)]" />
            </div>
            <div className="relative z-10 mt-auto flex flex-col gap-3 p-[clamp(24px,3vw,36px)]">
              <h3 className="m-0 max-w-[14ch] font-[family-name:var(--font-gotham)] text-[clamp(26px,3vw,38px)] font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-sm">
                {title}
              </h3>
              <p className="m-0 max-w-[36ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.35vw,16px)] leading-[1.62] text-[#dbeafe]">
                {detail}
              </p>
            </div>
          </>
        )}

        {isCompact && (
          <>
            <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.2vw,26px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#1e3a8a]">
              {title}
            </h3>
            <p className="mt-3 m-0 max-w-[42ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.35vw,16px)] leading-[1.62] text-[#475569]">
              {detail}
            </p>
            <SparkleDoodle className="kc-goal-sparkle absolute bottom-4 right-4 text-[#2563eb]/20" />
          </>
        )}

        {isBanner && illustration && (
          <div className="flex h-full min-h-[inherit] flex-col min-[900px]:flex-row min-[900px]:items-stretch">
            <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#1e40af_0%,#3b82f6_100%)] p-[clamp(20px,4vw,36px)] min-[900px]:min-h-0 min-[900px]:w-[min(48%,440px)]">
              <div ref={illusRef} className="kc-goal-illus flex w-full items-center justify-center will-change-transform">
                <GoalIllustration
                  src={illustration}
                  className="max-h-[min(52vw,240px)] w-full max-w-[min(88%,320px)] object-contain drop-shadow-[0_12px_28px_rgba(10,15,76,0.2)]"
                />
              </div>
            </div>
            <div className="relative flex flex-col justify-center gap-3 p-[clamp(24px,3vw,40px)] min-[900px]:flex-1">
              <h3 className="m-0 max-w-[16ch] font-[family-name:var(--font-gotham)] text-[clamp(24px,2.8vw,36px)] font-bold leading-[1.06] tracking-[-0.03em] text-[#f3f6ff]">
                {title}
              </h3>
              <p className="m-0 max-w-[42ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.45vw,17px)] leading-[1.62] text-[#bfdbfe]">
                {detail}
              </p>
            </div>
            <div className="pointer-events-none absolute -bottom-6 -right-4 hidden w-[clamp(100px,14vw,160px)] min-[900px]:block">
              <LottieIllustration src="/illustrations/rocket_orbit.json" className="aspect-square w-full" />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export function KidsCourse() {
  const revealRef = useScrollReveal<HTMLElement>();
  const specStageRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [labelPlay, setLabelPlay] = useState(false);

  const triggerSub = useCallback(() => setSubPlay(true), []);
  const triggerLabel = useCallback(() => setLabelPlay(true), []);

  useMotionMedia(specStageRef, {
    static: () => {
      const stage = specStageRef.current;
      if (!stage) return;
      gsap.set(stage.querySelectorAll(".kc-spec-card"), {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        rotate: 0,
      });
      const rocket = stage.querySelector<HTMLElement>(".kc-pin-rocket");
      if (rocket) gsap.set(rocket, { autoAlpha: 0 });
    },
    desktop: () => {
      const stage = specStageRef.current;
      if (!stage) return;
      const cards = gsap.utils.toArray<HTMLElement>(".kc-spec-card", stage);
      const rocket = stage.querySelector<HTMLElement>(".kc-pin-rocket");
      if (!cards.length) return;

      const hidden = { autoAlpha: 0, y: 50, scale: 0.85, rotate: -6 };
      const shown = { autoAlpha: 1, y: 0, scale: 1, rotate: 0 };

      gsap.set(cards, hidden);

      if (rocket) {
        gsap.set(rocket, {
          xPercent: -52,
          yPercent: 78,
          rotation: 52,
          scale: 0.88,
          opacity: 0,
          transformOrigin: "50% 88%",
        });
      }

      const revealEnd = 0.86;
      const seg = revealEnd / CARD_COUNT;
      const throwAt = revealEnd + 0.04;

      return pinnedTimeline({
        trigger: stage,
        end: `+=${PIN_SCROLL}`,
        scrub: 0.55,
        build: (tl) => {
          if (rocket) {
            tl.fromTo(
              rocket,
              { xPercent: -52, yPercent: 78, rotation: 52, scale: 0.88, opacity: 0 },
              {
                xPercent: 108,
                yPercent: 14,
                rotation: 34,
                scale: 1,
                opacity: 0.95,
                ease: "power1.inOut",
                duration: revealEnd * 0.96,
              },
              0,
            );
            tl.to(
              rocket,
              {
                xPercent: 135,
                yPercent: -6,
                rotation: 28,
                scale: 1.04,
                opacity: 0,
                ease: "power3.in",
                duration: 0.1,
              },
              throwAt,
            );
          }

          cards.forEach((card, i) => {
            tl.fromTo(
              card,
              hidden,
              {
                ...shown,
                ease: "back.out(1.6)",
                duration: seg * 0.92,
              },
              i * seg,
            );
          });

          tl.to({}, { duration: revealEnd * 0.14 }, revealEnd);

          tl.to(
            cards,
            {
              autoAlpha: 0,
              y: -160,
              scale: 0.9,
              rotate: -8,
              ease: "power4.in",
              duration: 0.1,
              stagger: { each: 0.012, from: "start" },
            },
            throwAt,
          );
        },
      });
    },
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSubPlay(true);
      setLabelPlay(true);
    }
  }, []);

  return (
    <section
      ref={revealRef}
      id="the-course"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#1e40af_0%,#2563eb_38%,#60a5fa_72%,#bfdbfe_100%)] py-[clamp(72px,10vw,120px)] text-white"
    >
      <KidsCourseBackdrop sectionRef={revealRef} />
      <SpaceStarfield density={1.4} sparkles />

      <PageRail className="relative z-[1]">
        <div className="grid grid-cols-1 items-center gap-[clamp(32px,5vw,48px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,0.88fr)] min-[900px]:gap-12">
          <div>
            <div data-reveal className="mb-5">
              <MissionBadge>The course</MissionBadge>
            </div>

            <div className="max-w-[540px]">
              <HedCursorEntry
                lead="Serious structure,"
                accent="for younger learners."
                tone="dark"
                size="clamp(30px, 4.5vw, 52px)"
                onComplete={triggerSub}
              />
            </div>

            <div className="mt-5 max-w-[480px]">
              <ScrollReveal
                play={subPlay}
                as="div"
                enableBlur
                baseOpacity={0.1}
                baseRotation={2}
                blurStrength={4}
                size="clamp(16px, 1.7vw, 19px)"
                color="#dbeafe"
                containerClassName="w-full"
                textClassName="!font-normal !leading-[1.62]"
                onComplete={triggerLabel}
              >
                Not a watered-down course. A well-designed one, built like a mission, not a maze.
              </ScrollReveal>
            </div>
          </div>

          <div data-reveal className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[420px]">
              <LottieIllustration
                src="/illustrations/rocket_orbit.json"
                className="aspect-square w-full drop-shadow-[0_24px_48px_rgba(10,15,76,0.35)]"
              />
            </div>
          </div>
        </div>

        {/* Mission cards — pinned reveal */}
        <div
          ref={specStageRef}
          className="kc-spec-stage relative mt-[clamp(48px,6vw,72px)] flex h-[100svh] min-h-[100svh] items-center justify-center overflow-hidden rounded-[clamp(28px,4vw,40px)] border-[3px] border-white/25 bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.04)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-sm"
        >
          <div
            className="kc-pin-rocket pointer-events-none absolute z-[4] w-[clamp(160px,26vw,320px)] will-change-transform max-[899px]:hidden"
            aria-hidden
          >
            <Image
              src="/rocket_no-bg.png"
              alt=""
              width={659}
              height={812}
              sizes="(max-width: 899px) 26vw, 320px"
              className="h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(10,15,76,0.45)]"
            />
          </div>

          <SpaceStarfield className="opacity-70" density={1.35} sparkles />
          <p className="pointer-events-none absolute top-[clamp(20px,4vh,36px)] left-1/2 z-[2] -translate-x-1/2 m-0 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
            Mission briefing
          </p>

          <div className="relative z-[1] mx-auto grid w-full max-w-[680px] grid-cols-1 gap-4 px-[clamp(20px,5vw,80px)] min-[520px]:grid-cols-2 min-[900px]:max-w-[720px] min-[900px]:gap-4">
            {SPEC_CARDS.map((card, i) => (
              <MissionCard key={card.label} {...card} index={i} />
            ))}
          </div>
        </div>

        <div className="relative mt-[clamp(48px,6vw,80px)]">
          <div data-reveal className="flex items-center gap-3">
            <SparkleDoodle className="text-[#fde047]" />
            <ScrollReveal
              play={labelPlay}
              as="div"
              enableBlur
              baseOpacity={0.1}
              baseRotation={2}
              blurStrength={4}
              size="clamp(13px,1.2vw,15px)"
              color="#eff6ff"
              containerClassName="w-full"
              textClassName="!font-bold !uppercase !tracking-[0.18em]"
            >
              What it&apos;s built to do
            </ScrollReveal>
          </div>

          <div className="kc-goal-bento mt-[clamp(28px,4vw,40px)] flex flex-col gap-4 min-[900px]:gap-5">
            <div className="grid grid-cols-1 gap-4 min-[900px]:grid-cols-2 min-[900px]:grid-rows-2 min-[900px]:items-stretch min-[900px]:gap-5">
              <GoalCard {...GOALS[0]} />
              <GoalCard {...GOALS[1]} />
              <GoalCard {...GOALS[2]} />
            </div>
            <GoalCard {...GOALS[3]} />
          </div>

          <div
            data-reveal
            className="mt-[clamp(36px,4vw,48px)] flex flex-wrap items-center gap-3.5"
          >
            <Button variant="primary">Get Started</Button>
            <Button variant="ghost" dark>
              Talk to Us
            </Button>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
