"use client";

import { type RefObject, useRef } from "react";
import {
  KidComet,
  KidSatellite,
  OrbitRing,
  PlayfulStar,
  SparkleDoodle,
} from "@/components/kids/kids-space-decor";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

const SCROLL_STARS = [
  {
    className:
      "right-[6%] top-[8%] w-[clamp(36px,5vw,58px)] text-[#bfdbfe] max-[899px]:right-[2%]",
    from: { y: 52, rotation: -14, opacity: 0.35 },
    to: { y: -104, rotation: 28, opacity: 0.72 },
    scrub: 1.15,
  },
  {
    className: "left-[4%] top-[18%] w-[clamp(28px,4vw,46px)] text-[#93c5fd]",
    from: { y: 64, rotation: 10, opacity: 0.3 },
    to: { y: -88, rotation: -24, opacity: 0.58 },
    scrub: 0.9,
  },
  {
    className:
      "right-[18%] top-[58%] w-[clamp(24px,3.5vw,40px)] text-[#dbeafe] max-[899px]:hidden",
    from: { y: 40, rotation: 8, opacity: 0.28 },
    to: { y: -72, rotation: -18, opacity: 0.52 },
    scrub: 1.35,
  },
  {
    className: "left-[10%] top-[68%] w-[clamp(32px,4.5vw,50px)] text-[#60a5fa]",
    from: { y: 72, rotation: -10, opacity: 0.32 },
    to: { y: -64, rotation: 20, opacity: 0.6 },
    scrub: 1.05,
  },
  {
    className:
      "left-[44%] top-[4%] w-[clamp(20px,3vw,34px)] text-[#93c5fd] max-[899px]:left-[78%]",
    from: { y: 28, rotation: 16, opacity: 0.25 },
    to: { y: -48, rotation: -10, opacity: 0.48 },
    scrub: 0.85,
  },
  {
    className:
      "right-[32%] top-[82%] w-[clamp(26px,3.5vw,42px)] text-[#bfdbfe] max-[899px]:hidden",
    from: { y: 56, rotation: -6, opacity: 0.3 },
    to: { y: -56, rotation: 22, opacity: 0.55 },
    scrub: 1.25,
  },
  {
    className: "left-[28%] top-[42%] w-[clamp(18px,2.5vw,30px)] text-[#dbeafe]",
    from: { y: 36, rotation: 12, opacity: 0.22 },
    to: { y: -40, rotation: -14, opacity: 0.44 },
    scrub: 1.4,
  },
] as const;

