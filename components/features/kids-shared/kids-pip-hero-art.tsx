"use client";

import Image from "next/image";
import { useRef, type RefObject } from "react";
import { SparkleDoodle } from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, M, MQ } from "@/lib/motion";

registerGsap();

function bindCursorParallax(hero: HTMLElement, el: HTMLElement, depth: number): () => void {
  const lag = 0.45 + depth * 0.4;
  const xTo = gsap.quickTo(el, "x", { duration: lag, ease: M.easeOut });
  const yTo = gsap.quickTo(el, "y", { duration: lag, ease: M.easeOut });
  const rTo = gsap.quickTo(el, "rotation", { duration: lag * 1.15, ease: M.easeOut });

  const onMove = (e: PointerEvent) => {
    const r = hero.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    xTo(nx * 36 * depth);
    yTo(ny * 28 * depth);
    rTo(nx * 1.8);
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

export function useKidsPipHeroMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const hero = root.closest<HTMLElement>(".hero-dark");
      const parallax = root.querySelector<HTMLElement>("[data-pip-parallax]");
      const beacon = root.querySelector<HTMLElement>("[data-pip-beacon]");
      const halo = root.querySelector<HTMLElement>(".kip-halo");
      const cleanups: (() => void)[] = [];
      const mm = gsap.matchMedia();

      if (parallax) {
        if (reduced) {
          gsap.set(parallax, { autoAlpha: 1, scale: 1, y: 0 });
        } else {
          gsap.fromTo(
            parallax,
            { autoAlpha: 0, scale: 0.82, y: 24 },
            { autoAlpha: 1, scale: 1, y: 0, duration: M.durSlow, ease: M.ease, delay: 0.4 },
          );
        }
      }

      if (halo) {
        gsap.set(halo, { autoAlpha: reduced ? 1 : 0, scale: reduced ? 1 : 0.6 });
        if (!reduced) {
          gsap.to(halo, { autoAlpha: 1, scale: 1, duration: M.durSlow, ease: M.ease, delay: 0.55 });
        }
      }

      if (beacon && !reduced) {
        gsap.fromTo(
          beacon,
          { autoAlpha: 0, scale: 0.4 },
          { autoAlpha: 1, scale: 1, duration: 0.9, ease: "back.out(2)", delay: 0.85 },
        );
        gsap.to(beacon, {
          scale: 1.15,
          autoAlpha: 0.75,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.2,
        });
      }

      // Raw matchMedia kept: single width-independent motion-only branch
      // (idle float + cursor parallax run on mobile too) — useMotionMedia's
      // desktop branch is width-gated.
      mm.add(MQ.motionOk, () => {
        if (hero && parallax) {
          cleanups.push(bindCursorParallax(hero, parallax, 0.85));
        }
        if (parallax) {
          gsap.to(parallax, {
            y: -8,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1,
          });
        }
      });

      return () => {
        for (const fn of cleanups) fn();
        mm.revert();
      };
    },
    { scope },
  );
}

export function KidsPipHeroArt() {
  const artRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={artRef}
      className="kip-hero-art relative flex h-full min-h-[clamp(360px,52vw,600px)] w-full items-center justify-center overflow-visible"
    >
      <div className="kip-halo pointer-events-none absolute left-1/2 top-1/2 h-[clamp(280px,38vw,480px)] w-[clamp(280px,38vw,480px)] -translate-x-1/2 -translate-y-1/2 rounded-full [background:radial-gradient(circle,rgba(255,255,255,0.32)_0%,rgba(191,219,254,0.38)_36%,rgba(96,165,250,0.12)_56%,rgba(37,99,235,0)_72%)]" aria-hidden />

      <span
        data-pip-beacon
        className="pointer-events-none absolute left-[58%] top-[18%] z-[3] block size-[clamp(28px,4vw,44px)] -translate-x-1/2 will-change-transform"
        aria-hidden
      >
        <span className="absolute inset-0 rounded-full bg-[#fde047] shadow-[0_0_32px_12px_rgba(253,224,71,0.75),0_0_64px_24px_rgba(251,191,36,0.45)]" />
        <span className="absolute inset-[22%] rounded-full bg-white/90" />
        <SparkleDoodle className="absolute -right-3 -top-3 size-5 text-[#fde047]" />
      </span>

      <div data-pip-parallax className="relative z-[2] will-change-transform">
        <Image
          src="/small-astronaut.png"
          alt="Pip on a solo learning route, guided by a single bright star for one-to-one English lessons"
          width={320}
          height={420}
          priority
          loading="eager"
          sizes="(max-width: 899px) 68vw, min(42vw, 360px)"
          className="h-[min(58vh,520px)] w-auto max-w-[min(100%,360px)] object-contain drop-shadow-[0_28px_56px_rgba(30,64,175,0.38)] max-[899px]:h-[min(50vh,440px)]"
          style={{ width: "auto" }}
        />
      </div>
    </div>
  );
}
