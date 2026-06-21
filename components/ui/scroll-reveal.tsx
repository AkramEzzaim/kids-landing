"use client";

import { useEffect, useRef, useMemo, type ReactNode, type RefObject } from "react";
import { registerGsap, gsap, ScrollTrigger, useGSAP, M } from "@/lib/motion";

registerGsap();

const PLAYED_ATTR = "data-sr-played";

/**
 * ScrollReveal — word reveal with optional blur. Default: scrub-driven on scroll.
 * Set `play` to run the same reveal once (e.g. chained after another animation).
 * Pass plain string children.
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
  /**
   * When set, uses play-once mode instead of scroll scrub.
   * Pass `true` to run the blur word reveal (e.g. after a prior animation).
   */
  play?: boolean;
  /** Centre the rotate origin (for pinned / hero headlines). */
  centered?: boolean;
  /** Wrapper element — use `div` for body copy under an existing heading. */
  as?: "h2" | "div";
  onComplete?: () => void;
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
  play,
  centered = false,
  as = "h2",
  onComplete,
}: ScrollRevealProps) => {
  const isPlayMode = play !== undefined;
  const containerRef = useRef<HTMLElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const origin = centered ? "50% 50%" : "0% 50%";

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

      const words = el.querySelectorAll(".sr-word");
      const blurFrom = enableBlur ? `blur(${blurStrength}px)` : "blur(0px)";

      const showFinal = () => {
        gsap.set(el, { autoAlpha: 1, rotate: 0, transformOrigin: origin });
        gsap.set(words, { opacity: 1, filter: "blur(0px)" });
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        showFinal();
        return;
      }

      if (isPlayMode) {
        if (el.getAttribute(PLAYED_ATTR) === "1") {
          showFinal();
          return;
        }

        if (!play) {
          gsap.set(el, { autoAlpha: 0 });
          return;
        }

        gsap.set(el, { autoAlpha: 1, rotate: baseRotation, transformOrigin: origin });
        gsap.set(words, {
          opacity: baseOpacity,
          filter: blurFrom,
          willChange: "opacity, filter",
        });

        const tl = gsap.timeline({
          onComplete: () => {
            el.setAttribute(PLAYED_ATTR, "1");
            onCompleteRef.current?.();
          },
        });

        tl.to(el, { rotate: 0, duration: M.durFast, ease: M.easeOut }, 0);
        tl.to(
          words,
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.5,
            stagger: 0.045,
            ease: M.easeOut,
          },
          0.06,
        );

        return;
      }

      const scroller =
        scrollContainerRef && scrollContainerRef.current
          ? scrollContainerRef.current
          : undefined;

      const START = "top 85%";
      const END = "top 35%";

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, scroller, start: START, end: END, scrub: true },
      });

      tl.fromTo(
        el,
        { transformOrigin: origin, rotate: baseRotation },
        { rotate: 0, ease: "none", duration: 1 },
        0,
      );
      tl.fromTo(
        words,
        {
          opacity: baseOpacity,
          filter: blurFrom,
          willChange: "opacity, filter",
        },
        {
          opacity: 1,
          filter: "blur(0px)",
          ease: "none",
          duration: 0.6,
          stagger: { each: 0.18, from: "start" },
        },
        0,
      );
    },
    {
      dependencies: [
        isPlayMode,
        play,
        scrollContainerRef,
        enableBlur,
        baseRotation,
        baseOpacity,
        rotationEnd,
        wordAnimationEnd,
        blurStrength,
        centered,
        children,
      ],
      scope: containerRef,
    },
  );

  const Wrapper = as;

  return (
    <Wrapper
      ref={containerRef as never}
      className={`sr-root ${centered ? "sr-root--centered " : ""}${containerClassName}`}
      style={{ margin: 0 }}
    >
      <p
        className={`sr-text ${textClassName}`}
        style={{
          fontSize: size,
          lineHeight: centered ? 1.15 : 1.5,
          fontWeight: 600,
          margin: 0,
          color: color ?? "inherit",
          textAlign: centered ? "center" : undefined,
        }}
      >
        {splitText}
      </p>
    </Wrapper>
  );
};

export default ScrollReveal;
