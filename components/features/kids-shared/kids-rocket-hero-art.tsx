"use client";

import Image from "next/image";
import type { RefObject, ReactNode } from "react";
import { registerGsap, gsap, useGSAP, M, MQ } from "@/lib/motion";

registerGsap();

const DECOR_STARS = [
  "left-[8%] top-[14%]",
  "right-[10%] top-[22%]",
  "left-[18%] bottom-[28%]",
  "right-[14%] top-[48%]",
] as const;

const REVEAL_STARS: { pos: string; ox: number; oy: number; large?: boolean }[] = [
  { pos: "left-[calc(50%-98px)] top-[calc(50%-128px)]", ox: -34, oy: -28 },
  { pos: "left-[calc(50%+82px)] top-[calc(50%-108px)]", ox: 38, oy: -24, large: true },
  { pos: "left-[calc(50%-72px)] top-[calc(50%+42px)]", ox: -26, oy: 30 },
  { pos: "left-[calc(50%+68px)] top-[calc(50%+58px)]", ox: 32, oy: 26 },
  { pos: "left-[calc(50%-118px)] top-[calc(50%-12px)]", ox: -42, oy: 8 },
  { pos: "left-[calc(50%+104px)] top-[calc(50%+8px)]", ox: 44, oy: -6, large: true },
  { pos: "left-[calc(50%-18px)] top-[calc(50%-148px)]", ox: -6, oy: -38 },
  { pos: "left-[calc(50%+12px)] top-[calc(50%+118px)]", ox: 10, oy: 36 },
];

function bindRocketCursorParallax(hero: HTMLElement, el: HTMLElement, depth: number): () => void {
  const lag = 0.45 + depth * 0.4;
  const xTo = gsap.quickTo(el, "x", { duration: lag, ease: M.easeOut });
  const yTo = gsap.quickTo(el, "y", { duration: lag, ease: M.easeOut });
  const rTo = gsap.quickTo(el, "rotation", { duration: lag * 1.15, ease: M.easeOut });

  const onMove = (e: PointerEvent) => {
    const r = hero.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    xTo(nx * 44 * depth);
    yTo(ny * 34 * depth);
    rTo(nx * 2.2);
  };
  const onLeave = () => {
    xTo(0);
    yTo(0);
    rTo(0);
  };

  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  return () => {
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };
}

function playRocketIntro(root: HTMLElement, reduced: boolean, onComplete: () => void): () => void {
  const rocketParallax = root.querySelector<HTMLElement>("[data-rocket-parallax]");
  const halo = root.querySelector<HTMLElement>(".kids-halo");
  const exhaust = root.querySelector<HTMLElement>("[data-exhaust]");
  const revealStars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-reveal-star]"));

  if (!rocketParallax) {
    onComplete();
    return () => {};
  }

  gsap.set(rocketParallax, { autoAlpha: 0, scale: 0.76, y: 28, transformOrigin: "50% 62%" });
  if (halo) gsap.set(halo, { autoAlpha: 0, scale: 0.5 });
  if (exhaust) gsap.set(exhaust, { autoAlpha: 0 });

  if (reduced) {
    const tl = gsap.timeline({ onComplete });
    tl.to(rocketParallax, { autoAlpha: 1, scale: 1, y: 0, duration: M.durFast, ease: M.ease });
    if (halo) tl.to(halo, { autoAlpha: 1, scale: 1, duration: M.durFast, ease: M.ease }, 0);
    return () => tl.kill();
  }

  revealStars.forEach((star, i) => {
    const cfg = REVEAL_STARS[i];
    gsap.set(star, { x: cfg?.ox ?? 24, y: cfg?.oy ?? 20, autoAlpha: 0, scale: 0.3 });
  });

  const tl = gsap.timeline({ onComplete });
  tl.to(revealStars, { x: 0, y: 0, autoAlpha: 1, scale: 1, duration: 0.95, stagger: 0.045, ease: M.ease }, 0.12);
  tl.to(revealStars, { x: (i) => (i % 2 === 0 ? -10 : 10), y: (i) => (i % 3 === 0 ? -8 : 8), scale: 1.4, duration: 0.42, stagger: 0.04, ease: "power2.inOut" }, 0.82);
  tl.to(revealStars, { x: 0, y: 0, scale: 1.15, duration: 0.32, stagger: 0.03, ease: "power2.inOut" }, 1.18);
  tl.to(revealStars, { x: (i) => (REVEAL_STARS[i]?.ox ?? 20) * 0.65, y: (i) => (REVEAL_STARS[i]?.oy ?? 18) * 0.65, autoAlpha: 0.15, scale: 0.45, duration: 0.5, stagger: 0.02, ease: M.ease }, 1.38);
  tl.to(rocketParallax, { autoAlpha: 1, scale: 1, y: 0, duration: M.durSlow, ease: M.ease }, 1.42);
  if (halo) tl.to(halo, { autoAlpha: 1, scale: 1, duration: M.durSlow, ease: M.ease }, 1.42);
  if (exhaust) tl.to(exhaust, { autoAlpha: 0.65, duration: 0.75, ease: M.ease }, 1.58);
  return () => tl.kill();
}

