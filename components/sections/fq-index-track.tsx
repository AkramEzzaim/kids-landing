"use client";

import Image from "next/image";
import { useRef, type KeyboardEvent } from "react";
import type { IconType } from "react-icons";
import {
  LuCalendarDays,
  LuClipboardCheck,
  LuCompass,
  LuCreditCard,
  LuLayers,
  LuMessagesSquare,
  LuMonitor,
  LuRuler,
  LuTrendingUp,
} from "react-icons/lu";
import { registerGsap, gsap, useGSAP, ScrollTrigger, M, MQ, useMotionMedia } from "@/lib/motion";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { Eyebrow } from "@/components/core/eyebrow";
import { FAQ_CATEGORIES } from "./_faq-data";
import { LABEL, useCursorDrift } from "./fq-ui";

registerGsap();

type CategoryVisual = {
  icon: IconType;
  illustration: string;
  glow: string;
  baseRotateY: number;
};

const ILLUST_3D =
  "h-[min(36vh,300px)] w-auto max-w-[92%] object-contain object-bottom drop-shadow-[0_28px_56px_rgba(37,99,235,0.45)] [transform:translateZ(42px)] will-change-transform";

const CATEGORY_VISUALS: Record<string, CategoryVisual> = {
  "getting-started": {
    icon: LuCompass,
    illustration: "/rocket_kid.png",
    glow: "bg-[radial-gradient(ellipse_at_50%_88%,rgba(147,197,253,0.42)_0%,transparent_62%)]",
    baseRotateY: -10,
  },
  "levels-placement": {
    icon: LuRuler,
    illustration: "/kids/illustrations/progression.svg",
    glow: "bg-[radial-gradient(ellipse_at_50%_85%,rgba(191,219,254,0.38)_0%,transparent_64%)]",
    baseRotateY: 8,
  },
  "courses-formats": {
    icon: LuLayers,
    illustration: "/kids/illustrations/learning.svg",
    glow: "bg-[radial-gradient(ellipse_at_50%_86%,rgba(125,160,255,0.4)_0%,transparent_62%)]",
    baseRotateY: -6,
  },
  "classes-schedule": {
    icon: LuCalendarDays,
    illustration: "/kids/illustrations/moon_white.png",
    glow: "bg-[radial-gradient(ellipse_at_50%_82%,rgba(219,234,254,0.34)_0%,transparent_66%)]",
    baseRotateY: 12,
  },
  "prices-payments-refunds": {
    icon: LuCreditCard,
    illustration: "/kids/illustrations/planet.png",
    glow: "bg-[radial-gradient(ellipse_at_50%_84%,rgba(96,165,250,0.38)_0%,transparent_64%)]",
    baseRotateY: -8,
  },
  enrollment: {
    icon: LuClipboardCheck,
    illustration: "/kids/illustrations/children.svg",
    glow: "bg-[radial-gradient(ellipse_at_50%_88%,rgba(147,197,253,0.36)_0%,transparent_62%)]",
    baseRotateY: 6,
  },
  "platform-technology": {
    icon: LuMonitor,
    illustration: "/small-astronaut.png",
    glow: "bg-[radial-gradient(ellipse_at_50%_86%,rgba(191,219,254,0.4)_0%,transparent_64%)]",
    baseRotateY: -12,
  },
  "progress-teaching-quality": {
    icon: LuTrendingUp,
    illustration: "/kids/illustrations/confidence.svg",
    glow: "bg-[radial-gradient(ellipse_at_50%_84%,rgba(125,160,255,0.38)_0%,transparent_64%)]",
    baseRotateY: 10,
  },
  "parents-support": {
    icon: LuMessagesSquare,
    illustration: "/character_speakingclub.png",
    glow: "bg-[radial-gradient(ellipse_at_50%_88%,rgba(147,197,253,0.38)_0%,transparent_62%)]",
    baseRotateY: -4,
  },
};

function CategoryIllustration({ src, className }: { src: string; className: string }) {
  if (src.endsWith(".svg")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" className={className} />
    );
  }

  return (
    <Image
      src={src}
      alt=""
      width={480}
      height={480}
      sizes="(max-width: 1200px) 36vw, 300px"
      className={className}
      style={{ width: "auto", height: "auto" }}
    />
  );
}

