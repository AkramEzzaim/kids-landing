"use client";

import { useRef } from "react";
import { LuPlay, LuCalendarDays, LuLayers, LuWallet, LuRadio } from "react-icons/lu";
import type { IconType } from "react-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { registerGsap, gsap, useGSAP, useMotionMedia, M } from "@/lib/motion";

registerGsap();

/* ============================================================
   "Our Features" — dark section. A media block + play button on
   the left; a floating tilted frosted Speaking Club card on the
   right with connector lines running out to labeled stat chips.
   Inspired by the user's reference. Recolored to Bridgeway navy +
   royal blue. Stacks on mobile.

   NOTE: All presentation is Tailwind utility classes (arbitrary
   values where exact tokens are needed). The `.ft-*` class hooks
   are kept ONLY as JS selectors for the GSAP timeline below — they
   carry no styling. ScrollReveal-driven inline styles are beaten
   with Tailwind's `!` important modifier where needed.
   ============================================================ */

// Chips flank the centered card: two left, two right. `side` controls which way
// the chip's icon/text and its connector stub face.
type ChipDef = {
  big: string;
  small: string;
  detail: string;
  icon: IconType;
  side: "left" | "right";
};

const LEFT_CHIPS: ChipDef[] = [
  {
    big: "4",
    small: "sessions / month",
    detail: "Four sessions every month keep speaking regular, harder to abandon than a drop-in room.",
    icon: LuCalendarDays,
    side: "left",
  },
  {
    big: "By level",
    small: "grouped",
    detail: "You're placed with adults at your level, not dropped into a random mixed group.",
    icon: LuLayers,
    side: "left",
  },
];
const RIGHT_CHIPS: ChipDef[] = [
  {
    big: "790 MDL",
    small: "/ month",
    detail: "One clear monthly price for a structured speaking format, not an open-ended drop-in fee.",
    icon: LuWallet,
    side: "right",
  },
  {
    big: "Live",
    small: "real practice",
    detail: "Real-time guided conversation: active speaking, not passive listening or solo drills.",
    icon: LuRadio,
    side: "right",
  },
];

