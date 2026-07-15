"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import {
  KidCloud,
  KidComet,
  KidsStarShineStyles,
  MissionBadge,
  OrbitRing,
  SpacePlanet,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import {
  KSC_LEFT_CHIPS,
  KSC_RIGHT_CHIPS,
  type KscChipDef,
} from "@/components/features/kids-speaking-club/_kids-speaking-club-data";
import {
  registerGsap,
  gsap,
  ScrollTrigger,
  useGSAP,
  useMotionMedia,
  pinnedTimeline,
  M,
  MQ,
} from "@/lib/motion";

registerGsap();

/* ============================================================
   Kids Speaking Club — "The format" section. Bright sky playground
   surface with clouds, planets, and colorful stat chips orbiting a
   character-filled Speaking Club card. Compact stage pinned on desktop;
   card flip + chip reveal scrub with scroll progress.

   NOTE: All presentation is Tailwind utility classes (arbitrary
   values where exact tokens are needed). The `.kft-*` class hooks
   are kept ONLY as JS selectors for the GSAP timeline below — they
   carry no styling. ScrollReveal-driven inline styles are beaten
   with Tailwind's `!` important modifier where needed.
   ============================================================ */

const SUPPORTING_COPY =
  "A speaking layer alongside the Kids English Course, with a clear path, the right level group, and easy next steps.";

const CHIP_ICON_STYLES = [
  "bg-gradient-to-br from-[#fde047] to-[#fb923c] text-[#78350f]",
  "bg-gradient-to-br from-[#c4b5fd] to-[#8b5cf6] text-white",
  "bg-gradient-to-br from-[#7dd3fc] to-[#0ea5e9] text-white",
  "bg-gradient-to-br from-[#fda4af] to-[#f472b6] text-white",
] as const;

function chipIconStyle(index: number) {
  return CHIP_ICON_STYLES[index % CHIP_ICON_STYLES.length];
}