function startRocketIdle(root: HTMLElement, hero: HTMLElement | null, cleanups: (() => void)[], mobile: boolean) {
  const rocketParallax = root.querySelector<HTMLElement>("[data-rocket-parallax]");
  const rocket = root.querySelector<HTMLElement>("[data-rocket]");
  const exhaust = root.querySelector<HTMLElement>("[data-exhaust]");
  const stars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-star]"));

  if (hero && rocketParallax) {
    cleanups.push(bindRocketCursorParallax(hero, rocketParallax, mobile ? 0.5 : 0.95));
  }
  if (rocket) {
    gsap.to(rocket, { y: mobile ? -5 : -10, rotation: mobile ? 0.6 : 1.2, duration: mobile ? 3.5 : 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
  }
  if (exhaust && !mobile) {
    gsap.to(exhaust, { autoAlpha: 0.35, scale: 1.08, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 50%" });
  }
  stars.forEach((star, i) => {
    gsap.set(star, { autoAlpha: 0.85 });
    gsap.to(star, { autoAlpha: 0.25, duration: 1.6 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.5 });
  });
}

export function useKidsRocketHeroMotion(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const root = scope.current;
    if (!root) return;

    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = root.closest<HTMLElement>(".hero-dark");
    const mm = gsap.matchMedia();
    const cleanups: (() => void)[] = [];

    // Raw matchMedia kept: branches are registered lazily inside the intro's
    // onComplete (useMotionMedia registers eagerly), and the second branch is
    // mobile+motion — no slot in {desktop, static}. MQ.desktop replaces the
    // first query (same clauses, AND order irrelevant); mobile+motion has no
    // MQ constant.
    const killIntro = playRocketIntro(root, reduced, () => {
      if (reduced) return;
      mm.add(MQ.desktop, () => {
        startRocketIdle(root, hero, cleanups, false);
      });
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 899px)", () => {
        startRocketIdle(root, hero, cleanups, true);
      });
    });

    return () => {
      killIntro();
      for (const fn of cleanups) fn();
      mm.revert();
    };
  }, { scope });
}

export function KidsRocketHeroArt({
  alt,
  optionalCompanion,
}: {
  alt: string;
  optionalCompanion?: ReactNode;
}) {
  return (
    <div className="relative flex min-h-[clamp(380px,52vw,640px)] items-center justify-center max-[899px]:order-last">
      <div className="kids-reveal-stars" aria-hidden>
        {REVEAL_STARS.map((star) => (
          <span
            key={star.pos}
            data-reveal-star
            className={["kids-reveal-star absolute", star.pos, star.large && "kids-reveal-star--lg"].filter(Boolean).join(" ")}
          />
        ))}
      </div>
      {DECOR_STARS.map((pos) => (
        <span key={pos} data-star className={`kids-star absolute ${pos}`} aria-hidden />
      ))}
      <div className="kids-halo" aria-hidden />
      {optionalCompanion}
      <div data-rocket-parallax className="kids-rocket-parallax will-change-transform">
        <div data-rocket className="kids-rocket-stage">
          <div data-exhaust className="kids-exhaust" aria-hidden />
          <div className="kids-rocket-clip">
            <Image
              src="/rocket_kid.png"
              alt={alt}
              width={659}
              height={812}
              priority
              sizes="(max-width: 899px) 72vw, 42vw"
              className="kids-rocket-img"
            />
          </div>
          <div className="kids-rocket-base" aria-hidden />
        </div>
      </div>

      <style>{`
        .kids-star { width: 3px; height: 3px; border-radius: 50%; background: #cdd8ff; box-shadow: 0 0 6px 1px rgba(160,178,255,0.8); z-index: 0; pointer-events: none; }
        .kids-reveal-stars { position: absolute; inset: 0; z-index: 3; pointer-events: none; }
        .kids-reveal-star { width: 4px; height: 4px; margin: -2px 0 0 -2px; border-radius: 50%; background: #eef2ff; box-shadow: 0 0 12px 3px rgba(180,196,255,0.95), 0 0 4px 1px rgba(255,255,255,0.8); will-change: transform, opacity; }
        .kids-reveal-star--lg { width: 5px; height: 5px; margin: -2.5px 0 0 -2.5px; }
        .kids-halo {
          position: absolute; top: 50%; left: 50%;
          width: clamp(340px, 44vw, 640px); height: clamp(340px, 44vw, 640px);
          margin: calc(-1 * clamp(170px, 22vw, 320px)) 0 0 calc(-1 * clamp(170px, 22vw, 320px));
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(191,219,254,0.38) 36%, rgba(96,165,250,0.12) 56%, rgba(37,99,235,0) 72%);
          pointer-events: none;
        }
        .kids-rocket-parallax { position: relative; z-index: 2; }
        .kids-rocket-stage { position: relative; width: min(100%, clamp(300px, 42vw, 540px)); }
        .kids-rocket-clip {
          position: relative; overflow: hidden; height: clamp(360px, 50vw, 600px);
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%);
        }
        .kids-rocket-img { display: block; width: 100%; height: 108%; object-fit: cover; object-position: top center; }
        .kids-rocket-base {
          position: absolute; left: 50%; bottom: -4px; width: 72%; height: clamp(48px, 8vw, 88px); margin-left: -36%;
          background: radial-gradient(ellipse 100% 100% at 50% 0%, rgba(125,160,255,0.35) 0%, rgba(37,99,235,0.18) 38%, rgba(0,5,62,0) 72%);
          filter: blur(14px); pointer-events: none;
        }
        .kids-exhaust {
          position: absolute; left: 50%; bottom: 18%; width: 34%; height: 22%; margin-left: -17%; border-radius: 50%;
          background: radial-gradient(ellipse at center, rgba(125,160,255,0.32) 0%, rgba(37,99,235,0.12) 55%, rgba(37,99,235,0) 72%);
          filter: blur(12px); pointer-events: none;
        }
        @media (max-width: 899px) {
          .kids-rocket-stage { width: min(100%, clamp(280px, 72vw, 400px)); }
          .kids-rocket-clip { height: clamp(340px, 68vw, 480px); }
        }
      `}</style>
    </div>
  );
}
