"use client";

import { useRef } from "react";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   CountUp — animates a number from 0 to its final value when it scrolls
   into view (once). Reveal-safe: the final value is the resting DOM text,
   so with no JS / reduced motion it simply shows the number. Non-numeric
   values (e.g. "5–8") render static.
   ============================================================ */

export function CountUp({
  value,
  className,
  durationSec = 1.1,
}: {
  /** Final display string, e.g. "5", "90", "4490", "5–8". */
  value: string;
  className?: string;
  durationSec?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  // Parse a leading integer; if the string isn't a clean number, skip the
  // count and just show it (e.g. "5–8", "4490 MDL" stays as-is).
  const target = /^\d+$/.test(value) ? parseInt(value, 10) : null;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || target === null) return;

      // Raw matchMedia kept: motion-preference-only gate (reduce case is implicit: no animation).
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const obj = { n: 0 };
        const tween = gsap.to(obj, {
          n: target,
          duration: durationSec,
          ease: "power2.out",
          paused: true,
          onUpdate: () => {
            el.textContent = String(Math.round(obj.n));
          },
          onComplete: () => {
            el.textContent = value; // ensure exact final string
          },
        });
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => {
            el.textContent = "0";
            tween.play(0);
          },
        });
        if (st.isActive) {
          el.textContent = "0";
          tween.play(0);
        }
        return () => {
          st.kill();
          tween.kill();
          el.textContent = value; // restore resting state on cleanup
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
