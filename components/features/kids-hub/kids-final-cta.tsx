"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/core/button";
import { MagneticButton } from "@/components/core/magnetic-button";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { KidsMoon } from "@/components/features/kids-shared/kids-moon";
import {
  KidComet,
  KidSatellite,
  KidsStarShineStyles,
  MissionBadge,
  SparkleDoodle,
  SpaceStarfield,
} from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

export function KidsFinalCta() {
  const root = useScrollReveal<HTMLElement>();
  const sceneRef = useRef<HTMLDivElement>(null);
  const moonWrapRef = useRef<HTMLDivElement>(null);
  const rocketRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const moon = moonWrapRef.current;
      const rocket = rocketRef.current;
      const path = pathRef.current;

      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 0.55,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sceneRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }

      if (moon) {
        gsap.to(moon, {
          y: -14,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (rocket) {
        gsap.to(rocket, {
          y: -10,
          x: 6,
          rotation: -6,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    },
    { scope: sceneRef },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#070f24_0%,#0c1f4a_22%,#1e3a8a_52%,#2563eb_78%,#3b82f6_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <KidsStarShineStyles />

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_70%_at_50%_0%,rgba(219,234,254,0.22)_0%,transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-[10%] bottom-0 h-[55%] w-[60%] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.28)_0%,transparent_68%)] blur-3xl"
        aria-hidden
      />

      <SpaceStarfield density={1.5} sparkles palette="blue" shine className="opacity-70" />

      <PageRail className="relative z-[1] grid grid-cols-1 items-center gap-[clamp(40px,6vw,72px)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(280px,440px)] min-[900px]:gap-14">
        <div data-reveal className="relative min-w-0 text-center min-[900px]:text-left">
          <div className="mb-5 flex justify-center min-[900px]:justify-start">
            <MissionBadge>Ready to launch?</MissionBadge>
          </div>

          <HedCursorEntry
            as="h2"
            tone="dark"
            lead="Give your child a stronger start in "
            accent="English."
            size="clamp(30px, 4.6vw, 54px)"
            style={{ lineHeight: 1.08, letterSpacing: "-0.03em", textWrap: "balance" }}
            onComplete={() => setSubPlay(true)}
          />

          <div className="mx-auto mt-6 max-w-[520px] min-[900px]:mx-0">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.2}
              baseRotation={2}
              blurStrength={3}
              size="clamp(16px, 1.7vw, 19px)"
              color="#dbeafe"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62] text-center min-[900px]:!text-left"
            >
              Clearer structure, better group fit, a course that feels properly built from the
              start.
            </ScrollReveal>
          </div>

          <div className="mt-[clamp(32px,4vw,44px)] flex flex-wrap items-center justify-center gap-3.5 min-[900px]:justify-start">
            <MagneticButton variant="primary" strength={0.45}>
              Get Started
            </MagneticButton>
            <Button variant="ghost" dark>
              Talk to Us
            </Button>
          </div>
        </div>

        <div
          ref={sceneRef}
          data-reveal
          className="relative mx-auto aspect-square w-full max-w-[min(100%,440px)] min-[900px]:max-w-none"
          aria-hidden
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 440 440"
            fill="none"
          >
            <path
              ref={pathRef}
              d="M36 372 C 120 340, 180 260, 248 188 S 320 108, 328 92"
              stroke="#fde047"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="8 10"
              opacity="0"
            />
          </svg>

          <KidComet className="pointer-events-none absolute left-[4%] top-[18%] h-10 w-20 rotate-[-12deg] text-[#93c5fd]/55" />
          <KidSatellite className="pointer-events-none absolute right-[6%] top-[28%] h-9 w-12 rotate-[18deg] text-white/35" />

          <div
            ref={rocketRef}
            className="absolute bottom-[14%] left-[2%] z-[2] w-[clamp(100px,28%,148px)] will-change-transform"
          >
            <Image
              src="/rocket_no-bg.png"
              alt=""
              width={296}
              height={640}
              sizes="148px"
              className="h-auto w-full -rotate-[28deg] drop-shadow-[0_16px_32px_rgba(37,99,235,0.45)]"
            />
          </div>

          <div
            ref={moonWrapRef}
            className="absolute right-[-2%] top-[2%] z-[3] w-[min(78%,340px)] will-change-transform min-[900px]:right-[-6%]"
          >
            <SparkleDoodle className="pointer-events-none absolute -left-[6%] top-[12%] z-[4] text-[#fde047] opacity-90" />
            <SparkleDoodle className="pointer-events-none absolute -right-[2%] bottom-[18%] z-[4] size-5 rotate-[24deg] text-[#bfdbfe] opacity-80" />

            <span className="pointer-events-none absolute left-1/2 top-[-4%] z-[5] -translate-x-1/2 rotate-[-3deg] whitespace-nowrap rounded-full border-2 border-[#fde047]/45 bg-[#fde047]/15 px-4 py-1.5 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#fef9c3] shadow-[0_8px_24px_-8px_rgba(253,224,71,0.45)] backdrop-blur-sm">
              Your destination
            </span>

            <KidsMoon variant="hero" priority sizes="(max-width: 899px) 72vw, 340px" />
          </div>
        </div>
      </PageRail>

      <p
        data-reveal
        className="relative z-[1] mt-[clamp(36px,5vw,56px)] text-center font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] text-[#bfdbfe]/85"
      >
        8-week course • groups of 5–8 • 2990 MDL • 14-day refund policy
      </p>
    </section>
  );
}
