"use client";

import { gsap } from "@/lib/motion";

/* ============================================================
   CaretReveal — headless primitive for the antigravity cursor reveal.

   Sibling of CaretScrub / HedCursorEntry, but it owns NO ScrollTrigger and
   NO timeline. It only knows how to (a) render a headline as character spans
   plus the gradient caret, and (b) imperatively apply a 0→1 reveal progress.

   It exists for the PINNED sections (sc-who, sc-different, sc-starting-reveal,
   ie-is-this-you), whose titles reveal inside an existing pinned/scrubbed master
   timeline. They call driveCaretReveal() from that timeline's onUpdate, so the
   cursor look shares one scroll-trigger with the rest of the pin instead of
   fighting it.

   Reveal-safety: the rendered DOM is ALL characters visible with the caret
   blinking. Hiding only happens once a caller invokes driveCaretReveal() with
   p < 1 — so no-JS / reduced-motion / pre-mount all show the full headline.

   See: docs/superpowers/specs/2026-06-14-unify-titles-cursor-reveal-design.md
   ============================================================ */

export type CaretTone = "light" | "dark";

const CHAR_CLASS = "cr-char";
const CARET_CLASS = "cr-caret";
const BLINK_CLASS = "cr-caret--blink";
const SCRUB_BLINK_CLASS = "cs-caret--blink";
const ENTRY_BLINK_CLASS = "hce-cursor--blink";

function caretBlinkClass(el: HTMLElement) {
  if (el.classList.contains("cs-caret")) return SCRUB_BLINK_CLASS;
  if (el.classList.contains("hce-cursor")) return ENTRY_BLINK_CLASS;
  return BLINK_CLASS;
}

function toggleCaretBlink(el: HTMLElement | null, on: boolean) {
  if (!el) return;
  el.classList.toggle(caretBlinkClass(el), on);
}

function clearCaretBlink(el: HTMLElement | null) {
  if (!el) return;
  el.classList.remove(BLINK_CLASS, SCRUB_BLINK_CLASS, ENTRY_BLINK_CLASS);
}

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
      className={CHAR_CLASS}
      style={{ color }}
      aria-hidden={ch === " "}
    >
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));
}

/**
 * Renders the lead + accent text as `.cr-char` spans followed by the gradient
 * `.cr-caret`. Two-line layout when `accent` is set — matches HedCursorEntry /
 * CaretScrub. Single-tone headlines keep one line with the caret at the end.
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
  const rootClass = `cr-root ${tone === "dark" ? "cr-root--dark" : ""}`.trim();

  if (accent) {
    return (
      <span className={rootClass}>
        <span className="cr-line">
          {charSpans(lead, "lead", tone)}
          <span className={`${CARET_CLASS} cr-caret--lead`} aria-hidden />
        </span>
        <span className="cr-line cr-line--accent">
          {charSpans(accent, "accent", tone)}
          <span className={`${CARET_CLASS} cr-caret--accent`} aria-hidden />
        </span>
        <CaretStyle />
      </span>
    );
  }

  return (
    <span className={rootClass}>
      {charSpans(lead, "lead", tone)}
      <span className={CARET_CLASS} aria-hidden />
      <CaretStyle />
    </span>
  );
}

function countLeadChars(root: ParentNode) {
  const leadLine = root.querySelector(
    ".cr-line:not(.cr-line--accent), .cs-line:first-child, .hce-line--lead",
  );
  if (!leadLine) return 0;
  return leadLine.querySelectorAll(
    `.${CHAR_CLASS}, .cs-char, .hce-char`,
  ).length;
}

/**
 * Core antigravity reveal: collapse unrevealed chars so the in-flow caret rides
 * the typing frontier. Two-line titles use a lead-line caret while the lead
 * types, then hand off to the accent-line caret.
 */
