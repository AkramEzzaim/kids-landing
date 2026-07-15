"use client";

import { KidsMoon } from "@/components/features/kids-shared/kids-moon";
import { PlayfulStar } from "@/components/features/kids-shared/kids-space-decor";
import { type RefObject, useRef } from "react";
import { registerGsap, gsap, useGSAP, scrubDrift, MQ } from "@/lib/motion";

registerGsap();

function PlayfulRing({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden>
      <circle
        cx="60"
        cy="60"
        r="48"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="10 14"
        opacity="0.55"
      />
    </svg>
  );
}

function PlayfulBlob({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 120" fill="none" aria-hidden>
      <path
        d="M24 58C24 28 52 8 82 18C112 28 136 52 128 78C120 104 88 118 58 110C28 102 24 88 24 58Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PlayfulSquiggle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 48" fill="none" aria-hidden>
      <path
        d="M4 28C36 8 52 44 84 24C116 4 132 40 164 20C176 14 188 18 196 22"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function KidsCourseBackdrop({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const starARef = useRef<HTMLDivElement>(null);
  const starBRef = useRef<HTMLDivElement>(null);
  const starCRef = useRef<HTMLDivElement>(null);
  const starDRef = useRef<HTMLDivElement>(null);
  const starERef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const squiggleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      // Raw matchMedia kept: both branches are width-independent (the reduce
      // branch poses the decor statically at any width; the motion branch
      // drifts at any width) — folding onto useMotionMedia's width-gated
      // {desktop, static} pair would change mobile behavior. The drifts
      // themselves are scrubDrift (start/end equal its defaults).
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(moonRef.current, { xPercent: 62, y: "10%", rotation: 8, opacity: 0.38 });
        gsap.set(starARef.current, { y: -24, rotation: 18, opacity: 0.45 });
        gsap.set(starBRef.current, { y: -16, rotation: -12, opacity: 0.35 });
        gsap.set(starCRef.current, { y: -20, rotation: 8, opacity: 0.38 });
        gsap.set(starDRef.current, { y: -12, rotation: -14, opacity: 0.32 });
        gsap.set(starERef.current, { y: -18, rotation: 20, opacity: 0.4 });
        gsap.set(ringRef.current, { scale: 1, rotation: 14, opacity: 0.3 });
        gsap.set(blobRef.current, { xPercent: 8, y: "72%", opacity: 0.22 });
        gsap.set(squiggleRef.current, { xPercent: 4, opacity: 0.35 });
      });

      mm.add(MQ.motionOk, () => {
        if (moonRef.current) {
          scrubDrift(moonRef.current, {
            from: { xPercent: 88, y: "4%", rotation: -10, opacity: 0.28 },
            to: { xPercent: -22, y: "20%", rotation: 14, opacity: 0.48 },
            trigger: section,
            scrub: 1.15,
          });
        }

        if (starARef.current) {
          scrubDrift(starARef.current, {
            from: { y: 48, rotation: -8, opacity: 0.32 },
            to: { y: -96, rotation: 28, opacity: 0.55 },
            trigger: section,
            scrub: 1.35,
          });
        }

        if (starBRef.current) {
          scrubDrift(starBRef.current, {
            from: { y: 72, rotation: 12, opacity: 0.25 },
            to: { y: -64, rotation: -22, opacity: 0.42 },
            trigger: section,
            scrub: 0.75,
          });
        }

        if (starCRef.current) {
          scrubDrift(starCRef.current, {
            from: { y: 36, rotation: -6, opacity: 0.22 },
            to: { y: -80, rotation: 16, opacity: 0.46 },
            trigger: section,
            scrub: 1.25,
          });
        }

        if (starDRef.current) {
          scrubDrift(starDRef.current, {
            from: { y: 52, rotation: 14, opacity: 0.2 },
            to: { y: -56, rotation: -18, opacity: 0.36 },
            trigger: section,
            scrub: 0.9,
          });
        }

        if (starERef.current) {
          scrubDrift(starERef.current, {
            from: { y: 44, rotation: -10, opacity: 0.26 },
            to: { y: -72, rotation: 22, opacity: 0.44 },
            trigger: section,
            scrub: 1.4,
          });
        }

        if (ringRef.current) {
          scrubDrift(ringRef.current, {
            from: { scale: 0.82, rotation: -18, opacity: 0.2 },
            to: { scale: 1.12, rotation: 24, opacity: 0.38 },
            trigger: section,
            scrub: 1.05,
          });
        }

        if (blobRef.current) {
          scrubDrift(blobRef.current, {
            from: { xPercent: -18, y: "68%", rotation: -6, opacity: 0.14 },
            to: { xPercent: 22, y: "58%", rotation: 10, opacity: 0.28 },
            trigger: section,
            scrub: 1.25,
          });
        }

        if (squiggleRef.current) {
          scrubDrift(squiggleRef.current, {
            from: { xPercent: -12, y: "42%", rotation: -4, opacity: 0.22 },
            to: { xPercent: 18, y: "36%", rotation: 6, opacity: 0.4 },
            trigger: section,
            scrub: 0.65,
          });
        }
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
      <div
        ref={moonRef}
        className="kc-scroll-moon absolute left-0 top-0 w-[clamp(140px,22vw,280px)] will-change-transform"
      >
        <KidsMoon sizes="(max-width: 899px) 22vw, 280px" />
      </div>

      <div
        ref={starARef}
        className="kc-scroll-shape absolute right-[10%] top-[14%] w-[clamp(36px,5vw,56px)] text-[#fde047] will-change-transform max-[899px]:right-[6%]"
      >
        <PlayfulStar className="h-full w-full" />
      </div>

      <div
        ref={starBRef}
        className="kc-scroll-shape absolute left-[8%] top-[58%] w-[clamp(28px,4vw,44px)] text-[#c4b5fd] will-change-transform"
      >
        <PlayfulStar className="h-full w-full" />
      </div>

      <div
        ref={starCRef}
        className="kc-scroll-shape absolute right-[4%] top-[34%] w-[clamp(22px,3vw,36px)] text-white/65 will-change-transform max-[899px]:right-[2%]"
      >
        <PlayfulStar className="h-full w-full" />
      </div>

      <div
        ref={starDRef}
        className="kc-scroll-shape absolute left-[38%] top-[8%] w-[clamp(18px,2.5vw,30px)] text-[#bfdbfe] will-change-transform max-[899px]:left-[68%]"
      >
        <PlayfulStar className="h-full w-full" />
      </div>

      <div
        ref={starERef}
        className="kc-scroll-shape absolute left-[22%] top-[82%] w-[clamp(26px,3.5vw,42px)] text-[#fde047] will-change-transform max-[899px]:hidden"
      >
        <PlayfulStar className="h-full w-full" />
      </div>

      <div
        ref={ringRef}
        className="kc-scroll-shape absolute right-[6%] top-[48%] w-[clamp(72px,10vw,120px)] text-white/50 will-change-transform max-[899px]:hidden"
      >
        <PlayfulRing className="h-full w-full" />
      </div>

      <div
        ref={blobRef}
        className="kc-scroll-shape absolute left-0 top-0 w-[clamp(120px,16vw,200px)] text-white/20 will-change-transform"
      >
        <PlayfulBlob className="h-full w-full" />
      </div>

      <div
        ref={squiggleRef}
        className="kc-scroll-shape absolute left-0 top-0 w-[clamp(140px,20vw,220px)] text-[#bfdbfe] will-change-transform max-[899px]:hidden"
      >
        <PlayfulSquiggle className="h-full w-full" />
      </div>
    </div>
  );
}
