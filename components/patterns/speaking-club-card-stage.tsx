"use client";

import { useRef } from "react";
import type { ComponentType } from "react";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";

registerGsap();

export type SpeakingClubChip = {
  big: string;
  small: string;
  detail: string;
  icon: ComponentType<{ size?: number }>;
  side: "left" | "right";
};

type SpeakingClubCardStageProps = {
  leftChips: SpeakingClubChip[];
  rightChips: SpeakingClubChip[];
  frontTitle: string;
  frontBadge: string;
};

function ChipRow({ big, small, detail, icon: Icon, side }: SpeakingClubChip) {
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

      const chars = gsap.utils.toArray<HTMLElement>(detailEl.querySelectorAll(".scc-detail-char"));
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
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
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
    <span className="scc-conn flex shrink-0 items-center max-[899px]:hidden" aria-hidden>
      {left ? (
        <>
          <span className="scc-line h-px w-[clamp(36px,7vw,96px)] border-t border-dashed border-[rgba(160,178,255,0.55)]" />
          <span
            ref={nodeRef}
            className="scc-node ml-2 block h-[9px] w-[9px] rounded-full bg-[#7d8fd6] shadow-[0_0_12px_2px_rgba(125,143,214,0.6)] will-change-transform"
          />
        </>
      ) : (
        <>
          <span
            ref={nodeRef}
            className="scc-node mr-2 block h-[9px] w-[9px] rounded-full bg-[#7d8fd6] shadow-[0_0_12px_2px_rgba(125,143,214,0.6)] will-change-transform"
          />
          <span className="scc-line h-px w-[clamp(36px,7vw,96px)] border-t border-dashed border-[rgba(160,178,255,0.55)]" />
        </>
      )}
    </span>
  );

  return (
    <div
      ref={rowRef}
      data-side={side}
      className={`scc-chip-row flex items-center overflow-visible max-[899px]:justify-center ${left ? "" : "flex-row-reverse"}`}
    >
      <span
        ref={chipRef}
        tabIndex={0}
        className={`scc-chip relative z-[1] inline-flex max-w-[220px] cursor-pointer items-start gap-3 rounded-xl border border-[rgba(120,140,255,0.45)] bg-[rgba(217,228,252,0.06)] px-[18px] py-2.5 backdrop-blur-[6px] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(160,178,255,0.55)] ${left ? "" : "flex-row-reverse text-right"}`}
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
            className={`scc-chip-detail overflow-hidden text-[13px] leading-[1.58] text-[#c5d4f5] ${left ? "text-left" : "text-right"}`}
          >
            {detail.split("").map((char, i) => (
              <span key={i} className="scc-detail-char inline-block whitespace-pre">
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

export function SpeakingClubCardStage({
  leftChips,
  rightChips,
  frontTitle,
  frontBadge,
}: SpeakingClubCardStageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const viewport = viewportRef.current;
      const glow = glowRef.current;
      const spin = spinRef.current;
      if (!root || !viewport || !spin) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>(".scc-side .scc-chip-row", root);
        const sides = rows.map((r) => (r.dataset.side === "right" ? "right" : "left"));
        const lines = rows.map((r) => r.querySelector<HTMLElement>(".scc-line"));
        const nodes = rows.map((r) => r.querySelector<HTMLElement>(".scc-node"));
        const chips = rows.map((r) => r.querySelector<HTMLElement>(".scc-chip"));

        gsap.set(spin, {
          autoAlpha: 0,
          scale: 0.86,
          rotation: -8,
          rotationX: 0,
          rotationY: 0,
          transformOrigin: "50% 50%",
        });
        if (glow) gsap.set(glow, { autoAlpha: 0, scale: 0.7 });
        lines.forEach((ln) => ln && gsap.set(ln, { scaleX: 0 }));
        nodes.forEach((n) => n && gsap.set(n, { scale: 0, autoAlpha: 0 }));
        rows.forEach((_, i) => {
          const chip = chips[i];
          if (!chip) return;
          gsap.set(chip, { autoAlpha: 0, x: sides[i] === "right" ? 48 : -48 });
        });

        if (!rows.length) return;

        const nodePulse: gsap.core.Tween[] = [];
        let floatTween: gsap.core.Tween | null = null;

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

        const stopFloat = () => {
          floatTween?.kill();
          floatTween = null;
          gsap.set(spin, { clearProps: "y" });
        };

        const startFloat = () => {
          if (floatTween) return;
          floatTween = gsap.to(spin, {
            y: "+=14",
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        };

        const CARD_IN = 0.08;
        const CARD_SPIN_START = 0.1;
        const CARD_SPIN = 0.36;
        const CHIP_START = CARD_SPIN_START + CARD_SPIN + 0.04;
        const CHIP_END = 0.9;
        const CHIP_HOLD = 0.95;
        const chipStep = (CHIP_END - CHIP_START) / rows.length;

        const pinTl = gsap.timeline({
          scrollTrigger: {
            trigger: viewport,
            start: "top top",
            end: "+=5400",
            pin: viewport,
            pinReparent: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p =
                (self.animation as gsap.core.Timeline | undefined)?.progress() ?? self.progress;
              viewport.dataset.pinProgress = String(p);
              if (p >= CHIP_HOLD) {
                startNodePulse();
                startFloat();
              } else {
                stopNodePulse();
                stopFloat();
              }
            },
            onLeave: () => startFloat(),
            onEnterBack: () => stopFloat(),
          },
        });

        if (glow) {
          pinTl.to(glow, { autoAlpha: 1, scale: 1, ease: "none", duration: CARD_IN }, 0);
        }
        pinTl.to(
          spin,
          { autoAlpha: 1, scale: 1, rotation: -8, ease: "none", duration: CARD_IN },
          0.02,
        );
        pinTl.to(spin, { rotationY: "+=360", ease: "none", duration: CARD_SPIN }, CARD_SPIN_START);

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

        if (glow) {
          gsap.to(glow, {
            scale: 1.14,
            autoAlpha: 0.62,
            duration: 4.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.6,
          });
        }

        const rotXTo = gsap.quickTo(spin, "rotationX", { duration: 0.65, ease: "power3.out" });
        const rotZTo = gsap.quickTo(spin, "rotation", { duration: 0.65, ease: "power3.out" });

        const onCardMove = (e: PointerEvent) => {
          const p = parseFloat(viewport.dataset.pinProgress ?? "0");
          if (p < 0.5) return;
          const r = spin.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          rotZTo(-8 + dx * 4);
          rotXTo(-dy * 10);
        };
        const onCardLeave = () => {
          rotXTo(0);
          rotZTo(-8);
        };

        viewport.addEventListener("pointermove", onCardMove);
        viewport.addEventListener("pointerleave", onCardLeave);

        return () => {
          stopNodePulse();
          stopFloat();
          viewport.removeEventListener("pointermove", onCardMove);
          viewport.removeEventListener("pointerleave", onCardLeave);
        };
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const mobileRows = gsap.utils.toArray<HTMLElement>(".scc-mobile .scc-chip-row", root);
        const mobileChips = mobileRows.map((r) => r.querySelector<HTMLElement>(".scc-chip"));

        gsap.set(spin, { autoAlpha: 0, scale: 0.92, rotation: -6, rotationX: 0, rotationY: 0 });
        if (glow) gsap.set(glow, { autoAlpha: 0, scale: 0.85 });
        gsap.set(mobileChips.filter(Boolean), { autoAlpha: 0, y: 20 });

        const mobileTl = gsap.timeline({
          scrollTrigger: { trigger: viewport, start: "top 75%", once: true },
          defaults: { ease: M.easeOut },
        });

        if (glow) mobileTl.to(glow, { autoAlpha: 1, scale: 1, duration: 0.9 }, 0);
        mobileTl.to(spin, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.85 }, 0.08);
        mobileTl.to(
          mobileChips.filter(Boolean),
          { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.55 },
          0.35,
        );
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(spin, { autoAlpha: 1, scale: 1, rotation: -8, rotationX: 0, rotationY: 0 });
        if (glow) gsap.set(glow, { autoAlpha: 1, scale: 1 });
        root.querySelectorAll(".scc-line").forEach((ln) => gsap.set(ln, { scaleX: 1 }));
        root.querySelectorAll(".scc-node").forEach((n) => gsap.set(n, { scale: 1, autoAlpha: 1 }));
        root.querySelectorAll(".scc-side .scc-chip").forEach((c) => gsap.set(c, { autoAlpha: 1, x: 0 }));
      });

      mm.add("(max-width: 899px) and (prefers-reduced-motion: reduce)", () => {
        gsap.set(spin, { autoAlpha: 1, scale: 1, rotation: -6, rotationX: 0, rotationY: 0 });
        if (glow) gsap.set(glow, { autoAlpha: 1, scale: 1 });
        root.querySelectorAll(".scc-mobile .scc-chip").forEach((c) => gsap.set(c, { autoAlpha: 1, y: 0 }));
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="scc-root relative w-full">
      <div
        ref={viewportRef}
        className="scc-viewport relative flex min-h-[100svh] w-full items-center justify-center px-[clamp(20px,5vw,80px)] py-[clamp(32px,5vh,64px)] max-[899px]:min-h-0 max-[899px]:py-12"
      >
        <div
          ref={glowRef}
          aria-hidden
          className="scc-glow pointer-events-none absolute left-1/2 top-1/2 h-[min(92vw,540px)] w-[min(92vw,540px)] -translate-x-1/2 -translate-y-1/2 [background:radial-gradient(closest-side,rgba(37,99,235,0.32)_0%,rgba(37,99,235,0.1)_42%,transparent_72%)]"
        />

        <div className="relative z-[1] mx-auto w-full max-w-[1180px]">
          <div className="scc-stage grid grid-cols-[1fr_auto_1fr] items-center gap-[clamp(16px,3vw,48px)] max-[899px]:grid-cols-1 max-[899px]:gap-8">
            <div className="scc-side flex flex-col justify-between gap-[clamp(80px,18vh,200px)] py-[clamp(20px,5vh,60px)] max-[899px]:hidden">
              {leftChips.map((c) => (
                <div key={c.big} className="flex justify-end">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>

            <div className="scc-card-3d mx-auto w-[min(70vw,300px)] [perspective:1400px] [transform-style:preserve-3d] max-[899px]:[perspective:1000px]">
              <div
                ref={spinRef}
                className="scc-spin relative aspect-[0.66] w-full opacity-0 [transform-style:preserve-3d] will-change-transform"
              >
                <div className="scc-face absolute inset-0 overflow-hidden rounded-3xl border border-[rgba(160,178,255,0.4)] [background:linear-gradient(150deg,rgba(120,140,255,0.22)_0%,rgba(37,99,235,0.32)_55%,rgba(10,15,76,0.5)_100%)] shadow-[0_40px_90px_-40px_rgba(37,99,235,0.7)] [backface-visibility:hidden] [transform:translateZ(2px)] backdrop-blur-[10px]">
                  <div aria-hidden className="absolute inset-0 [background:radial-gradient(120%_80%_at_30%_0%,rgba(255,255,255,0.18)_0%,transparent_50%)]" />
                  <div className="absolute left-[22px] top-5 font-[var(--font-gotham),sans-serif] text-[13px] font-bold tracking-[0.04em] text-[rgba(255,255,255,0.9)]">
                    {frontTitle}
                  </div>
                  <div className="absolute bottom-[22px] left-[22px] font-[var(--font-inter),sans-serif] text-[13px] tracking-[0.18em] text-[rgba(217,228,252,0.85)]">
                    •••• &nbsp;{frontBadge}
                  </div>
                </div>
                <div
                  aria-hidden
                  className="scc-back absolute inset-0 overflow-hidden rounded-3xl border border-[rgba(37,99,235,0.45)] bg-[var(--color-navy-deep)] shadow-[0_40px_90px_-40px_rgba(37,99,235,0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(2px)]"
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

            <div className="scc-side flex flex-col justify-between gap-[clamp(80px,18vh,200px)] py-[clamp(20px,5vh,60px)] max-[899px]:hidden">
              {rightChips.map((c) => (
                <div key={c.big} className="flex justify-start">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>

            <div className="scc-mobile hidden max-[899px]:grid max-[899px]:grid-cols-2 max-[899px]:gap-3">
              {[...leftChips, ...rightChips].map((c) => (
                <div key={`m-${c.big}`} className="flex justify-center">
                  <ChipRow {...c} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="h-[clamp(64px,10vh,96px)] max-[899px]:hidden" aria-hidden />
    </div>
  );
}
