"use client";

import { useRef } from "react";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   CapsuleMarquee — infinite horizontal type band (Capsule
   MarqueeText pattern). Bridgeway navy + blue accent star.
   ============================================================ */

export function CapsuleMarquee({
  text = "Intensive English",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const track = root.querySelector<HTMLElement>(".cm-track");
      if (!track) return;

      const tween = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: 18,
        repeat: -1,
      });

      return () => tween.kill();
    },
    { scope: rootRef },
  );

  const items = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="cm-item shrink-0 px-[0.35em]">
      {text}
      <span className="cm-star inline-block text-[#7da0ff]" aria-hidden>
        {" "}
        ✦
      </span>
    </span>
  ));

  return (
    <div
      ref={rootRef}
      className={`cm-root relative w-full overflow-hidden py-[clamp(28px,4vw,40px)] ${className}`}
      aria-hidden
    >
      <div className="cm-track flex w-max items-center whitespace-nowrap font-[family-name:var(--font-gotham)] text-[clamp(48px,11vw,148px)] leading-[0.92] font-bold tracking-[-0.04em] text-[rgba(243,246,255,0.08)]">
        {items}
        {items}
      </div>
    </div>
  );
}
