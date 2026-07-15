"use client";

import { useRef, type CSSProperties } from "react";
import { registerGsap, gsap, ScrollTrigger, M, useMotionMedia } from "@/lib/motion";
import { applyCaretRevealProgress, resetCaretRevealResting } from "@/components/core/caret-reveal";

registerGsap();

/* ============================================================
   CaretScrub — a headline (or body line) whose characters reveal by SCROLL
   PROGRESS (scrubbed + reversible), with the site's blinking caret riding the
   reveal frontier and parking at the end when complete.

   Two modes:
     • Two-tone title  — pass `lead` + `accent` (stacked lead/accent lines).
     • Single-tone line — pass only `lead` (one line, one caret). Use for a
       subtitle / body paragraph: set `as="p"`, a body `size`, `color`, and a
       body `style` (Inter, normal weight/tracking).

   Characters are grouped into whole words (nowrap) so multi-line body text
   never breaks mid-word; spaces stay as break opportunities.

   Sibling of HedCursorEntry (which plays once on enter). Same caret look /
   blink rate / two-tone color logic.

   Reveal-safety: the resting DOM is ALL characters visible. The scrub hide
   only happens once GSAP runs inside the matchMedia branch — so no-JS,
   reduced-motion, and touch all show the full line immediately.
   ============================================================ */

type Tone = "light" | "dark";

function renderChars(text: string, color: string) {
  const parts = text.split(/(\s+)/);
  return parts.map((part, pi) => {
    if (!part) return null;
    if (/^\s+$/.test(part)) {
      return (
        <span key={`sp-${pi}`} className="cs-space" aria-hidden>
          {" "}
        </span>
      );
    }
    return (
      <span key={`w-${pi}`} className="cs-word">
        {[...part].map((ch, ci) => (
          <span key={ci} className="cs-char" style={{ color }}>
            {ch}
          </span>
        ))}
      </span>
    );
  });
}

