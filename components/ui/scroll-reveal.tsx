"use client";

import { useRef, useMemo, type ReactNode, type RefObject } from "react";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

/**
 * ScrollReveal — scrub-driven word reveal. As the element scrolls through the
 * viewport, the block eases from a slight rotation to flat while each word
 * fades in (and de-blurs) one after another. Scrubbed, so scrolling back up
 * reverses it. Adapted to TypeScript + the project's single GSAP registration;
 * the original's CSS is inlined. Pass plain string children.
 */
export interface ScrollRevealProps {
  children: ReactNode;
  scrollContainerRef?: RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  /** Font size of the text block (CSS length). */
  size?: string;
  color?: string;
}

const ScrollReveal = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",
  size = "clamp(1.6rem, 4vw, 3rem)",
  color,
}: ScrollRevealProps) => {
  const containerRef = useRef<HTMLHeadingElement>(null);

  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word;
      return (
        <span className="sr-word" style={{ display: "inline-block" }} key={index}>
          {word}
        </span>
      );
    });
  }, [children]);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const scroller =
        scrollContainerRef && scrollContainerRef.current
          ? scrollContainerRef.current
          : undefined;

      const words = el.querySelectorAll(".sr-word");

      // Reduced motion → final state, no animation.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { rotate: 0 });
        gsap.set(words, { opacity: 1, filter: "blur(0px)" });
        return;
      }

      // Pure scrub over a CONSISTENT viewport-relative window (same for every
      // element regardless of its height) so the per-word stagger always spreads
      // across real scroll distance — short subtitles cascade word-by-word just
      // like the big titles, instead of popping in all at once. Re-entrant:
      // scroll up reverses, scroll down reveals again.
      const START = "top 85%";
      const END = "top 35%";

      // single timeline so rotation + word fade + de-blur scrub together
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, scroller, start: START, end: END, scrub: true },
      });

      tl.fromTo(
        el,
        { transformOrigin: "0% 50%", rotate: baseRotation },
        { rotate: 0, ease: "none", duration: 1 },
        0,
      );
      tl.fromTo(
        words,
        { opacity: baseOpacity, filter: enableBlur ? `blur(${blurStrength}px)` : "blur(0px)", willChange: "opacity, filter" },
        { opacity: 1, filter: "blur(0px)", ease: "none", duration: 0.6, stagger: { each: 0.18, from: "start" } },
        0,
      );
    },
    {
      dependencies: [scrollContainerRef, enableBlur, baseRotation, baseOpacity, rotationEnd, wordAnimationEnd, blurStrength],
      scope: containerRef,
    },
  );

  return (
    <h2 ref={containerRef} className={`sr-root ${containerClassName}`} style={{ margin: 0 }}>
      <p
        className={`sr-text ${textClassName}`}
        style={{
          fontSize: size,
          lineHeight: 1.5,
          fontWeight: 600,
          margin: 0,
          color: color ?? "inherit",
        }}
      >
        {splitText}
      </p>
    </h2>
  );
};

export default ScrollReveal;
