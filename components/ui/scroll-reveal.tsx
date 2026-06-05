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

      // Already in view on mount (e.g. the hero, above the fold)? A scroll-scrub
      // has nothing to scrub through, so play a TIMED entrance once instead.
      const r = el.getBoundingClientRect();
      const inViewOnMount =
        r.top < (window.innerHeight || 0) * 0.9 && r.bottom > 0;

      if (inViewOnMount) {
        gsap.set(el, { transformOrigin: "0% 50%", rotate: baseRotation });
        gsap.set(words, {
          opacity: baseOpacity,
          filter: enableBlur ? `blur(${blurStrength}px)` : "blur(0px)",
          willChange: "opacity, filter",
        });
        const tl = gsap.timeline({ delay: 0.15 });
        tl.to(el, { rotate: 0, duration: 1, ease: "power3.out" }, 0);
        tl.to(
          words,
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.04,
          },
          0,
        );
        return;
      }

      // Below the fold → scrub as you scroll through (reverses on scroll-up).
      gsap.fromTo(
        el,
        { transformOrigin: "0% 50%", rotate: baseRotation },
        {
          ease: "none",
          rotate: 0,
          scrollTrigger: { trigger: el, scroller, start: "top bottom", end: rotationEnd, scrub: true },
        },
      );

      gsap.fromTo(
        words,
        { opacity: baseOpacity, willChange: "opacity" },
        {
          ease: "none",
          opacity: 1,
          stagger: 0.05,
          scrollTrigger: { trigger: el, scroller, start: "top bottom-=20%", end: wordAnimationEnd, scrub: true },
        },
      );

      if (enableBlur) {
        gsap.fromTo(
          words,
          { filter: `blur(${blurStrength}px)` },
          {
            ease: "none",
            filter: "blur(0px)",
            stagger: 0.05,
            scrollTrigger: { trigger: el, scroller, start: "top bottom-=20%", end: wordAnimationEnd, scrub: true },
          },
        );
      }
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