export function CaretScrub({
  lead,
  accent = "",
  as: As = "h2",
  align = "left",
  tone = "light",
  size = "clamp(28px, 4.2vw, 48px)",
  color,
  className = "",
  style,
  /** Scroll runway for the scrub reveal. Larger = slower type. */
  endVh = 80,
  /**
   * Play once on enter instead of scrubbing with scroll: the line types in a
   * single time when it reaches the viewport, then latches (never reverses or
   * re-runs). Ignores `endVh`.
   */
  once = false,
}: {
  lead: string;
  /** Second (blue) line. Omit for a single-tone line (subtitle/body). */
  accent?: string;
  as?: "h1" | "h2" | "h3" | "p";
  align?: "left" | "center";
  tone?: Tone;
  size?: string;
  /** Override the (single-tone) text color, e.g. a muted subtitle color. */
  color?: string;
  className?: string;
  style?: CSSProperties;
  endVh?: number;
  once?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  const twoTone = accent.length > 0;
  const leadColor = color ?? (tone === "dark" ? "#f3f6ff" : "var(--color-navy)");
  const accentColor = tone === "dark" ? "#8ea6ff" : "var(--color-primary)";

  useMotionMedia(
    root,
    {
      desktop: () => {
        const el = root.current;
        if (!el) return;
        const charEls = gsap.utils.toArray<HTMLElement>(".cs-char", el);
        const leadCaret = el.querySelector<HTMLElement>(".cs-caret--lead");
        const accentCaret = el.querySelector<HTMLElement>(".cs-caret--accent");
        const singleCaret = el.querySelector<HTMLElement>(".cs-caret--single");
        const activeCaret = accentCaret ?? singleCaret;
        if (!charEls.length || !activeCaret) return;

        const leadLength =
          el.querySelector(".cs-line:first-child")?.querySelectorAll(".cs-char").length ?? 0;
        const apply = (p: number) =>
          applyCaretRevealProgress(charEls, { lead: leadCaret, accent: activeCaret }, p, leadLength);

        // Collapse to the hidden start state (chars width 0, carets off).
        const hideStart = () => {
          gsap.set(charEls, { autoAlpha: 0 });
          // Single-tone mode has no lead caret, so drop nulls before gsap.set
          // (a null target makes GSAP throw on `null._gsap`).
          gsap.set([leadCaret, activeCaret].filter(Boolean), {
            autoAlpha: 0,
            scaleY: 0,
            transformOrigin: "bottom center",
          });
          leadCaret?.classList.remove("cs-caret--blink");
          activeCaret.classList.remove("cs-caret--blink");
        };

        // ── Play once on enter: type in a single time, then latch forever.
        if (once) {
          const finalize = () => {
            apply(1);
            el.setAttribute("data-cs-played", "1");
          };

          // Already played (revisit / breakpoint flip) or reduced-motion:
          // show the finished line, no animation.
          if (
            el.getAttribute("data-cs-played") === "1" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            finalize();
            return;
          }

          hideStart();
          const progress = { p: 0 };
          const tl = gsap.timeline({ paused: true, onComplete: finalize });
          tl.to(progress, {
            p: 1,
            duration: Math.min(3.2, Math.max(0.9, charEls.length * 0.05)),
            ease: "none",
            onUpdate: () => apply(progress.p),
          });

          const strig = ScrollTrigger.create({
            trigger: el,
            start: "top 80%",
            once: true,
            onEnter: () => tl.play(0),
          });
          if (strig.isActive) tl.play(0);

          return () => {
            strig.kill();
            tl.kill();
            resetCaretRevealResting(el, charEls);
            activeCaret.classList.add("cs-caret--blink");
          };
        }

        // ── Reversible scroll-scrub (default; used elsewhere on the site).
        hideStart();
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          end: `+=${endVh}vh`,
          scrub: M.scrubSlow,
          invalidateOnRefresh: true,
          onUpdate: (self) => apply(self.progress),
        });

        return () => {
          st.kill();
          resetCaretRevealResting(el, charEls);
          activeCaret.classList.add("cs-caret--blink");
        };
      },
    },
    [lead, accent],
  );

  return (
    <div
      ref={root}
      className={`cs-root ${tone === "dark" ? "cs-root--dark" : ""} ${className}`.trim()}
    >
      <As
        className="cs-title"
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
        <span className="cs-line block">
          {renderChars(lead, leadColor)}
          <span
            className={`cs-caret ${twoTone ? "cs-caret--lead" : "cs-caret--single"}`}
            aria-hidden
          />
        </span>
        {twoTone ? (
          <span className="cs-line mt-[0.06em] block">
            {renderChars(accent, accentColor)}
            <span className="cs-caret cs-caret--accent" aria-hidden />
          </span>
        ) : null}
      </As>

      <style>{`
        .cs-char {
          display: inline-block;
          vertical-align: -0.02em;
          overflow: hidden;
        }
        .cs-word {
          display: inline-block;
          white-space: nowrap;
        }
        .cs-space {
          display: inline-block;
          width: 0.28em;
        }
        .cs-caret {
          display: inline-block;
          width: clamp(2px, 0.12em, 4px);
          height: 0.92em;
          margin-left: clamp(3px, 0.08em, 6px);
          vertical-align: -0.06em;
          border-radius: 2px;
          background: linear-gradient(180deg, #0a0f4c 0%, #1e3a8a 38%, #2563eb 72%, #60a5fa 100%);
          box-shadow: 0 0 28px rgba(37, 99, 235, 0.32);
          transform-origin: bottom center;
          will-change: opacity;
        }
        .cs-root--dark .cs-caret {
          background: linear-gradient(180deg, #8ea6ff 0%, #b4c4ff 38%, #d9e4fc 72%, #f3f6ff 100%);
          box-shadow: 0 0 24px rgba(180, 196, 255, 0.55), 0 0 10px rgba(243, 246, 255, 0.35);
        }
        .cs-caret--blink {
          animation: cs-caret-blink 1.05s step-end infinite;
        }
        @keyframes cs-caret-blink {
          0%, 45% { opacity: 1; }
          46%, 100% { opacity: 0.18; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cs-caret--blink { animation: none; opacity: 1; }
        }
      `}</style>
    </div>
  );
}
