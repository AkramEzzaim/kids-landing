"use client";

import { useRef, useEffect, useState, type ElementType, type CSSProperties } from "react";
import {
  registerGsap,
  gsap,
  ScrollTrigger,
  SplitText as GSAPSplitText,
  useGSAP,
} from "@/lib/motion";

registerGsap();

/**
 * SplitText — scroll-triggered per-char/word/line entrance (ReactBits, adapted
 * to TypeScript + the project's single GSAP registration). Splits the text and
 * staggers each piece in from `from` → `to` when it scrolls into view, once.
 * Re-splits after fonts load so measurements are correct (Gotham is a local
 * webfont). Reduced-motion: renders the final text immediately.
 */
type SplitVars = Record<string, number | string>;

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number; // ms between each piece
  duration?: number;
  ease?: string;
  splitType?: "chars" | "words" | "lines" | "chars,words" | "words,lines";
  from?: SplitVars;
  to?: SplitVars;
  threshold?: number; // 0..1 — how much must be in view to start
  rootMargin?: string;
  textAlign?: CSSProperties["textAlign"];
  tag?: ElementType;
  /** Replay on every scroll-in and reverse on scroll-out (default true). When
   *  false, plays once and never reverts. */
  reanimate?: boolean;
  onLetterAnimationComplete?: () => void;
}

const SplitText = ({
  text,
  className = "",
  delay = 50,
  duration = 1.25,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  tag = "p",
  reanimate = true,
  onLetterAnimationComplete,
}: SplitTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.fonts.status === "loaded") {
      setFontsLoaded(true);
    } else {
      document.fonts.ready.then(() => setFontsLoaded(true));
    }
  }, []);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !text || !fontsLoaded) return;

      // Reduced motion → leave the text in its final, visible state.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        onCompleteRef.current?.();
        return;
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const anyEl = el as any;
      if (anyEl._rbsplitInstance) {
        try {
          anyEl._rbsplitInstance.revert();
        } catch {
          /* noop */
        }
        anyEl._rbsplitInstance = null;
      }

      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || "px" : "px";
      const sign =
        marginValue === 0
          ? ""
          : marginValue < 0
            ? `-=${Math.abs(marginValue)}${marginUnit}`
            : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let targets: any[] | undefined;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const assignTargets = (self: any) => {
        if (splitType.includes("chars") && self.chars.length) targets = self.chars;
        if (!targets && splitType.includes("words") && self.words.length) targets = self.words;
        if (!targets && splitType.includes("lines") && self.lines.length) targets = self.lines;
        if (!targets) targets = self.chars || self.words || self.lines;
      };

      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        reduceWhiteSpace: false,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onSplit: (self: any) => {
          assignTargets(self);
          return gsap.fromTo(
            targets!,
            { ...from },
            {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              scrollTrigger: {
                trigger: el,
                start,
                // replay on enter, reverse on leave-back (scroll up) → so
                // scrolling to the top reverts and scrolling down re-animates.
                toggleActions: reanimate
                  ? "restart none none reverse"
                  : "play none none none",
                once: !reanimate,
                fastScrollEnd: true,
                anticipatePin: 0.4,
              },
              onComplete: () => {
                onCompleteRef.current?.();
              },
              willChange: "transform, opacity",
              force3D: true,
            },
          );
        },
      });

      anyEl._rbsplitInstance = splitInstance;

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === el) st.kill();
        });
        try {
          splitInstance.revert();
        } catch {
          /* noop */
        }
        anyEl._rbsplitInstance = null;
      };
    },
    {
      dependencies: [
        text,
        delay,
        duration,
        ease,
        splitType,
        JSON.stringify(from),
        JSON.stringify(to),
        threshold,
        rootMargin,
        reanimate,
        fontsLoaded,
      ],
      scope: ref,
    },
  );

  const Tag = tag;
  const style: CSSProperties = {
    textAlign,
    overflow: "hidden",
    display: "inline-block",
    whiteSpace: "normal",
    wordWrap: "break-word",
    willChange: "transform, opacity",
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} style={style} className={`split-parent ${className}`}>
      {text}
    </Tag>
  );
};

export default SplitText;
