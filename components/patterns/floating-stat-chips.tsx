"use client";

import { useRef, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { CountUp } from "@/components/patterns/count-up";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

export type StatChip = { icon: IconType; value: string; label: string };

export type TextChip = { icon: IconType; text: string };

export type FloatPlacement = {
  /** Tailwind position utilities, e.g. `top-[12%] left-[5%]`. */
  placement: string;
  /** Optional rotation utility. */
  rotate?: string;
  /** 0.3 far → 1 near — scales mouse parallax drift. */
  depth: number;
  /** Hide on narrow viewports when chips would crowd the headline. */
  hideMobile?: boolean;
};

/**
 * Kept bespoke (not a thin `pointerParallax` call): the depth→lag mapping
 * here (`0.4 + depth * 0.45`) differs numerically from `pointerParallax`'s
 * (`0.45 + depth * 0.4`), and this function also owns two things
 * `pointerParallax` has no slot for — the staggered entrance
 * (`gsap.from(parallaxEls, ...)`) and the per-chip infinite bounce loop
 * (`bounceEls` timelines). Parity rule: consolidating would change the lag
 * curve and drop the entrance/bounce animations, so the local implementation
 * stays.
 */
function bindFloatingChipMotion(
  layer: HTMLElement,
  hero: HTMLElement,
): (() => void) | undefined {
  const parallaxEls = gsap.utils.toArray<HTMLElement>(
    layer.querySelectorAll("[data-float-parallax]"),
  );
  const bounceEls = gsap.utils.toArray<HTMLElement>(
    layer.querySelectorAll("[data-float-bounce]"),
  );
  if (!parallaxEls.length) return;

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cleanups: (() => void)[] = [];

  if (!reduced) {
    const movers = parallaxEls.map((el) => {
      const depth = Number(el.dataset.depth) || 0.5;
      const lag = 0.4 + depth * 0.45;
      return {
        depth,
        xTo: gsap.quickTo(el, "x", { duration: lag, ease: "power3.out" }),
        yTo: gsap.quickTo(el, "y", { duration: lag, ease: "power3.out" }),
      };
    });

    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      for (const m of movers) {
        m.xTo(nx * 36 * m.depth);
        m.yTo(ny * 28 * m.depth);
      }
    };

    const onLeave = () => {
      for (const m of movers) {
        m.xTo(0);
        m.yTo(0);
      }
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    });

    gsap.from(parallaxEls, {
      autoAlpha: 0,
      scale: 0.9,
      duration: 0.95,
      stagger: 0.09,
      delay: 0.3,
      ease: "back.out(1.35)",
    });

    bounceEls.forEach((el, i) => {
      const amp = 16 + (i % 3) * 7;
      const cycle = 2.6 + i * 0.35;
      const tilt = i % 2 === 0 ? 5 : -5;

      gsap
        .timeline({ repeat: -1, delay: i * 0.45 })
        .to(el, {
          y: -amp,
          rotation: tilt,
          scale: 1.04,
          duration: cycle * 0.36,
          ease: "power2.out",
        })
        .to(el, {
          y: 0,
          rotation: 0,
          scale: 1,
          duration: cycle * 0.64,
          ease: "bounce.out",
        });
    });
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}

function FloatLayers({
  depth,
  children,
  className,
}: {
  depth: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-float-parallax
      data-depth={depth}
      className={["will-change-transform", className].filter(Boolean).join(" ")}
    >
      <div data-float-bounce className="will-change-transform">
        {children}
      </div>
    </div>
  );
}

function ChipPill({
  chip,
  className,
}: {
  chip: TextChip;
  className?: string;
}) {
  const Icon = chip.icon;
  return (
    <div className={className}>
      <Icon className="size-[15px] shrink-0 text-[#7da0ff]" aria-hidden />
      <span>{chip.text}</span>
    </div>
  );
}

/* ============================================================
   FloatingTextChips — same parallax + bounce as FloatingStatChips,
   laid out in a wrapping row or scattered across the hero.
   ============================================================ */

export function FloatingTextChips({
  chips,
  className,
  chipClassName,
  depths,
  placements,
}: {
  chips: TextChip[];
  className?: string;
  chipClassName?: string;
  depths?: number[];
  /** When set, chips scatter across the hero (like FloatingStatChips). */
  placements?: FloatPlacement[];
}) {
  const layerRef = useRef<HTMLDivElement>(null);
  const scatter = Boolean(placements?.length);

  useGSAP(
    () => {
      const layer = layerRef.current;
      if (!layer) return;

      const hero = layer.closest<HTMLElement>(".hero-dark");
      if (!hero) return;

      return bindFloatingChipMotion(layer, hero);
    },
    { scope: layerRef },
  );

  if (scatter) {
    return (
      <div
        ref={layerRef}
        className={[
          "pointer-events-none absolute inset-0 z-[1] overflow-visible",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden
      >
        {chips.map((chip, i) => {
          const pos = placements![i];
          if (!pos) return null;

          return (
            <div
              key={chip.text}
              className={[
                "absolute",
                pos.placement,
                pos.rotate,
                pos.hideMobile && "max-[899px]:hidden",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <FloatLayers depth={pos.depth}>
                <ChipPill chip={chip} className={chipClassName} />
              </FloatLayers>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      ref={layerRef}
      className={["inline-flex flex-wrap gap-2.5", className].filter(Boolean).join(" ")}
    >
      {chips.map((chip, i) => (
        <FloatLayers key={chip.text} depth={depths?.[i] ?? 0.38 + i * 0.1}>
          <ChipPill chip={chip} className={chipClassName} />
        </FloatLayers>
      ))}
    </div>
  );
}

/* ============================================================
   FloatingStatChips — frosted stat pills scattered in a hero.
   Three layers per chip (anchor → parallax → bounce) so CSS
   placement/rotate never fights GSAP transforms. Parallax reads
   pointer on the nearest `.hero-dark` ancestor.
   ============================================================ */

export function FloatingStatChips({
  chips,
  placements,
}: {
  chips: StatChip[];
  placements: FloatPlacement[];
}) {
  const layerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const layer = layerRef.current;
      if (!layer) return;

      const hero = layer.closest<HTMLElement>(".hero-dark");
      if (!hero) return;

      return bindFloatingChipMotion(layer, hero);
    },
    { scope: layerRef },
  );

  return (
    <div
      ref={layerRef}
      className="pointer-events-none absolute inset-0 z-[1] overflow-visible"
      aria-hidden
    >
      {chips.map((chip, i) => {
        const pos = placements[i];
        if (!pos) return null;
        const Icon = chip.icon;

        return (
          <div
            key={chip.label}
            className={[
              "absolute",
              pos.placement,
              pos.rotate,
              pos.hideMobile && "max-[899px]:hidden",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <FloatLayers depth={pos.depth}>
              <div className="ie-stat inline-flex origin-center items-center gap-2 rounded-full border border-[rgba(160,178,255,0.32)] bg-[rgba(217,228,252,0.08)] px-4 py-2 backdrop-blur-sm">
                <Icon className="size-[15px] text-[#7da0ff]" aria-hidden />
                <CountUp
                  value={chip.value}
                  className="font-[family-name:var(--font-gotham)] text-[15px] font-bold text-[#eaeefc]"
                />
                <span className="font-[family-name:var(--font-inter)] text-[12.5px] text-[#9aa0d8]">
                  {chip.label}
                </span>
              </div>
            </FloatLayers>
          </div>
        );
      })}
    </div>
  );
}