export function KidsPlatformBackdrop({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const starRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cometRef = useRef<HTMLDivElement>(null);
  const satelliteRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const sparkleARef = useRef<HTMLDivElement>(null);
  const sparkleBRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const scroll = {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        invalidateOnRefresh: true,
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        SCROLL_STARS.forEach((star, i) => {
          const el = starRefs.current[i];
          if (!el) return;
          gsap.set(el, {
            y: star.to.y * 0.35,
            rotation: star.to.rotation * 0.5,
            opacity: (star.from.opacity + star.to.opacity) / 2,
          });
        });
        gsap.set(cometRef.current, { xPercent: 12, y: "28%", opacity: 0.45 });
        gsap.set(satelliteRef.current, { xPercent: -8, y: "62%", opacity: 0.4 });
        gsap.set(ringRef.current, { scale: 1, rotation: 12, opacity: 0.35 });
        gsap.set(sparkleARef.current, { y: -16, rotation: 8, opacity: 0.5 });
        gsap.set(sparkleBRef.current, { y: -12, rotation: -10, opacity: 0.42 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const twinkleTweens: gsap.core.Tween[] = [];

        SCROLL_STARS.forEach((star, i) => {
          const el = starRefs.current[i];
          if (!el) return;
          gsap.fromTo(el, star.from, {
            ...star.to,
            ease: "none",
            scrollTrigger: { ...scroll, scrub: star.scrub },
          });
        });

        if (cometRef.current) {
          gsap.fromTo(
            cometRef.current,
            { xPercent: -20, y: "34%", rotation: -8, opacity: 0.22 },
            {
              xPercent: 28,
              y: "18%",
              rotation: 6,
              opacity: 0.55,
              ease: "none",
              scrollTrigger: { ...scroll, scrub: 1.1 },
            },
          );
        }

        if (satelliteRef.current) {
          gsap.fromTo(
            satelliteRef.current,
            { xPercent: 24, y: "72%", rotation: 10, opacity: 0.18 },
            {
              xPercent: -14,
              y: "52%",
              rotation: -12,
              opacity: 0.48,
              ease: "none",
              scrollTrigger: { ...scroll, scrub: 0.95 },
            },
          );
        }

        if (ringRef.current) {
          gsap.fromTo(
            ringRef.current,
            { scale: 0.78, rotation: -22, opacity: 0.18 },
            {
              scale: 1.14,
              rotation: 18,
              opacity: 0.42,
              ease: "none",
              scrollTrigger: { ...scroll, scrub: 1.2 },
            },
          );
          twinkleTweens.push(
            gsap.to(ringRef.current.querySelector("svg") ?? ringRef.current, {
              rotation: 360,
              duration: 52,
              repeat: -1,
              ease: "none",
              transformOrigin: "50% 50%",
            }),
          );
        }

        if (sparkleARef.current) {
          gsap.fromTo(
            sparkleARef.current,
            { y: 32, rotation: -12, opacity: 0.28 },
            {
              y: -56,
              rotation: 18,
              opacity: 0.62,
              ease: "none",
              scrollTrigger: { ...scroll, scrub: 0.8 },
            },
          );
        }

        if (sparkleBRef.current) {
          gsap.fromTo(
            sparkleBRef.current,
            { y: 48, rotation: 14, opacity: 0.24 },
            {
              y: -44,
              rotation: -16,
              opacity: 0.52,
              ease: "none",
              scrollTrigger: { ...scroll, scrub: 1.15 },
            },
          );
        }

        return () => {
          twinkleTweens.forEach((t) => t.kill());
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [sectionRef] },
  );

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute -left-[30%] top-[20%] h-[70%] w-[80%] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,transparent_62%)] blur-[80px]" />
      <div className="absolute -right-[25%] bottom-[10%] h-[55%] w-[65%] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.22)_0%,transparent_60%)] blur-[70px]" />
      <div className="absolute left-[30%] top-[60%] h-[35%] w-[40%] rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.14)_0%,transparent_65%)] blur-[60px]" />

      {SCROLL_STARS.map((star, i) => (
        <div
          key={star.className}
          ref={(node) => {
            starRefs.current[i] = node;
          }}
          className={`kp-scroll-star absolute will-change-transform ${star.className}`}
        >
          <div
            className="kids-star-shine h-full w-full"
            style={{
              animationDuration: `${2.2 + (i % 4) * 0.45}s`,
              animationDelay: `${(i * 0.52) % 3.2}s`,
            }}
          >
            <PlayfulStar className="h-full w-full" />
          </div>
        </div>
      ))}

      <div
        ref={cometRef}
        className="absolute left-0 top-0 w-[clamp(80px,12vw,140px)] text-[#93c5fd]/55 will-change-transform max-[899px]:w-[clamp(64px,18vw,100px)]"
      >
        <KidComet className="h-full w-full" />
      </div>

      <div
        ref={satelliteRef}
        className="absolute right-0 top-0 w-[clamp(56px,8vw,96px)] text-[#bfdbfe]/50 will-change-transform max-[899px]:hidden"
      >
        <KidSatellite className="h-full w-full" />
      </div>

      <div
        ref={ringRef}
        className="absolute right-[12%] top-[24%] w-[clamp(100px,14vw,160px)] text-[#93c5fd]/40 will-change-transform max-[899px]:right-[4%] max-[899px]:top-[18%]"
      >
        <OrbitRing className="h-full w-full" />
      </div>

      <div
        ref={sparkleARef}
        className="absolute left-[18%] top-[28%] w-[clamp(28px,4vw,44px)] text-[#93c5fd] will-change-transform"
      >
        <div className="kids-star-shine h-full w-full" style={{ animationDelay: "0.4s" }}>
          <SparkleDoodle className="h-full w-full" />
        </div>
      </div>

      <div
        ref={sparkleBRef}
        className="absolute right-[28%] top-[76%] w-[clamp(24px,3.5vw,38px)] text-[#bfdbfe] will-change-transform max-[899px]:right-[8%]"
      >
        <div
          className="kids-star-shine h-full w-full"
          style={{ animationDuration: "2.8s", animationDelay: "1.1s" }}
        >
          <SparkleDoodle className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
