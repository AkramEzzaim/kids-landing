"use client";

import { gsap } from "@/lib/motion";

/* ============================================================
   CaretReveal — headless primitive for the antigravity cursor reveal.

   Sibling of CaretScrub / HedCursorEntry, but it owns NO ScrollTrigger and
   NO timeline. It only knows how to (a) render a headline as character spans
   plus the gradient caret, and (b) imperatively apply a 0→1 reveal progress.

   It exists for the PINNED sections (sc-who, sc-different, sc-starting-reveal),
   whose titles reveal inside an existing pinned/scrubbed master timeline. They
   call driveCaretReveal() from that timeline's onUpdate, so the cursor look
   shares one scroll-trigger with the rest of the pin instead of fighting it.

   Reveal-safety: the rendered DOM is ALL characters visible with the caret
   blinking. Hiding only happens once a caller invokes driveCaretReveal() with
   p < 1 — so no-JS / reduced-motion / pre-mount all show the full headline.

   See: docs/superpowers/specs/2026-06-14-unify-titles-cursor-reveal-design.md
   ============================================================ */

export type CaretTone = "light" | "dark";

const CHAR_CLASS = "cr-char";
const CARET_CLASS = "cr-caret";
const BLINK_CLASS = "cr-caret--blink";

function toneColors(tone: CaretTone) {
  return {
    lead: tone === "dark" ? "#f3f6ff" : "var(--color-navy)",
    accent: tone === "dark" ? "#8ea6ff" : "var(--color-primary)",
  };
}

function charSpans(text: string, kind: "lead" | "accent", tone: CaretTone) {
  const { lead, accent } = toneColors(tone);
  const color = kind === "lead" ? lead : accent;
  return [...text].map((ch, i) => (
    <span
      key={`${kind}-${i}`}
      className={`${CHAR_CLASS} inline-block`}
      style={{ color, whiteSpace: "pre" }}
      aria-hidden={ch === " "}
    >
      {ch === " " ? " " : ch}
    </span>
  ));
}

/**
 * Renders the lead + accent text as `.cr-char` spans followed by the gradient
 * `.cr-caret`. Spread `as` is the caller's heading element; styling (font,
 * size, color, layout) stays on the caller — this only owns the char/caret
 * markup + the caret's scoped CSS.
 *
 * Pass `lead`/`accent` for the two-tone split (accent renders in royal blue /
 * periwinkle); pass just `lead` for a single-tone headline.
 */
export function CaretRevealText({
  lead,
  accent = "",
  tone = "light",
}: {
  lead: string;
  accent?: string;
  tone?: CaretTone;
}) {
  return (
    <span className={`cr-root ${tone === "dark" ? "cr-root--dark" : ""}`.trim()}>
      {charSpans(lead, "lead", tone)}
      {accent ? charSpans(accent, "accent", tone) : null}
      <span className={CARET_CLASS} aria-hidden />
      <CaretStyle />
    </span>
  );
}

/**
 * Apply a 0→1 reveal `progress` to a root containing `.cr-char` spans and one
 * `.cr-caret`. Shows the first round(progress * total) chars, hides the rest,
 * and blinks the caret once fully typed. Pure `gsap.set` writes — caller drives
 * timing (typically from a pinned timeline's onUpdate). Idempotent.
 */
export function driveCaretReveal(root: HTMLElement | null, progress: number) {
  if (!root) return;
  const chars = gsap.utils.toArray<HTMLElement>(`.${CHAR_CLASS}`, root);
  const caret = root.querySelector<HTMLElement>(`.${CARET_CLASS}`);
  if (!chars.length) return;

  const p = gsap.utils.clamp(0, 1, progress);
  const revealed = Math.round(p * chars.length);
  chars.forEach((c, i) => gsap.set(c, { autoAlpha: i < revealed ? 1 : 0 }));

  if (caret) {
    gsap.set(caret, { autoAlpha: 1 });
    caret.classList.toggle(BLINK_CLASS, p >= 0.999);
  }
}

/** Caret gradient + blink — identical look to CaretScrub / HedCursorEntry. */
function CaretStyle() {
  return (
    <style>{`
      .${CARET_CLASS} {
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
      .cr-root--dark .${CARET_CLASS} {
        background: linear-gradient(180deg, #8ea6ff 0%, #b4c4ff 38%, #d9e4fc 72%, #f3f6ff 100%);
        box-shadow: 0 0 24px rgba(180, 196, 255, 0.55), 0 0 10px rgba(243, 246, 255, 0.35);
      }
      .${BLINK_CLASS} {
        animation: cr-caret-blink 1.05s step-end infinite;
      }
      @keyframes cr-caret-blink {
        0%, 45% { opacity: 1; }
        46%, 100% { opacity: 0.18; }
      }
      @media (prefers-reduced-motion: reduce) {
        .${BLINK_CLASS} { animation: none; opacity: 1; }
      }
    `}</style>
  );
}