export function applyCaretRevealProgress(
  chars: HTMLElement[],
  carets: {
    lead?: HTMLElement | null;
    accent?: HTMLElement | null;
    single?: HTMLElement | null;
  },
  progress: number,
  leadLength = 0,
) {
  if (!chars.length) return;

  const p = gsap.utils.clamp(0, 1, progress);
  const revealed = Math.round(p * chars.length);
  const complete = p >= 0.999;
  const twoLine = leadLength > 0 && leadLength < chars.length;
  const leadCaret = carets.lead ?? null;
  const accentCaret = carets.accent ?? carets.single ?? null;

  chars.forEach((c, i) => {
    const show = complete || i < revealed;
    if (show) {
      gsap.set(c, {
        autoAlpha: 1,
        width: "auto",
        maxWidth: "none",
        overflow: "visible",
        paddingLeft: "",
        paddingRight: "",
        marginLeft: "",
        marginRight: "",
      });
    } else {
      gsap.set(c, {
        autoAlpha: 0,
        width: 0,
        maxWidth: 0,
        overflow: "hidden",
        paddingLeft: 0,
        paddingRight: 0,
        marginLeft: 0,
        marginRight: 0,
      });
    }
  });

  const hideCaret = (el: HTMLElement | null) => {
    if (!el) return;
    gsap.set(el, { autoAlpha: 0, scaleY: 0 });
    clearCaretBlink(el);
  };

  const showCaret = (el: HTMLElement | null, blink: boolean) => {
    if (!el) return;
    gsap.set(el, { autoAlpha: 1, scaleY: 1 });
    toggleCaretBlink(el, blink);
  };

  if (revealed === 0 && !complete) {
    hideCaret(leadCaret);
    hideCaret(accentCaret);
    return;
  }

  if (!twoLine) {
    showCaret(accentCaret, complete);
    hideCaret(leadCaret);
    return;
  }

  if (complete) {
    hideCaret(leadCaret);
    showCaret(accentCaret, true);
    return;
  }

  if (revealed <= leadLength) {
    showCaret(leadCaret, false);
    hideCaret(accentCaret);
    return;
  }

  hideCaret(leadCaret);
  showCaret(accentCaret, false);
}

/**
 * Apply a 0→1 reveal `progress` to a root containing `.cr-char` spans and one
 * `.cr-caret`. Pure `gsap.set` writes — caller drives timing (typically from a
 * pinned timeline's onUpdate). Idempotent.
 */
export function driveCaretReveal(root: HTMLElement | null, progress: number) {
  if (!root) return;
  const chars = gsap.utils.toArray<HTMLElement>(
    `.${CHAR_CLASS}, .cs-char, .hce-char`,
    root,
  );
  const leadLength = countLeadChars(root);
  applyCaretRevealProgress(
    chars,
    {
      lead: root.querySelector<HTMLElement>(".cr-caret--lead, .cs-caret--lead, .hce-cursor--lead"),
      accent:
        root.querySelector<HTMLElement>(".cr-caret--accent, .cs-caret--accent, .hce-cursor--accent") ??
        root.querySelector<HTMLElement>(`.${CARET_CLASS}, .cs-caret, .hce-cursor:not(.hce-cursor--lead)`),
    },
    progress,
    leadLength,
  );
}

/** Reset chars + carets to the reveal-safe resting state (all visible, blinking). */
export function resetCaretRevealResting(root: ParentNode, chars: HTMLElement[]) {
  chars.forEach((c) => {
    gsap.set(c, {
      autoAlpha: 1,
      width: "auto",
      maxWidth: "none",
      overflow: "visible",
      paddingLeft: "",
      paddingRight: "",
      marginLeft: "",
      marginRight: "",
    });
  });

  const leadCaret = root.querySelector<HTMLElement>(".cr-caret--lead, .cs-caret--lead, .hce-cursor--lead");
  const accentCaret =
    root.querySelector<HTMLElement>(".cr-caret--accent, .cs-caret--accent, .hce-cursor--accent") ??
    root.querySelector<HTMLElement>(`.${CARET_CLASS}, .cs-caret, .hce-cursor:not(.hce-cursor--lead)`);

  if (leadCaret) {
    gsap.set(leadCaret, { autoAlpha: 0, scaleY: 0 });
    clearCaretBlink(leadCaret);
  }
  if (accentCaret) {
    gsap.set(accentCaret, { autoAlpha: 1, scaleY: 1 });
    toggleCaretBlink(accentCaret, true);
  }
}

/** Caret gradient + blink — identical look to CaretScrub / HedCursorEntry. */
function CaretStyle() {
  return (
    <style>{`
      .${CHAR_CLASS} {
        display: inline-block;
        vertical-align: -0.02em;
        overflow: hidden;
      }
      .cr-line {
        display: block;
      }
      .cr-line--accent {
        margin-top: 0.06em;
      }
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
        will-change: transform, opacity;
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
