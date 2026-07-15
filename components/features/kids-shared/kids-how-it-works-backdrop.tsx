"use client";

import { type RefObject, useRef } from "react";
import { PlayfulStar } from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, scrubDrift, MQ } from "@/lib/motion";

registerGsap();

const SCROLL_STARS = [
  {
    className:
      "right-[8%] top-[10%] w-[clamp(32px,4.5vw,52px)] text-[#fde047] max-[899px]:right-[4%]",
    from: { y: 40, rotation: -12, opacity: 0.3 },
    to: { y: -88, rotation: 24, opacity: 0.58 },
    scrub: 1.2,
  },
  {
    className: "left-[6%] top-[22%] w-[clamp(24px,3.5vw,40px)] text-[#c4b5fd]",
    from: { y: 56, rotation: 10, opacity: 0.25 },
    to: { y: -72, rotation: -20, opacity: 0.48 },
    scrub: 0.85,
  },
  {
    className:
      "right-[14%] top-[62%] w-[clamp(20px,3vw,36px)] text-white/70 max-[899px]:hidden",
    from: { y: 32, rotation: 6, opacity: 0.22 },
    to: { y: -56, rotation: -16, opacity: 0.42 },
    scrub: 1.45,
  },
  {
    className: "left-[12%] top-[72%] w-[clamp(28px,4vw,44px)] text-[#bfdbfe]",
    from: { y: 64, rotation: -8, opacity: 0.28 },
    to: { y: -48, rotation: 18, opacity: 0.5 },
    scrub: 0.95,
  },
  {
    className:
      "left-[42%] top-[6%] w-[clamp(18px,2.5vw,30px)] text-white/55 max-[899px]:left-[72%]",
    from: { y: 24, rotation: 14, opacity: 0.2 },
    to: { y: -40, rotation: -8, opacity: 0.38 },
    scrub: 1.1,
  },
] as const;

export function KidsHowItWorksBackdrop({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const starRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // Raw matchMedia kept: both branches are width-independent (static
      // decor pose on reduce, drifts on motion, at any width) — not
      // useMotionMedia's width-gated {desktop, static} pair. The drifts are
      // scrubDrift (start/end equal its defaults).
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
      });

      mm.add(MQ.motionOk, () => {
        SCROLL_STARS.forEach((star, i) => {
          const el = starRefs.current[i];
          if (!el) return;
          scrubDrift(el, {
            from: star.from,
            to: star.to,
            trigger: section,
            scrub: star.scrub,
          });
        });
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
      {SCROLL_STARS.map((star, i) => (
        <div
          key={star.className}
          ref={(node) => {
            starRefs.current[i] = node;
          }}
          className={`khiw-scroll-star absolute will-change-transform ${star.className}`}
        >
          <PlayfulStar className="h-full w-full" />
        </div>
      ))}
    </div>
  );
}