function ChipRow({
  big,
  small,
  detail,
  icon: Icon,
  side,
  chipIndex,
}: KscChipDef & { chipIndex: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const detailRef = useRef<HTMLParagraphElement>(null);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const left = side === "left";

  useGSAP(
    () => {
      const chip = chipRef.current;
      const detailEl = detailRef.current;
      const icon = iconRef.current;
      const node = nodeRef.current;
      if (!chip || !detailEl) return;

      const chars = gsap.utils.toArray<HTMLElement>(detailEl.querySelectorAll(".kft-detail-char"));
      const drift = left ? -6 : 6;
      let hoverTl: gsap.core.Timeline | null = null;

      const resetDetail = () => {
        gsap.set(detailEl, { autoAlpha: 0, maxHeight: 0, marginTop: 0 });
        gsap.set(chars, { opacity: 0, filter: "blur(6px)", y: 6 });
      };
      resetDetail();

      const killHover = () => {
        hoverTl?.kill();
        hoverTl = null;
      };

      const enter = (instant = false) => {
        killHover();
        chip.style.zIndex = "20";
        const tl = gsap.timeline({ defaults: { ease: M.easeOut } });
        hoverTl = tl;

        tl.to(
          chip,
          {
            scale: 1.06,
            x: drift,
            boxShadow: "0 20px 48px -18px rgba(37,99,235,0.35)",
            borderColor: "rgba(37,99,235,0.35)",
            backgroundColor: "rgba(255,255,255,1)",
            duration: instant ? 0.01 : 0.48,
          },
          0,
        );
        if (icon) {
          tl.to(icon, { scale: 1.12, duration: instant ? 0.01 : 0.42 }, 0);
        }
        if (node) {
          tl.to(
            node,
            {
              scale: 1.25,
              boxShadow: "0 0 16px 4px rgba(251,191,36,0.75)",
              duration: instant ? 0.01 : 0.42,
            },
            0,
          );
        }
        tl.to(
          detailEl,
          { autoAlpha: 1, maxHeight: 140, marginTop: 10, duration: instant ? 0.01 : 0.38 },
          instant ? 0 : 0.06,
        );
        tl.to(
          chars,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: instant ? 0.01 : 0.022,
            stagger: instant ? 0 : { each: 0.011, from: "start" },
            ease: "power2.out",
          },
          instant ? 0 : 0.1,
        );
      };

      const leave = (instant = false) => {
        killHover();
        chip.style.zIndex = "1";
        const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
        hoverTl = tl;

        tl.to(
          chars,
          {
            opacity: 0,
            filter: "blur(5px)",
            y: -4,
            duration: instant ? 0.01 : 0.018,
            stagger: instant ? 0 : { each: 0.008, from: "end" },
          },
          0,
        );
        tl.to(
          detailEl,
          { autoAlpha: 0, maxHeight: 0, marginTop: 0, duration: instant ? 0.01 : 0.28 },
          instant ? 0 : 0.04,
        );
        tl.to(
          chip,
          {
            scale: 1,
            x: 0,
            boxShadow: "0 12px 32px -18px rgba(30,64,175,0.16)",
            borderColor: "rgba(37,99,235,0.14)",
            backgroundColor: "rgba(255,255,255,0.92)",
            duration: instant ? 0.01 : 0.42,
          },
          0,
        );
        if (icon) {
          tl.to(icon, { scale: 1, duration: instant ? 0.01 : 0.35 }, 0);
        }
        if (node) {
          tl.to(
            node,
            { scale: 1, boxShadow: "0 0 10px 2px rgba(251,191,36,0.55)", duration: instant ? 0.01 : 0.35 },
            0,
          );
        }
      };

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        const onEnter = () => enter(false);
        const onLeave = () => leave(false);

        chip.addEventListener("mouseenter", onEnter);
        chip.addEventListener("mouseleave", onLeave);
        chip.addEventListener("focus", onEnter);
        chip.addEventListener("blur", onLeave);

        return () => {
          chip.removeEventListener("mouseenter", onEnter);
          chip.removeEventListener("mouseleave", onLeave);
          chip.removeEventListener("focus", onEnter);
          chip.removeEventListener("blur", onLeave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const onEnter = () => enter(true);
        const onLeave = () => {
          leave(true);
          resetDetail();
        };

        chip.addEventListener("mouseenter", onEnter);
        chip.addEventListener("mouseleave", onLeave);
        chip.addEventListener("focus", onEnter);
        chip.addEventListener("blur", onLeave);

        return () => {
          chip.removeEventListener("mouseenter", onEnter);
          chip.removeEventListener("mouseleave", onLeave);
          chip.removeEventListener("focus", onEnter);
          chip.removeEventListener("blur", onLeave);
        };
      });

      return () => {
        killHover();
        mm.revert();
      };
    },
    { scope: rowRef, dependencies: [detail, side] },
  );

  const connector = (
    <span className="kft-conn flex shrink-0 items-center max-[899px]:hidden" aria-hidden>
      {left ? (
        <>
          <span className="kft-line h-px w-[clamp(36px,7vw,96px)] border-t-2 border-dashed border-[#2563eb]/28" />
          <span
            ref={nodeRef}
            className="kft-node ml-2 block h-[10px] w-[10px] rounded-full bg-[#fde047] shadow-[0_0_10px_2px_rgba(251,191,36,0.65)] will-change-transform"
          />
        </>
      ) : (
        <>
          <span
            ref={nodeRef}
            className="kft-node mr-2 block h-[10px] w-[10px] rounded-full bg-[#fde047] shadow-[0_0_10px_2px_rgba(251,191,36,0.65)] will-change-transform"
          />
          <span className="kft-line h-px w-[clamp(36px,7vw,96px)] border-t-2 border-dashed border-[#2563eb]/28" />
        </>
      )}
    </span>
  );

  return (
    <div
      ref={rowRef}
      data-side={side}
      className={`kft-chip-row flex items-center overflow-visible max-[899px]:justify-center ${left ? "" : "flex-row-reverse"}`}
    >
      <span
        ref={chipRef}
        tabIndex={0}
        className={`kft-chip relative z-[1] inline-flex max-w-[230px] cursor-pointer items-start gap-3 rounded-2xl border-2 border-[#2563eb]/14 bg-white/92 px-[18px] py-3 shadow-[0_12px_32px_-18px_rgba(30,64,175,0.2)] backdrop-blur-sm will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]/35 ${left ? "" : "flex-row-reverse text-right"}`}
      >
        <span
          ref={iconRef}
          className={`grid h-10 w-10 shrink-0 place-content-center rounded-xl shadow-[0_8px_18px_-8px_rgba(37,99,235,0.45)] will-change-transform ${chipIconStyle(chipIndex)}`}
        >
          <Icon size={18} />
        </span>
        <span className={`flex min-w-0 flex-col gap-0.5 ${left ? "" : "items-end"}`}>
          <span className="font-[var(--font-gotham),sans-serif] text-[15px] font-bold tracking-[-0.01em] text-[#1e3a8a]">
            {big}
          </span>
          <span className="text-xs font-medium text-[#64748b]">{small}</span>
          <p
            ref={detailRef}
            className={`kft-chip-detail overflow-hidden text-[13px] leading-[1.58] text-[#475569] ${left ? "text-left" : "text-right"}`}
          >
            {detail.split("").map((char, i) => (
              <span key={i} className="kft-detail-char inline-block whitespace-pre">
                {char === " " ? " " : char}
              </span>
            ))}
          </p>
        </span>
      </span>
      {connector}
    </div>
  );
}

