"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { applyCaretRevealProgress } from "@/components/patterns/caret-reveal";

registerGsap();

const PLAYED_ATTR = "data-hce-played";
const PENDING_ATTR = "data-hce-pending";
const CHAR_STAGGER = 0.028;
const CHAR_DUR = 0.03;

function CharSpans({ text, kind }: { text: string; kind: "lead" | "accent" }) {
  const parts = text.split(/(\s+)/);
  let charIndex = 0;

  return (
    <>
      {parts.map((part, pi) => {
        if (!part) return null;

        if (/^\s+$/.test(part)) {
          return (
            <span key={`${kind}-sp-${pi}`} className="hce-space" aria-hidden>
              {" "}
            </span>
          );
        }

        return (
          <span key={`${kind}-w-${pi}`} className="hce-word">
            {[...part].map((char) => {
              const i = charIndex++;
              return (
                <span key={`${kind}-${i}`} className={`hce-char hce-char--${kind}`}>
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </>
  );
}

function queryRevealTargets(el: HTMLElement) {
  const chars = gsap.utils.toArray<HTMLElement>(".hce-char", el);
  const leadCaret = el.querySelector<HTMLElement>(".hce-cursor--lead");
  const accentCaret = el.querySelector<HTMLElement>(".hce-cursor--accent");
  const leadLength =
    el.querySelector(".hce-line--lead")?.querySelectorAll(".hce-char").length ?? 0;

  return { chars, leadCaret, accentCaret, leadLength };
}

/**
 * Antigravity-style headline entry — characters reveal in sequence with the
 * gradient caret riding the typing frontier, then blinking at the end.
 */
export function HedCursorEntry({
  lead,
  accent,
  size = "clamp(28px, 4.2vw, 48px)",
  as: As = "h2",
  align = "left",
  tone = "light",
  immediate = false,
  play,
  className = "",
  style,
  id,
  onComplete,
}: {
  lead: ReactNode;
  accent: ReactNode;
  size?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  /** `dark` for navy hero bands. */
  tone?: "light" | "dark";
  /** Play on mount (hero) instead of on scroll. */
  immediate?: boolean;
  /** Wait for `true`, then play once (finale / sequenced reveals). */
  play?: boolean;
  className?: string;
  style?: CSSProperties;
  id?: string;
  onComplete?: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const leadText = typeof lead === "string" ? lead : "";
  const accentText = typeof accent === "string" ? accent : "";
  const isPlayMode = play !== undefined;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || !leadText || !accentText) return;

    const { chars, leadCaret, accentCaret, leadLength } = queryRevealTargets(el);
    if (!chars.length || !accentCaret) return;

    const carets = { lead: leadCaret, accent: accentCaret };

    const finishPending = () => {
      el.removeAttribute(PENDING_ATTR);
    };

    const showFinal = () => {
      applyCaretRevealProgress(chars, carets, 1, leadLength);
      el.setAttribute(PLAYED_ATTR, "1");
      finishPending();
      onCompleteRef.current?.();
    };

    if (el.getAttribute(PLAYED_ATTR) === "1") {
      showFinal();
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showFinal();
      return;
    }

    applyCaretRevealProgress(chars, carets, 0, leadLength);
    finishPending();
  }, [leadText, accentText]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !leadText || !accentText) return;

      const { chars, leadCaret, accentCaret, leadLength } = queryRevealTargets(el);
      if (!chars.length || !accentCaret) return;

      const carets = { lead: leadCaret, accent: accentCaret };

      const showFinal = () => {
        applyCaretRevealProgress(chars, carets, 1, leadLength);
        el.setAttribute(PLAYED_ATTR, "1");
        el.removeAttribute(PENDING_ATTR);
        onCompleteRef.current?.();
      };

      if (el.getAttribute(PLAYED_ATTR) === "1") {
        showFinal();
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        showFinal();
        return;
      }

      applyCaretRevealProgress(chars, carets, 0, leadLength);
      el.removeAttribute(PENDING_ATTR);

      const progress = { p: 0 };
      const tl = gsap.timeline({
        paused: true,
        onComplete: showFinal,
      });

      tl.to(progress, {
        p: 1,
        duration: Math.max(0.45, chars.length * CHAR_STAGGER + CHAR_DUR),
        ease: "none",
        onUpdate: () => applyCaretRevealProgress(chars, carets, progress.p, leadLength),
      });

      const run = () => {
        if (el.getAttribute(PLAYED_ATTR) === "1") return;
        tl.play(0);
      };

      if (immediate) {
        run();
        return () => {
          tl.kill();
        };
      }

      if (isPlayMode) {
        if (!play) return () => tl.kill();
        run();
        return () => tl.kill();
      }

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 82%",
        once: true,
        onEnter: run,
      });

      if (st.isActive) run();

      return () => {
        st.kill();
        tl.kill();
      };
    },
    { scope: root, dependencies: [leadText, accentText, immediate, play] },
  );

  return (
    <div
      ref={root}
      data-hce-pending=""
      className={["hce-root", tone === "dark" && "hce-root--dark", className]
        .filter(Boolean)
        .join(" ")}
    >
      <As
        id={id}
        className="hce-title"
        style={{
          fontFamily: "var(--font-gotham), sans-serif",
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
          margin: 0,
          textAlign: align,
          ...style,
        }}
      >
        <span className="hce-line hce-line--lead">
          <CharSpans text={leadText} kind="lead" />
          <span className="hce-cursor hce-cursor--lead" aria-hidden />
        </span>
        <span className="hce-line hce-line--accent">
          <CharSpans text={accentText} kind="accent" />
          <span className="hce-cursor hce-cursor--accent" aria-hidden />
        </span>
      </As>

      <style>{`
        .hce-root[data-hce-pending] .hce-char {
          visibility: hidden;
          width: 0;
          max-width: 0;
          overflow: hidden;
          padding-left: 0;
          padding-right: 0;
          margin-left: 0;
          margin-right: 0;
        }
        .hce-root[data-hce-pending] .hce-cursor {
          opacity: 0;
          transform: scaleY(0);
        }
        .hce-char {
          display: inline-block;
          vertical-align: -0.02em;
          overflow: hidden;
        }
        .hce-word {
          display: inline-block;
          white-space: nowrap;
        }
        .hce-space {
          display: inline-block;
          width: 0.28em;
        }
        .hce-line {
          display: block;
          text-wrap: balance;
        }
        .hce-line--accent {
          margin-top: 0.06em;
        }
        .hce-char--lead {
          color: var(--color-navy);
        }
        .hce-char--accent {
          color: var(--color-primary);
        }
        .hce-root--dark .hce-char--lead {
          color: #f3f6ff;
        }
        .hce-root--dark .hce-char--accent {
          color: #ffffff;
        }
        .hce-cursor {
          display: inline-block;
          width: clamp(2px, 0.12em, 4px);
          height: 0.92em;
          margin-left: clamp(3px, 0.08em, 6px);
          vertical-align: -0.06em;
          border-radius: 2px;
          background: linear-gradient(
            180deg,
            #0a0f4c 0%,
            #1e3a8a 38%,
            #2563eb 72%,
            #60a5fa 100%
          );
          box-shadow: 0 0 28px rgba(37, 99, 235, 0.32);
          transform-origin: bottom center;
          will-change: transform, opacity;
        }
        .hce-root--dark .hce-cursor {
          background: linear-gradient(
            180deg,
            #8ea6ff 0%,
            #b4c4ff 38%,
            #d9e4fc 72%,
            #f3f6ff 100%
          );
          box-shadow:
            0 0 24px rgba(180, 196, 255, 0.55),
            0 0 10px rgba(243, 246, 255, 0.35);
        }
        .hce-cursor--blink {
          animation: hce-cursor-blink 1.05s step-end infinite;
        }
        @keyframes hce-cursor-blink {
          0%, 45% { opacity: 1; }
          46%, 100% { opacity: 0.18; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hce-cursor--blink {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
