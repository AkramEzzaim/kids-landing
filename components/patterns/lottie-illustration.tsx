"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

/* ============================================================
   LottieIllustration — ratio-locked Lottie player for public/
   JSON assets. Respects reduced motion (static first frame).
   ============================================================ */

export function LottieIllustration({
  src,
  className = "",
  loop = true,
}: {
  src: string;
  className?: string;
  loop?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let anim: AnimationItem | null = null;
    let cancelled = false;

    (async () => {
      const lottie = (await import("lottie-web")).default;
      if (cancelled || !containerRef.current) return;

      const res = await fetch(src);
      const data = await res.json();
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop: loop && !reduce,
        autoplay: !reduce,
        animationData: data,
      });

      if (reduce) anim.goToAndStop(0, true);
    })();

    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [src, loop]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none [&_svg]:h-full [&_svg]:w-full ${className}`}
      aria-hidden
    />
  );
}