function ChipRow({ big, small, detail, icon: Icon, side }: ChipDef) {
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

      const chars = gsap.utils.toArray<HTMLElement>(detailEl.querySelectorAll(".ft-detail-char"));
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
            boxShadow: "0 24px 56px -22px rgba(37,99,235,0.62)",
            borderColor: "rgba(160,178,255,0.72)",
            backgroundColor: "rgba(217,228,252,0.14)",
            duration: instant ? 0.01 : 0.48,
          },
          0,
        );
        if (icon) {
          tl.to(
            icon,
            { scale: 1.1, backgroundColor: "rgba(120,140,255,0.24)", duration: instant ? 0.01 : 0.42 },
            0,
          );
        }
        if (node) {
          tl.to(
            node,
            {
              scale: 1.25,
              boxShadow: "0 0 18px 4px rgba(125,143,214,0.85)",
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
            boxShadow: "0 0 0 transparent",
            borderColor: "rgba(120,140,255,0.45)",
            backgroundColor: "rgba(217,228,252,0.06)",
            duration: instant ? 0.01 : 0.42,
          },
          0,
        );
        if (icon) {
          tl.to(
            icon,
            { scale: 1, backgroundColor: "rgba(120,140,255,0.14)", duration: instant ? 0.01 : 0.35 },
            0,
          );
        }
        if (node) {
          tl.to(
            node,
            { scale: 1, boxShadow: "0 0 12px 2px rgba(125,143,214,0.6)", duration: instant ? 0.01 : 0.35 },
            0,
          );
        }
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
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
    <span className="ft-conn flex shrink-0 items-center max-[899px]:hidden" aria-hidden>
      {left ? (
        <>
          <span className="ft-line h-px w-[clamp(36px,7vw,96px)] border-t border-dashed border-[rgba(160,178,255,0.55)]" />
          <span
            ref={nodeRef}
            className="ft-node ml-2 block h-[9px] w-[9px] rounded-full bg-[#7d8fd6] shadow-[0_0_12px_2px_rgba(125,143,214,0.6)] will-change-transform"
          />
        </>
      ) : (
        <>
          <span
            ref={nodeRef}
            className="ft-node mr-2 block h-[9px] w-[9px] rounded-full bg-[#7d8fd6] shadow-[0_0_12px_2px_rgba(125,143,214,0.6)] will-change-transform"
          />
          <span className="ft-line h-px w-[clamp(36px,7vw,96px)] border-t border-dashed border-[rgba(160,178,255,0.55)]" />
        </>
      )}
    </span>
  );

  return (
    <div
      ref={rowRef}
      data-side={side}
      className={`ft-chip-row flex items-center overflow-visible max-[899px]:justify-center ${left ? "" : "flex-row-reverse"}`}
    >
      <span
        ref={chipRef}
        tabIndex={0}
        className={`ft-chip relative z-[1] inline-flex max-w-[220px] cursor-pointer items-start gap-3 rounded-xl border border-[rgba(120,140,255,0.45)] bg-[rgba(217,228,252,0.06)] px-[18px] py-2.5 backdrop-blur-[6px] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(160,178,255,0.55)] ${left ? "" : "flex-row-reverse text-right"}`}
      >
        <span
          ref={iconRef}
          className="grid h-9 w-9 shrink-0 place-content-center rounded-lg border border-[rgba(160,178,255,0.35)] bg-[rgba(120,140,255,0.14)] text-[#cdd8ff] will-change-transform"
        >
          <Icon size={18} />
        </span>
        <span className={`flex min-w-0 flex-col gap-0.5 ${left ? "" : "items-end"}`}>
          <span className="font-[var(--font-gotham),sans-serif] text-[15px] font-bold tracking-[-0.01em] text-white">
            {big}
          </span>
          <span className="text-xs text-[#9fb0e8]">{small}</span>
          <p
            ref={detailRef}
            className={`ft-chip-detail overflow-hidden text-[13px] leading-[1.58] text-[#c5d4f5] ${left ? "text-left" : "text-right"}`}
          >
            {detail.split("").map((char, i) => (
              <span key={i} className="ft-detail-char inline-block whitespace-pre">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>
        </span>
      </span>
      {connector}
    </div>
  );
}

export function ScFeature() {
  const root = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cardViewportRef = useRef<HTMLDivElement>(null);

  // Five distinct queries live here (motion-only, mobile+motion,
  // desktop+reduce, mobile+reduce, plus the desktop+motion branch below),
  // more than useMotionMedia's two-branch {desktop, static} shape can hold
  // without either merging unrelated states or dropping the per-combo static
  // fallback — so this scaffold keeps a direct gsap.matchMedia. Only the
  // desktop+motion query (repeated 3x below) folds cleanly into `desktop`
  // and is broken out into its own useMotionMedia call underneath.
  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();

      // Cursor-following glow — same technique as HeroDark, but driven off the
      // section's local coords so the light reads as one continuous glow flowing
      // out of the hero and across this (now seamless) dark surface. Tracks the
      // pointer anywhere on the page so it stays in lockstep with the hero glow.
      const rect = scope.getBoundingClientRect();
      // Rest invisible (autoAlpha 0) and centered, so it never paints a static
      // lift at the section's top edge — that resting bloom was the visible seam.
      // It fades in only once the pointer actually moves, like the hero glow.
      gsap.set(glowRef.current, { x: rect.width / 2, y: rect.height * 0.32, autoAlpha: 0 });
      const xTo = gsap.quickTo(glowRef.current, "x", { duration: 0.7, ease: M.easeOut });
      const yTo = gsap.quickTo(glowRef.current, "y", { duration: 0.7, ease: M.easeOut });
      let shown = false;
      const onMove = (e: PointerEvent) => {
        const r = scope.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        if (!shown) {
          shown = true;
          gsap.to(glowRef.current, { autoAlpha: 1, duration: 0.8, ease: "power2.out" });
        }
      };
      window.addEventListener("pointermove", onMove);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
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

      // (desktop+motion pinned card/chip stage lives in the useMotionMedia
      // `desktop` branch below, merged with the idle-float and pointer-tilt
      // branches that used to repeat this exact query.)

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const cardViewport = cardViewportRef.current;
        const cardSpin = scope.querySelector<HTMLElement>(".ft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ft-stage-glow");
        const mobileRows = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".ft-mobile-chips .ft-chip-row"),
        );
        const mobileChips = mobileRows.map((r) => r.querySelector<HTMLElement>(".ft-chip"));

        if (cardSpin) {
          gsap.set(cardSpin, { autoAlpha: 0, scale: 0.92, rotation: -6, rotationX: 0, rotationY: 0 });
        }
        if (stageGlow) gsap.set(stageGlow, { autoAlpha: 0, scale: 0.85 });
        gsap.set(mobileChips.filter(Boolean), { autoAlpha: 0, y: 20 });

        if (!cardViewport) return;

        const mobileTl = gsap.timeline({
          scrollTrigger: { trigger: cardViewport, start: "top 75%", once: true },
          defaults: { ease: M.easeOut },
        });

        if (stageGlow) mobileTl.to(stageGlow, { autoAlpha: 1, scale: 1, duration: 0.9 }, 0);
        if (cardSpin) {
          mobileTl.to(cardSpin, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.85 }, 0.08);
        }
        mobileTl.to(
          mobileChips.filter(Boolean),
          { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.55 },
          0.35,
        );
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: reduce)", () => {
        const cardSpin = scope.querySelector<HTMLElement>(".ft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ft-stage-glow");
        gsap.set(cardSpin, { autoAlpha: 1, scale: 1, rotation: -8, rotationX: 0, rotationY: 0 });
        gsap.set(stageGlow, { autoAlpha: 1, scale: 1 });
        scope.querySelectorAll(".ft-line").forEach((ln) => gsap.set(ln, { scaleX: 1 }));
        scope.querySelectorAll(".ft-node").forEach((n) => gsap.set(n, { scale: 1, autoAlpha: 1 }));
        scope.querySelectorAll(".ft-side .ft-chip").forEach((c) => gsap.set(c, { autoAlpha: 1, x: 0 }));
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelector(".ft-card-spin"), {
          autoAlpha: 1,
          scale: 1,
          rotation: -6,
          rotationX: 0,
          rotationY: 0,
        });
        gsap.set(scope.querySelector(".ft-stage-glow"), { autoAlpha: 1, scale: 1 });
        gsap.set(scope.querySelectorAll(".ft-mobile-chips .ft-chip"), { autoAlpha: 1, y: 0 });
      });

      // (idle float + pointer tilt now live in the useMotionMedia `desktop`
      // branch below, merged with the main pinned card/chip stage.)

      return () => {
        window.removeEventListener("pointermove", onMove);
        mm.revert();
      };
    },
    { scope: root },
  );

  useMotionMedia(
    root,
    {
      desktop: () => {
        const scope = root.current;
        if (!scope) return;

        const cardViewport = cardViewportRef.current;
        const cardSpin = scope.querySelector<HTMLElement>(".ft-card-spin");
        const stageGlow = scope.querySelector<HTMLElement>(".ft-stage-glow");
        const rows = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".ft-side .ft-chip-row"));
        const sides = rows.map((r) => (r.dataset.side === "right" ? "right" : "left"));
        const lines = rows.map((r) => r.querySelector<HTMLElement>(".ft-line"));
        const nodes = rows.map((r) => r.querySelector<HTMLElement>(".ft-node"));
        const chips = rows.map((r) => r.querySelector<HTMLElement>(".ft-chip"));

        if (cardSpin) {
          gsap.set(cardSpin, {
            autoAlpha: 0,
            scale: 0.86,
            rotation: -8,
            rotationX: 0,
            rotationY: 0,
            transformOrigin: "50% 50%",
          });
        }
        if (stageGlow) gsap.set(stageGlow, { autoAlpha: 0, scale: 0.7 });
        lines.forEach((ln) => ln && gsap.set(ln, { scaleX: 0 }));
        nodes.forEach((n) => n && gsap.set(n, { scale: 0, autoAlpha: 0 }));
        rows.forEach((_, i) => {
          const chip = chips[i];
          if (!chip) return;
          gsap.set(chip, { autoAlpha: 0, x: sides[i] === "right" ? 48 : -48 });
        });

        const cleanups: Array<() => void> = [];

        // Pinned card stage — card in, then chips one-by-one.
        if (cardViewport && rows.length) {
          const nodePulse: gsap.core.Tween[] = [];
          const startNodePulse = () => {
            if (nodePulse.length) return;
            nodes.forEach((n, i) => {
              if (!n) return;
              nodePulse.push(
                gsap.to(n, {
                  boxShadow: "0 0 18px 5px rgba(125,143,214,0.85)",
                  duration: 1.4,
                  repeat: -1,
                  yoyo: true,
                  ease: "sine.inOut",
                  delay: i * 0.25,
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
                  boxShadow: "0 0 12px 2px rgba(125,143,214,0.6)",
                }),
            );
          };

          const CARD_IN = 0.08;
          const CARD_SPIN_START = 0.1;
          const CARD_SPIN = 0.36;
          const CHIP_START = CARD_SPIN_START + CARD_SPIN + 0.04;
          const CHIP_END = 0.9;
          const CHIP_HOLD = 0.95;
          const chipStep = (CHIP_END - CHIP_START) / rows.length;

          // Not pinnedTimeline: this pin's scrollTrigger needs a live
          // `onUpdate` callback (drives node-pulse start/stop and the tilt
          // effect's progress gate below), which pinnedTimeline's typed
          // options don't expose. Kept as a direct gsap.timeline().
          const pinTl = gsap.timeline({
            scrollTrigger: {
              trigger: cardViewport,
              start: "top top",
              end: "+=5400",
              pin: true,
              scrub: M.scrub,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p =
                  (self.animation as gsap.core.Timeline | undefined)?.progress() ?? self.progress;
                cardViewport.dataset.pinProgress = String(p);
                if (p >= CHIP_HOLD) startNodePulse();
                else stopNodePulse();
              },
            },
          });

          if (stageGlow) {
            pinTl.to(stageGlow, { autoAlpha: 1, scale: 1, ease: "none", duration: CARD_IN }, 0);
          }
          if (cardSpin) {
            pinTl.to(
              cardSpin,
              { autoAlpha: 1, scale: 1, rotation: -8, ease: "none", duration: CARD_IN },
              0.02,
            );
            pinTl.to(
              cardSpin,
              { rotationY: "+=360", ease: "none", duration: CARD_SPIN },
              CARD_SPIN_START,
            );
          }

          rows.forEach((_, i) => {
            const at = CHIP_START + i * chipStep;
            const d = chipStep;
            const side = sides[i];
            const line = lines[i];
            const node = nodes[i];
            const chip = chips[i];

            if (line) {
              pinTl.to(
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
              pinTl.to(node, { scale: 1, autoAlpha: 1, ease: "none", duration: d * 0.3 }, at + d * 0.28);
            }
            if (chip) {
              pinTl.to(chip, { autoAlpha: 1, x: 0, ease: "none", duration: d * 0.42 }, at + d * 0.32);
            }
          });

          if (stageGlow) {
            gsap.to(stageGlow, {
              scale: 1.14,
              autoAlpha: 0.62,
              duration: 4.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 1.6,
            });
          }

          cleanups.push(() => stopNodePulse());
        }

        // Card idle float — starts after the entrance settles.
        if (cardSpin) {
          const float = gsap.to(cardSpin, {
            y: "+=14",
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.8,
          });
          cleanups.push(() => float.kill());
        }

        // Subtle 3D tilt on pointer — desktop card viewport only.
        if (cardSpin && cardViewport) {
          const rotXTo = gsap.quickTo(cardSpin, "rotationX", { duration: 0.65, ease: M.easeOut });
          const rotZTo = gsap.quickTo(cardSpin, "rotation", { duration: 0.65, ease: M.easeOut });

          const onCardMove = (e: PointerEvent) => {
            const p = parseFloat(cardViewport.dataset.pinProgress ?? "1");
            if (p < 0.5) return;
            const r = cardSpin.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
            const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            rotZTo(-8 + dx * 4);
            rotXTo(-dy * 10);
          };
          const onCardLeave = () => {
            rotXTo(0);
            rotZTo(-8);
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
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#00053e] pt-[clamp(72px,10vw,130px)] pb-[clamp(120px,16vh,200px)] text-[#eaeefc]"
    >
      {/* soft glow for depth — the radial lift is masked by a top-anchored fade
          so S2's top edge is guaranteed pure #00053e (matching the hero's bottom,
          no seam); the blue only ramps in below ~28% of the section's height. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(70%_55%_at_55%_60%,rgba(37,99,235,0.16)_0%,transparent_68%)] [mask-image:linear-gradient(180deg,transparent_0%,#000_28%)] [-webkit-mask-image:linear-gradient(180deg,transparent_0%,#000_28%)]"
      />

      {/* cursor-following glow — continuous with the hero's (see useGSAP above) */}
      <div ref={glowRef} className="hero-glow" aria-hidden />

      <div className="relative z-[2] mx-auto w-full max-w-[1180px] px-[clamp(20px,5vw,80px)]">
        <div>
          {/* top: eyebrow + GIANT title alone in its row */}
          <div data-reveal className="mb-[18px]">
            <Eyebrow dark>Feature</Eyebrow>
          </div>
          <div className="max-w-[1100px]">
            <CaretScrub
              lead="More than a casual"
              accent="conversation group"
              tone="dark"
              size="clamp(48px, 11vw, 120px)"
              style={{
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                textTransform: "uppercase",
              }}
            />
          </div>

          {/* supporting copy — bottom-right, below the title (scrub word reveal) */}
          <div className="my-[clamp(28px,4vw,48px)] mb-[clamp(48px,7vw,84px)] flex justify-end">
            <div className="max-w-[460px]">
              <ScrollReveal
                baseOpacity={0.1}
                enableBlur
                baseRotation={3}
                blurStrength={4}
                size="16.5px"
                color="#aab2e0"
                textClassName="ft-sub-text !font-normal !leading-[1.6] text-right max-[899px]:!text-left"
              >
                A speaking format with clearer level fit, stronger continuity, and a more serious environment than random drop-in conversation spaces.
              </ScrollReveal>
            </div>
          </div>

          {/* media block + play — full viewport height */}
          <div
            data-reveal
            className="ft-media relative flex h-[90vh] min-h-[420px] items-center justify-center overflow-hidden rounded-[28px] [background:linear-gradient(150deg,#b7b3e6_0%,#9c98d8_100%)]"
          >
            <button
              aria-label="Play"
              className="ft-play grid h-24 w-24 cursor-pointer place-content-center rounded-full border border-[rgba(255,255,255,0.6)] bg-[rgba(255,255,255,0.18)] text-white backdrop-blur-[4px] transition-[transform,background] duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.06] hover:bg-[rgba(255,255,255,0.28)]"
            >
              <LuPlay size={30} fill="#fff" />
            </button>
          </div>
        </div>
      </div>

      {/* Card viewport — pinned on desktop; chips scrub in one-by-one */}
      <div
        ref={cardViewportRef}
        className="ft-card-viewport relative flex min-h-[100svh] w-full items-center justify-center overflow-visible px-[clamp(20px,5vw,80px)] py-[clamp(32px,5vh,64px)] max-[899px]:min-h-0 max-[899px]:overflow-hidden max-[899px]:py-12"
      >
        {/* central bloom behind the card */}
        <div
          aria-hidden
          className="ft-stage-glow pointer-events-none absolute left-1/2 top-1/2 h-[min(92vw,540px)] w-[min(92vw,540px)] -translate-x-1/2 -translate-y-1/2 [background:radial-gradient(closest-side,rgba(37,99,235,0.32)_0%,rgba(37,99,235,0.1)_42%,transparent_72%)]"
        />

        <div className="relative z-[1] mx-auto w-full max-w-[1180px]">
          {/* Stage: 3-column grid — left chips | centered card | right chips */}
          <div className="ft-stage grid grid-cols-[1fr_auto_1fr] items-center gap-[clamp(16px,3vw,48px)] overflow-visible max-[899px]:grid-cols-1 max-[899px]:gap-8">
            {/* LEFT column: two chips, pushed to top & bottom of the card */}
            <div className="ft-side flex flex-col justify-between gap-[clamp(80px,18vh,200px)] overflow-visible py-[clamp(20px,5vh,60px)] max-[899px]:hidden">
              {LEFT_CHIPS.map((c) => (
                <div key={c.big} className="flex justify-end">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>

            {/* 3D card — perspective wrapper + spin layer + front/back faces */}
            <div className="ft-card-3d mx-auto w-[min(70vw,300px)] [perspective:1400px] [transform-style:preserve-3d] max-[899px]:[perspective:1000px]">
              <div className="ft-card-spin relative aspect-[0.66] w-full [transform-style:preserve-3d] will-change-transform">
                <div className="ft-card absolute inset-0 overflow-hidden rounded-3xl border border-[rgba(160,178,255,0.4)] [background:linear-gradient(150deg,rgba(120,140,255,0.22)_0%,rgba(37,99,235,0.32)_55%,rgba(10,15,76,0.5)_100%)] shadow-[0_40px_90px_-40px_rgba(37,99,235,0.7)] [backface-visibility:hidden] [transform:translateZ(2px)] backdrop-blur-[10px]">
                  <div aria-hidden className="absolute inset-0 [background:radial-gradient(120%_80%_at_30%_0%,rgba(255,255,255,0.18)_0%,transparent_50%)]" />
                  <div className="absolute left-[22px] top-5 font-[var(--font-gotham),sans-serif] text-[13px] font-bold tracking-[0.04em] text-[rgba(255,255,255,0.9)]">
                    Speaking Club
                  </div>
                  <div className="absolute bottom-[22px] left-[22px] font-[var(--font-inter),sans-serif] text-[13px] tracking-[0.18em] text-[rgba(217,228,252,0.85)]">
                    •••• &nbsp;ADULTS
                  </div>
                </div>
                <div
                  aria-hidden
                  className="ft-card-back absolute inset-0 overflow-hidden rounded-3xl border border-[rgba(37,99,235,0.45)] bg-[var(--color-navy-deep)] shadow-[0_40px_90px_-40px_rgba(37,99,235,0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(2px)]"
                >
                  <div aria-hidden className="absolute inset-0 [background:radial-gradient(120%_90%_at_70%_20%,rgba(37,99,235,0.35)_0%,transparent_55%)]" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <span className="font-[var(--font-gotham),sans-serif] text-[11px] font-bold uppercase tracking-[0.22em] text-[rgba(160,178,255,0.55)]">
                      Bridgeway
                    </span>
                    <span className="font-[var(--font-gotham),sans-serif] text-[clamp(18px,2.2vw,22px)] font-bold tracking-[-0.02em] text-[rgba(217,228,252,0.92)]">
                      Speaking Club
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT column: two chips, pushed to top & bottom of the card */}
            <div className="ft-side flex flex-col justify-between gap-[clamp(80px,18vh,200px)] overflow-visible py-[clamp(20px,5vh,60px)] max-[899px]:hidden">
              {RIGHT_CHIPS.map((c) => (
                <div key={c.big} className="flex justify-start">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>

            {/* MOBILE-only: all four chips as a simple 2-col grid under the card */}
            <div className="ft-mobile-chips hidden max-[899px]:grid max-[899px]:grid-cols-2 max-[899px]:gap-3">
              {[...LEFT_CHIPS, ...RIGHT_CHIPS].map((c) => (
                <div key={c.big} className="flex justify-center">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-[clamp(64px,10vh,96px)] max-[899px]:hidden" aria-hidden />
    </section>
  );
}
