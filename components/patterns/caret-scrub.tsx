"use client";

import { useRef, type CSSProperties } from "react";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   CaretScrub — a two-tone headline whose characters reveal by SCROLL
   PROGRESS (scrubbed + reversible), with the site's blinking caret riding
   the reveal frontier and parking at the end when complete.

   Sibling of HedCursorEntry (which plays once with the caret parked at the
   end). Same caret look / blink rate / two-tone color logic.

   Reveal-safety: the resting DOM is ALL characters visible. The scrub hide
   only happens once GSAP runs inside the matchMedia branch — so no-JS,
   reduced-motion, and touch all show the full headline immediately.
   ============================================================ */

type Tone = "light" | "dark";

function chars(text: string, kind: "lead" | "accent", tone: Tone) {
  const leadColor = tone === "dark" ? "#f3f6ff" : "var(--color-navy)";
  const accentColor = tone === "dark" ? "#8ea6ff" : "var(--color-primary)";
  return [...text].map((ch, i) => (
    <span
      key={`${kind}-${i}`}
      className="cs-char inline-block"
      style={{ color: kind === "lead" ? leadColor : accentColor, whiteSpace: "pre" }}
      aria-hidden={ch === " "}
    >
      {ch === " " ? " " : ch}
    </span>
  ));
}

export function CaretScrub({
  lead,
  accent,
  as: As = "h2",
  align = "left",
  tone = "light",
  size = "clamp(28px, 4.2vw, 48px)",
  className = "",
  style,
  /** Scroll runway for the reveal. Larger = slower type. */
  endVh = 80,
}: {
  lead: string;
  accent: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  tone?: Tone;
  size?: string;
  className?: string;
  style?: CSSProperties;
  endVh?: number;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const charEls = gsap.utils.toArray<HTMLElement>(".cs-char", el);
      const caret = el.querySelector<HTMLElement>(".cs-caret");
      if (!charEls.length || !caret) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const total = charEls.length;
        gsap.set(charEls, { autoAlpha: 0 });
        gsap.set(caret, { autoAlpha: 1 });
        caret.classList.remove("cs-caret--blink");

        const placeCaret = (frontier: number) => {
          // Park the caret just after the last revealed char.
          const idx = Math.min(Math.max(frontier - 1, 0), total - 1);
          const target = charEls[idx];
          if (!target) return;
          const r = target.getBoundingClientRect();
          const er = el.getBoundingClientRect();
          gsap.set(caret, {
            x: r.right - er.left,
            y: r.top - er.top,
            height: r.height,
          });
        };

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          end: `+=${endVh}vh`,
          scrub: 1.1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const revealed = Math.round(self.progress * total);
            charEls.forEach((c, i) =>
              gsap.set(c, { autoAlpha: i < revealed ? 1 : 0 }),
            );
            placeCaret(revealed);
            // Blink only once fully typed; otherwise the caret tracks the frontier.
            caret.classList.toggle("cs-caret--blink", self.progress >= 0.999);
          },
        });
        placeCaret(0);

        return () => {
          st.kill();
          gsap.set(charEls, { autoAlpha: 1 });
          gsap.set(caret, { x: 0, y: 0, clearProps: "height" });
          caret.classList.add("cs-caret--blink");
        };
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [lead, accent] },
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
        <span className="cs-line block">{chars(lead, "lead", tone)}</span>
        <span className="cs-line relative mt-[0.06em] block">
          {chars(accent, "accent", tone)}
          <span className="cs-caret" aria-hidden />
        </span>
      </As>

      <style>{`
        .cs-caret {
          position: absolute;
          top: 0;
          left: 0;
          display: inline-block;
          width: clamp(2px, 0.12em, 4px);
          height: 0.92em;
          margin-left: clamp(3px, 0.08em, 6px);
          border-radius: 2px;
          background: linear-gradient(180deg, #0a0f4c 0%, #1e3a8a 38%, #2563eb 72%, #60a5fa 100%);
          box-shadow: 0 0 28px rgba(37, 99, 235, 0.32);
          transform-origin: bottom center;
          will-change: transform;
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