function FqPanelVisual({ categoryId }: { categoryId: string }) {
  const visual = CATEGORY_VISUALS[categoryId] ?? CATEGORY_VISUALS["getting-started"];
  const Icon = visual.icon;
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const tilt = tiltRef.current;
      if (!stage || !tilt) return;

      // Kept as a direct gsap.matchMedia (not useMotionMedia): the
      // reduced-motion branch below is intentionally width-independent (it
      // never fires on mobile, matching pre-migration behavior) — folding it
      // onto MQ.staticFallback would newly apply a static rotation on mobile
      // where none was set before.
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(tilt, { rotationY: visual.baseRotateY, rotationX: 0, z: 0, y: 0 });
      });

      mm.add(MQ.desktop, () => {
        gsap.set(tilt, {
          transformPerspective: 1200,
          transformStyle: "preserve-3d",
          rotationY: visual.baseRotateY,
          rotationX: 6,
          z: 28,
        });

        const floatTween = gsap.to(tilt, {
          y: -10,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        const rotYTo = gsap.quickTo(tilt, "rotationY", { duration: 0.85, ease: M.easeOut });
        const rotXTo = gsap.quickTo(tilt, "rotationX", { duration: 0.85, ease: M.easeOut });
        const zTo = gsap.quickTo(tilt, "z", { duration: 0.85, ease: M.easeOut });

        const onMove = (event: PointerEvent) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
          rotYTo(visual.baseRotateY + nx * 22);
          rotXTo(6 - ny * 16);
          zTo(28 + Math.abs(nx) * 14 + Math.abs(ny) * 10);
        };

        const onLeave = () => {
          rotYTo(visual.baseRotateY);
          rotXTo(6);
          zTo(28);
        };

        stage.addEventListener("pointermove", onMove);
        stage.addEventListener("pointerleave", onLeave);

        return () => {
          floatTween.kill();
          stage.removeEventListener("pointermove", onMove);
          stage.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [visual.baseRotateY] },
  );

  return (
    <div
      ref={stageRef}
      className="relative mx-auto flex w-full flex-1 flex-col justify-end overflow-visible pb-1 pt-2 [perspective:1400px]"
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 bottom-2 top-0 rounded-[28px] ${visual.glow}`}
      />
      <div className="relative flex min-h-[min(38vh,320px)] items-end justify-center overflow-visible">
        <div
          aria-hidden
          className="fq-panel-shadow pointer-events-none absolute bottom-[2%] left-1/2 z-0 h-[14%] w-[68%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(37,99,235,0.42)_0%,rgba(37,99,235,0)_72%)] blur-[10px] [transform:rotateX(72deg)_translateZ(-24px)]"
        />
        <div
          ref={tiltRef}
          className="fq-panel-illust-stage relative z-[1] flex items-end justify-center will-change-transform [transform-style:preserve-3d]"
        >
          <CategoryIllustration src={visual.illustration} className={`fq-panel-illust ${ILLUST_3D}`} />
          <span
            data-drift
            className="absolute -right-1 top-[4%] z-[2] grid size-[clamp(52px,5.5vw,60px)] place-content-center rounded-[18px] border border-[rgba(191,219,254,0.55)] bg-[linear-gradient(145deg,rgba(191,219,254,0.35)_0%,rgba(37,99,235,0.28)_100%)] text-[#f0f4ff] shadow-[0_16px_40px_-10px_rgba(37,99,235,0.65)] backdrop-blur-sm [transform:translateZ(64px)]"
          >
            <Icon aria-hidden className="size-[clamp(22px,2.4vw,26px)]" strokeWidth={1.75} />
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-[8%] top-[6%] h-[38%] rounded-[40%] bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,transparent_100%)] opacity-70 [transform:translateZ(52px)_rotateX(-18deg)]"
          />
        </div>
      </div>
    </div>
  );
}

/** Pinned horizontal category catalog. Desktop + motion only (jump list is the fallback). */
export function FqIndexTrack() {
  const root = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  useMotionMedia(root, {
    // Bespoke: pinned horizontal track with rail-click scrubbing, snap and
    // an onUpdate-driven active-tick highlighter — the scroll-linked nav sync
    // itself doesn't fit pinnedTimeline's shape, so the pin stays a raw
    // gsap.to/ScrollTrigger below. Only the surrounding matchMedia skeleton
    // (single exact MQ.desktop query) migrates.
    desktop: () => {
      const section = root.current!;
      const track = section.querySelector<HTMLElement>(".fq-track");
      if (!track) return;
      const pinEl = section.querySelector<HTMLElement>(".fq-pin");
      if (!pinEl) return;
      const panels = gsap.utils.toArray<HTMLElement>(".fq-panel", section);
      const ticks = gsap.utils.toArray<HTMLElement>(".fq-tick", section);
      const amount = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -amount(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          pin: pinEl,
          start: "top top",
          end: () => "+=" + amount(),
          scrub: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (panels.length - 1),
            duration: 0.3,
            ease: "power1.inOut",
          },
          onUpdate: (self) => {
            const active = Math.round(self.progress * (panels.length - 1));
            ticks.forEach((tick, i) => {
              tick.classList.toggle("!text-primary", i === active);
              tick.classList.toggle("!border-primary", i === active);
            });
          },
        },
      });

      // Line-mask title reveals fired on horizontal position.
      panels.forEach((panel, panelIndex) => {
        const line = panel.querySelector<HTMLElement>("[data-panel-line]");
        if (line) {
          gsap.from(line, {
            yPercent: 115,
            duration: 0.8,
            ease: M.ease,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 82%",
              once: true,
            },
          });
        }

        const stage = panel.querySelector<HTMLElement>(".fq-panel-illust-stage");
        if (stage) {
          const baseRotY =
            CATEGORY_VISUALS[FAQ_CATEGORIES[panelIndex]?.id ?? "getting-started"]?.baseRotateY ?? 0;
          gsap.from(stage, {
            z: -120,
            rotationY: baseRotY - 28,
            rotationX: 22,
            autoAlpha: 0,
            duration: 0.9,
            ease: M.easeOut,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 88%",
              once: true,
            },
          });
        }
      });

      // Depth parallax — different layers, different rates. Bespoke: needs
      // scrub:true (tied 1:1 to the scrollbar), which scrubDrift's numeric-only
      // `scrub` can't represent without adding smoothing lag that wasn't there
      // before.
      gsap.to(".fq-dotgrid", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: section, scrub: true },
      });
      gsap.to(".fq-accent", {
        yPercent: -24,
        ease: "none",
        scrollTrigger: { trigger: section, scrub: true },
      });

      // Rail click → scrub to that panel's progress.
      const st = tween.scrollTrigger!;
      stRef.current = st;
      const onTick = (event: Event) => {
        const i = Number((event.currentTarget as HTMLElement).dataset.index);
        gsap.to(window, {
          duration: 0.8,
          ease: M.easeInOut,
          scrollTo: st.start + ((st.end - st.start) * i) / (panels.length - 1),
          autoKill: true,
        });
      };
      ticks.forEach((tick) => tick.addEventListener("click", onTick));
      return () => {
        ticks.forEach((tick) => tick.removeEventListener("click", onTick));
        stRef.current = null;
      };
    },
  });
  useCursorDrift(root);

  const scrubToPanel = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    gsap.to(window, {
      duration: 0.5,
      ease: M.easeInOut,
      scrollTo: st.start + ((st.end - st.start) * i) / (FAQ_CATEGORIES.length - 1),
      autoKill: true,
    });
  };

  const onPanelKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, i: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? Math.min(i + 1, FAQ_CATEGORIES.length - 1)
        : Math.max(i - 1, 0);
    const target = document.getElementById(`fq-panel-link-${next}`);
    target?.focus({ preventScroll: true });
    scrubToPanel(next);
  };

  return (
    <section
      ref={root}
      id="faq-index"
      aria-label="Category index"
      className="relative hidden overflow-clip rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] text-white min-[900px]:motion-safe:block"
    >
      <div className="fq-pin relative flex min-h-[100svh] flex-col justify-center">
        <DarkBandStars density={0.8} />

        {/* depth layers */}
        <div
          aria-hidden
          className="fq-dotgrid absolute inset-[-15%] [background-image:radial-gradient(rgba(197,200,236,0.13)_1px,transparent_1px)] [background-size:26px_26px]"
        />
        <div
          aria-hidden
          className="fq-accent pointer-events-none absolute right-[4%] top-[6%] select-none font-[family-name:var(--font-gotham)] text-[clamp(140px,20vw,260px)] font-bold leading-none tracking-[-0.04em] text-white/5"
        >
          09
        </div>

        <div className="absolute left-[max(48px,calc((100vw-1280px)/2+48px))] top-10 z-[3]">
          <Eyebrow dark>Browse the index</Eyebrow>
        </div>

        <div className="fq-track flex w-max items-stretch gap-4 py-[12vh] pl-[max(48px,calc((100vw-1280px)/2+48px))] pr-[20vw]">
          {FAQ_CATEGORIES.map((cat, i) => (
              <a
                key={cat.id}
                id={`fq-panel-link-${i}`}
                href={`#cat-${cat.id}`}
                onKeyDown={(event) => onPanelKeyDown(event, i)}
                onFocus={() => scrubToPanel(i)}
                className="fq-panel group relative flex min-h-[68vh] w-[clamp(360px,34vw,480px)] shrink-0 flex-col overflow-visible rounded-[24px] border border-[rgba(160,178,255,0.16)] bg-[rgba(217,228,252,0.06)] p-8 backdrop-blur-[6px] transition-colors hover:border-[rgba(160,178,255,0.45)] focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="flex items-start justify-between">
                  <span className={`${LABEL} text-[#7da0ff] tabular-nums`}>{cat.num}</span>
                </div>

                <FqPanelVisual categoryId={cat.id} />

                <div className="mt-auto pt-4">
                  <div className="overflow-hidden">
                    <span
                      data-panel-line
                      className="block font-[family-name:var(--font-gotham)] text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#f3f6ff]"
                    >
                      {cat.title}
                    </span>
                  </div>
                  <p className={`${LABEL} mt-4 text-[#9fb0e8] tabular-nums`}>{cat.questions.length} questions</p>
                  <p
                    className={`${LABEL} mt-6 text-[#c5d4f5] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100`}
                  >
                    Open category
                  </p>
                </div>
              </a>
          ))}
        </div>

        {/* progress rail — 9 label ticks */}
        <div className="absolute bottom-10 left-1/2 z-[3] flex -translate-x-1/2 items-center gap-5">
          {FAQ_CATEGORIES.map((cat, i) => (
            <button
              key={cat.id}
              type="button"
              data-index={i}
              aria-label={`Go to ${cat.title}`}
              className={`fq-tick ${LABEL} border-b-2 border-transparent pb-1 text-[#9aa0d8] tabular-nums transition-colors hover:text-[#c5c8ec] focus-visible:outline-2 focus-visible:outline-primary`}
            >
              {cat.num}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