export function KidsSpeakingClubFormat() {
  const root = useRef<HTMLElement>(null);
  const cardViewportRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const scope = root.current!;

      // Five distinct queries live in this scaffold (motion-only reveal,
      // mobile+motion entrance, desktop+reduce, mobile+reduce, plus the
      // desktop+motion branch below) — more than useMotionMedia's two-branch
      // {desktop, static} shape can hold. Same structure as sc-feature.tsx:
      // only the desktop+motion work (pin + idle float + pointer tilt, which
      // repeated the exact query 3x) folds into the useMotionMedia call
      // underneath; the rest stays a direct gsap.matchMedia.
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        const reveal = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll("[data-reveal]"));
        gsap.from(reveal, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: { trigger: scope, start: "top 78%", once: true },
        });
      });

      const runStageEntrance = (
        cardViewport: HTMLElement,
        cardSpin: HTMLElement | null,
        stageGlow: HTMLElement | null,
        rows: HTMLElement[],
        sides: ("left" | "right")[],
        lines: (HTMLElement | null)[],
        nodes: (HTMLElement | null)[],
        chips: (HTMLElement | null)[],
      ) => {
        if (cardSpin) {
          gsap.set(cardSpin, {
            autoAlpha: 0,
            scale: 0.88,
            rotation: -6,
            rotationY: 0,
            transformOrigin: "50% 50%",
          });
        }
        if (stageGlow) gsap.set(stageGlow, { autoAlpha: 0, scale: 0.88 });
        lines.forEach((ln) => ln && gsap.set(ln, { scaleX: 0 }));
        nodes.forEach((n) => n && gsap.set(n, { scale: 0, autoAlpha: 0 }));
        chips.forEach((chip, i) => {
          if (!chip) return;
          gsap.set(chip, { autoAlpha: 0, x: sides[i] === "right" ? 24 : -24 });
        });

        const nodePulse: gsap.core.Tween[] = [];
        const startNodePulse = () => {
          if (nodePulse.length) return;
          nodes.forEach((n, i) => {
            if (!n) return;
            nodePulse.push(
              gsap.to(n, {
                boxShadow: "0 0 18px 5px rgba(251,191,36,0.85)",
                duration: 1.4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: i * 0.22,
              }),
            );
          });
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cardViewport,
            start: "top 82%",
            once: true,
          },
          defaults: { ease: M.easeOut },
          onComplete: startNodePulse,
        });

        if (stageGlow) tl.to(stageGlow, { autoAlpha: 1, scale: 1, duration: 0.65 }, 0);
        if (cardSpin) {
          tl.to(cardSpin, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.55 }, 0.04);
          tl.to(cardSpin, { rotationY: 360, duration: 0.85, ease: M.easeInOut }, 0.12);
        }

        rows.forEach((_, i) => {
          const at = 0.42 + i * 0.1;
          const side = sides[i];
          const line = lines[i];
          const node = nodes[i];
          const chip = chips[i];

          if (line) {
            tl.to(
              line,
              {
                scaleX: 1,
                transformOrigin: side === "right" ? "right center" : "left center",
                duration: 0.32,
              },
              at,
            );
          }
          if (node) tl.to(node, { scale: 1, autoAlpha: 1, duration: 0.28 }, at + 0.06);
          if (chip) tl.to(chip, { autoAlpha: 1, x: 0, duration: 0.4 }, at + 0.08);
        });

        if (stageGlow) {
          gsap.to(stageGlow, {
            scale: 1.06,
            autoAlpha: 0.78,
            duration: 3.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.8,
          });
        }

        return () => nodePulse.forEach((t) => t.kill());
      };

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const cardViewport = cardViewportRef.current;
        if (!cardViewport) return;

        const cardSpin = scope.querySelector<HTMLElement>(".kft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".kft-stage-glow");
        const rows = gsap.utils.toArray<HTMLElement>(".kft-mobile-chips .kft-chip-row");
        const sides = rows.map(() => "left" as const);
        const lines = rows.map(() => null);
        const nodes = rows.map(() => null);
        const chips = rows.map((r) => r.querySelector<HTMLElement>(".kft-chip"));

        return runStageEntrance(cardViewport, cardSpin, stageGlow, rows, sides, lines, nodes, chips);
      });

      mm.add(MQ.desktopReduced, () => {
        const cardSpin = scope.querySelector<HTMLElement>(".kft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".kft-stage-glow");
        gsap.set(cardSpin, { autoAlpha: 1, scale: 1, rotation: -6, rotationY: 0 });
        gsap.set(stageGlow, { autoAlpha: 1, scale: 1 });
        scope.querySelectorAll(".kft-line").forEach((ln) => gsap.set(ln, { scaleX: 1 }));
        scope.querySelectorAll(".kft-node").forEach((n) => gsap.set(n, { scale: 1, autoAlpha: 1 }));
        scope.querySelectorAll(".kft-chip").forEach((c) => gsap.set(c, { autoAlpha: 1, x: 0 }));
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelector(".kft-card-spin"), {
          autoAlpha: 1,
          scale: 1,
          rotation: -6,
          rotationY: 0,
        });
        gsap.set(scope.querySelector(".kft-stage-glow"), { autoAlpha: 1, scale: 1 });
        scope.querySelectorAll(".kft-chip").forEach((c) => gsap.set(c, { autoAlpha: 1, x: 0 }));
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  useMotionMedia(
    root,
    {
      desktop: () => {
        const scope = root.current;
        const cardViewport = cardViewportRef.current;
        if (!scope || !cardViewport) return;

        const cardSpin = scope.querySelector<HTMLElement>(".kft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".kft-stage-glow");
        const rows = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".kft-side .kft-chip-row"));
        const sides = rows.map((r) => (r.dataset.side === "right" ? "right" : "left")) as ("left" | "right")[];
        const lines = rows.map((r) => r.querySelector<HTMLElement>(".kft-line"));
        const nodes = rows.map((r) => r.querySelector<HTMLElement>(".kft-node"));
        const chips = rows.map((r) => r.querySelector<HTMLElement>(".kft-chip"));

        const cleanups: Array<() => void> = [];

        // Pinned card stage — flip, then chips one-by-one.
        if (rows.length) {
          if (cardSpin) {
            gsap.set(cardSpin, {
              autoAlpha: 1,
              scale: 1,
              rotation: -6,
              rotationY: 0,
              transformOrigin: "50% 50%",
            });
          }
          if (stageGlow) gsap.set(stageGlow, { autoAlpha: 1, scale: 1 });
          lines.forEach((ln) => ln && gsap.set(ln, { scaleX: 0 }));
          nodes.forEach((n) => n && gsap.set(n, { scale: 0, autoAlpha: 0 }));
          rows.forEach((_, i) => {
            const chip = chips[i];
            if (!chip) return;
            gsap.set(chip, { autoAlpha: 0, x: sides[i] === "right" ? 28 : -28 });
          });

          const nodePulse: gsap.core.Tween[] = [];
          const startNodePulse = () => {
            if (nodePulse.length) return;
            nodes.forEach((n, i) => {
              if (!n) return;
              nodePulse.push(
                gsap.to(n, {
                  boxShadow: "0 0 18px 5px rgba(251,191,36,0.85)",
                  duration: 1.4,
                  repeat: -1,
                  yoyo: true,
                  ease: "sine.inOut",
                  delay: i * 0.22,
                }),
              );
            });
          };
          const stopNodePulse = () => {
            nodePulse.forEach((t) => t.kill());
            nodePulse.length = 0;
            nodes.forEach(
              (n) =>
                n &&
                gsap.set(n, {
                  boxShadow: "0 0 10px 2px rgba(251,191,36,0.65)",
                }),
            );
          };

          const CARD_FLIP = 0.12;
          const CHIP_START = CARD_FLIP + 0.06;
          const CHIP_END = 0.92;
          const CHIP_HOLD = 0.96;
          const chipStep = (CHIP_END - CHIP_START) / rows.length;

          const pinCleanup = pinnedTimeline({
            trigger: cardViewport,
            end: "+=2000",
            scrub: 0.65,
            vars: {
              onUpdate: (self) => {
                const p =
                  (self.animation as gsap.core.Timeline | undefined)?.progress() ?? self.progress;
                cardViewport.dataset.pinProgress = String(p);
                if (p >= CHIP_HOLD) startNodePulse();
                else stopNodePulse();
              },
            },
            build: (tl) => {
              if (cardSpin) {
                tl.fromTo(
                  cardSpin,
                  { rotationY: 0 },
                  { rotationY: 360, ease: "none", duration: CARD_FLIP },
                  0,
                );
                tl.set(cardSpin, { rotationY: 0 }, CARD_FLIP);
              }

              rows.forEach((_, i) => {
                const at = CHIP_START + i * chipStep;
                const d = chipStep;
                const side = sides[i];
                const line = lines[i];
                const node = nodes[i];
                const chip = chips[i];

                if (line) {
                  tl.to(
                    line,
                    {
                      scaleX: 1,
                      transformOrigin: side === "right" ? "right center" : "left center",
                      ease: "none",
                      duration: d * 0.4,
                    },
                    at,
                  );
                }
                if (node) {
                  tl.to(node, { scale: 1, autoAlpha: 1, ease: "none", duration: d * 0.3 }, at + d * 0.28);
                }
                if (chip) {
                  tl.to(chip, { autoAlpha: 1, x: 0, ease: "none", duration: d * 0.42 }, at + d * 0.32);
                }
              });
            },
          });

          cleanups.push(pinCleanup);

          if (stageGlow) {
            gsap.to(stageGlow, {
              scale: 1.06,
              autoAlpha: 0.78,
              duration: 3.8,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 1.6,
            });
          }

          cleanups.push(() => stopNodePulse());
        }

        // Card idle float — starts after the pin completes.
        if (cardSpin) {
          let float: gsap.core.Tween | null = null;
          const startFloat = () => {
            if (float) return;
            float = gsap.to(cardSpin, {
              y: "+=10",
              duration: 3.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          };

          const st = ScrollTrigger.create({
            trigger: cardViewport,
            start: "bottom top",
            onEnter: startFloat,
            once: true,
          });

          cleanups.push(() => {
            float?.kill();
            st.kill();
          });
        }

        // Subtle tilt on pointer — after flip progress passes halfway.
        if (cardSpin) {
          const rotXTo = gsap.quickTo(cardSpin, "rotationX", { duration: 0.65, ease: M.easeOut });
          const rotZTo = gsap.quickTo(cardSpin, "rotation", { duration: 0.65, ease: M.easeOut });

          const onCardMove = (e: PointerEvent) => {
            const p = parseFloat(cardViewport.dataset.pinProgress ?? "1");
            if (p < 0.5) return;
            const r = cardSpin.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
            const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            rotZTo(-6 + dx * 3);
            rotXTo(-dy * 7);
          };
          const onCardLeave = () => {
            rotXTo(0);
            rotZTo(-6);
          };

          cardViewport.addEventListener("pointermove", onCardMove);
          cardViewport.addEventListener("pointerleave", onCardLeave);
          cleanups.push(() => {
            cardViewport.removeEventListener("pointermove", onCardMove);
            cardViewport.removeEventListener("pointerleave", onCardLeave);
          });
        }

        return () => cleanups.forEach((fn) => fn());
      },
    },
    [],
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#f0f7ff_0%,#dbeafe_38%,#bfdbfe_72%,#93c5fd_100%)] pt-[clamp(72px,10vw,120px)] pb-[clamp(48px,8vw,80px)] text-[#0a0f4c]"
    >
      <KidsStarShineStyles />
      <SpaceStarfield density={1.35} sparkles shine className="opacity-70" />

      <KidCloud className="pointer-events-none absolute left-[4%] top-[14%] w-[min(28vw,160px)] text-white/75" />
      <KidCloud className="pointer-events-none absolute right-[6%] top-[22%] w-[min(22vw,120px)] text-white/60" />
      <KidComet className="pointer-events-none absolute right-[12%] top-[8%] w-[min(18vw,100px)] text-[#6366f1]/55" />
      <SpacePlanet tone="purple" size={72} className="absolute left-[8%] top-[58%] opacity-80 max-[899px]:hidden" />
      <SpacePlanet tone="coral" size={48} className="absolute right-[10%] top-[48%] opacity-75 max-[899px]:hidden" />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(70%_50%_at_50%_0%,rgba(255,255,255,0.65)_0%,transparent_68%)]"
      />

      <PageRail className="relative z-[2]">
        <div className="grid items-end gap-[clamp(20px,3vw,32px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(240px,360px)] min-[900px]:gap-x-[clamp(32px,5vw,56px)]">
          <div className="min-w-0">
            <div data-reveal className="mb-4">
              <MissionBadge className="!border-[#2563eb]/25 !bg-white/85 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]">
                The format
              </MissionBadge>
            </div>
            <div data-reveal className="max-w-[720px]">
              <HedCursorEntry
                lead="A lighter format,"
                accent="still run properly"
                size="clamp(28px, 4.6vw, 52px)"
                onComplete={() => setSubPlay(true)}
              />
            </div>
            <div className="mt-5 max-w-[46ch]">
              <ScrollReveal
                play={subPlay}
                as="div"
                enableBlur
                baseOpacity={0.15}
                blurStrength={3}
                size="clamp(15px,1.5vw,17px)"
                color="var(--color-text-muted)"
                containerClassName="w-full"
                textClassName="!font-normal !leading-[1.62]"
              >
                Structured enough to be worth doing right.
              </ScrollReveal>
            </div>
          </div>

          <p
            data-reveal
            className="m-0 max-w-[36ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.45vw,16px)] leading-[1.62] text-[#475569] min-[900px]:justify-self-end min-[900px]:pb-1 min-[900px]:text-right"
          >
            {SUPPORTING_COPY}
          </p>
        </div>

        <div
          ref={cardViewportRef}
          className="kft-card-viewport relative mt-[clamp(32px,4vw,48px)] overflow-hidden rounded-[clamp(24px,3vw,36px)] border-2 border-white/80 bg-[#f8fbff] px-[clamp(16px,3vw,32px)] py-[clamp(28px,4vw,40px)] shadow-[0_24px_64px_-28px_rgba(37,99,235,0.2)] min-[900px]:min-h-[min(72vh,640px)]"
        >
          <OrbitRing className="pointer-events-none absolute left-1/2 top-1/2 size-[min(92%,520px)] -translate-x-1/2 -translate-y-1/2 text-[#2563eb]/22" />

          <div
            aria-hidden
            className="kft-stage-glow pointer-events-none absolute left-1/2 top-1/2 h-[min(88%,420px)] w-[min(88%,420px)] -translate-x-1/2 -translate-y-1/2 [background:radial-gradient(closest-side,rgba(253,224,71,0.3)_0%,rgba(147,197,253,0.18)_42%,transparent_72%)]"
          />

          <div className="relative z-[1] mx-auto w-full max-w-[980px]">
            <div className="kft-stage grid grid-cols-[1fr_auto_1fr] items-center gap-x-[clamp(12px,2.5vw,32px)] gap-y-8 max-[899px]:grid-cols-1">
              <div className="kft-side flex flex-col items-end justify-center gap-5 max-[899px]:hidden">
                {KSC_LEFT_CHIPS.map((c, i) => (
                  <ChipRow key={c.big} {...c} chipIndex={i} />
                ))}
              </div>

              <div className="kft-card-3d relative mx-auto w-[min(78vw,340px)] shrink-0 [perspective:1200px] max-[899px]:w-[min(88vw,300px)]">
                <SparkleDoodle className="pointer-events-none absolute -right-2 top-1 z-[2] size-7 text-[#fde047]" />
                <SparkleDoodle className="pointer-events-none absolute -left-3 bottom-6 z-[2] size-5 text-[#c4b5fd]" />

                <div className="kft-card-spin relative aspect-[0.62] w-full [transform-style:preserve-3d] will-change-transform">
                  <div className="kft-card absolute inset-0 overflow-hidden rounded-[28px] border-[3px] border-white shadow-[0_28px_64px_-24px_rgba(37,99,235,0.42)] [background:linear-gradient(165deg,#ffffff_0%,#eff6ff_48%,#dbeafe_100%)] [backface-visibility:hidden] [transform:translateZ(3px)]">
                    <div aria-hidden className="absolute inset-0 [background:radial-gradient(120%_80%_at_30%_0%,rgba(255,255,255,0.9)_0%,transparent_55%)]" />
                    <span className="absolute right-4 top-4 text-[#fde047]" aria-hidden>
                      <SparkleDoodle className="size-5" />
                    </span>
                    <div className="absolute left-[18px] top-4 font-[var(--font-gotham),sans-serif] text-[12px] font-bold uppercase tracking-[0.12em] text-[#2563eb]">
                      Speaking Club
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-center overflow-hidden pb-1 pt-6">
                      <Image
                        src="/character_speakingclub.png"
                        alt=""
                        width={320}
                        height={400}
                        className="h-[min(48vw,280px)] w-auto object-contain object-bottom drop-shadow-[0_20px_36px_rgba(37,99,235,0.28)]"
                      />
                    </div>
                    <div className="absolute bottom-[16px] left-[16px] rounded-full border border-[#2563eb]/15 bg-white/90 px-3 py-1 font-[var(--font-inter),sans-serif] text-[11px] font-bold uppercase tracking-[0.14em] text-[#1e3a8a]">
                      Kids
                    </div>
                  </div>
                  <div
                    aria-hidden
                    className="kft-card-back absolute inset-0 overflow-hidden rounded-[28px] border-[3px] border-[#2563eb]/20 bg-[linear-gradient(150deg,#6366f1_0%,#2563eb_55%,#1d4ed8_100%)] shadow-[0_28px_64px_-24px_rgba(37,99,235,0.42)] [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(3px)]"
                  >
                    <div aria-hidden className="absolute inset-0 [background:radial-gradient(120%_90%_at_70%_20%,rgba(255,255,255,0.22)_0%,transparent_55%)]" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
                      <SparkleDoodle className="size-7 text-[#fde047]" />
                      <span className="font-[var(--font-gotham),sans-serif] text-[11px] font-bold uppercase tracking-[0.22em] text-white/70">
                        Bridgeway
                      </span>
                      <span className="font-[var(--font-gotham),sans-serif] text-[clamp(18px,2.2vw,22px)] font-bold tracking-[-0.02em] text-white">
                        Kids Speaking Club
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="kft-side flex flex-col items-start justify-center gap-5 max-[899px]:hidden">
                {KSC_RIGHT_CHIPS.map((c, i) => (
                  <ChipRow key={c.big} {...c} chipIndex={i + 2} />
                ))}
              </div>

              <div className="kft-mobile-chips hidden max-[899px]:grid max-[899px]:grid-cols-2 max-[899px]:gap-3">
                {[...KSC_LEFT_CHIPS, ...KSC_RIGHT_CHIPS].map((c, i) => (
                  <div key={c.big} className="flex justify-center">
                    <ChipRow {...c} chipIndex={i} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="h-[clamp(48px,8vh,72px)] max-[899px]:hidden" aria-hidden />
      </PageRail>
    </section>
  );
}
