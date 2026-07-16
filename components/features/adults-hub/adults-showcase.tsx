"use client";

import { useRef } from "react";
import { LuPlay } from "react-icons/lu";
import { gsap, ScrollTrigger, useMotionMedia, registerGsap } from "@/lib/motion";

registerGsap();

/**
 * Muse-style hero showcase (ref: ~/references/web-development-portfolio,
 * js/hero.js + .hero-img-holder): a full-viewport section right after the
 * hero. On desktop the video card starts small, tilted, and lifted up into
 * the hero's empty lower half (painting above the starfield but under the
 * hero's z-[2] text), then grows out on scroll progression — y/scale/rotation
 * mapped linearly to the section's approach — until it fills this frame.
 *
 * Resting state = final state: the card's CSS rest is the assembled
 * full-size frame; the tucked pose is applied only inside the desktop motion
 * branch, so mobile / reduced-motion / no-JS render a normal video section.
 */
const POSE = { y: -85, scale: 0.25, rot: -15 };

export function AdultsShowcase() {
  const section = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useMotionMedia(section, {
    desktop: () => {
      const sec = section.current;
      const el = card.current;
      if (!sec || !el) return;

      const apply = (p: number) =>
        gsap.set(el, {
          yPercent: POSE.y * (1 - p),
          scale: POSE.scale + (1 - POSE.scale) * p,
          rotation: POSE.rot * (1 - p),
        });

      const st = ScrollTrigger.create({
        trigger: sec,
        start: "top bottom",
        end: "top top",
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      apply(st.progress);

      return () => {
        st.kill();
        gsap.set(el, { clearProps: "transform" });
      };
    },
  });

  return (
    <section
      ref={section}
      className="relative h-[100svh] w-full p-[clamp(16px,2.5vw,32px)]"
    >
      <div
        ref={card}
        className="relative h-full w-full overflow-hidden rounded-[clamp(18px,2.5vw,32px)] border border-white/15 shadow-[0_30px_80px_-30px_rgba(10,15,76,0.5)] will-change-transform [background:radial-gradient(120%_120%_at_50%_0%,#1e43cf_0%,#111982_55%,#0a0f4c_100%)]"
      >
        {/* Video placeholder — asset handoff: adults course overview video. */}
        <div className="absolute inset-0 grid place-items-center" aria-hidden>
          <span className="grid size-[clamp(72px,8vw,112px)] place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm">
            <LuPlay className="ml-1 size-[38%] text-white/85" />
          </span>
        </div>
        <div
          className="pointer-events-none absolute inset-0 [background:radial-gradient(90%_70%_at_50%_100%,rgba(0,5,62,0.55)_0%,transparent_65%)]"
          aria-hidden
        />
      </div>
    </section>
  );
}
