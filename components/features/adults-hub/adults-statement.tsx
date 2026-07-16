"use client";

import { Fragment, useRef } from "react";
import { gsap, ScrollTrigger, useMotionMedia, registerGsap, M } from "@/lib/motion";

registerGsap();

/**
 * Clio-style horizontal statement (ref: ~/references/truus-awwwards,
 * components/HorizontalWords.jsx + app/styles/horizontal-words.css): the
 * paths statement as one giant nowrap Gotham line that travels right-to-left,
 * scrubbed to vertical scroll. The line starts off-screen right while the
 * section approaches (one viewport of scroll), then an inner 100svh frame
 * pins and the line finishes its travel (~1px of scroll per px of line).
 *
 * The Clio garnish, adapted to brand: letters sweep through a blues palette
 * (navy at the edges, royal at the center), inline-SVG doodles ride the line
 * (loop arrow into the first word, scribbled ring around "levels.", speech
 * bubble over "speaking.", strike through "wasted", exit arrow after
 * "effort.") drawing / popping in via containerAnimation triggers, and a
 * soft blue glow pulses behind the track. Letters elastic-bounce into place
 * as they cross the viewport, and a small supporting line sits centered
 * below.
 *
 * Resting state = final state: the desktop nowrap/absolute layout only
 * applies under `min-[900px]:motion-safe:`, so mobile / reduced-motion /
 * no-JS render the stacked centered statement block, doodles fully drawn.
 */

type DoodleKind = "arrowStart" | "ring" | "bubble" | "strike" | "arrowEnd";
type Word = { text: string; doodle?: DoodleKind };

const PHRASES: Word[][] = [
  [{ text: "Clear", doodle: "arrowStart" }, { text: "levels.", doodle: "ring" }],
  [{ text: "Better" }, { text: "speaking.", doodle: "bubble" }],
  [{ text: "Less" }, { text: "wasted", doodle: "strike" }, { text: "effort.", doodle: "arrowEnd" }],
];

const STATEMENT = PHRASES.map((words) => words.map((w) => w.text).join(" ")).join(" ");

/** Blues sweep — navy at the line's edges, royal blue at its center. */
const LETTER_TONES = [
  "text-[#0a0f4c]",
  "text-[#16246f]",
  "text-[#1e3a8a]",
  "text-[#1e43cf]",
  "text-[#2563eb]",
  "text-[#3b82f6]",
];

const TOTAL_LETTERS = PHRASES.flat().reduce((n, w) => n + w.text.length, 0);

/** Deterministic per-letter tone (SSR-safe) — one dark→bright→dark wave. */
const TONED_PHRASES = (() => {
  let gi = 0;
  return PHRASES.map((words) =>
    words.map((w) => ({
      ...w,
      letters: [...w.text].map((ch) => {
        const t = TOTAL_LETTERS > 1 ? gi / (TOTAL_LETTERS - 1) : 0;
        const wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        gi += 1;
        return { ch, tone: LETTER_TONES[Math.round(wave * (LETTER_TONES.length - 1))]! };
      }),
    })),
  );
})();

/* Doodles — stroke SVGs in brand blues, WP-replicable (inline, no assets).
   `.as-draw` paths draw in via DrawSVG; `.as-pop` stickers elastic-pop.
   The two arrows + bubble belong to the desktop travel composition, so they
   stay hidden in the stacked (mobile / reduced-motion) layout. */
const DOODLES: Record<DoodleKind, React.ReactNode> = {
  arrowStart: (
    <svg
      viewBox="0 0 386 127"
      fill="none"
      aria-hidden
      className="as-draw absolute bottom-[82%] right-[62%] hidden w-[2.4em] rotate-[6deg] text-[#2563eb] min-[900px]:motion-safe:block"
    >
      <path
        d="M2 123C9 35.9999 84.5 17 124 25.9999C217.764 47.3635 207 115 177.5 123C105.777 142.45 110.737 1.99991 232.5 2C310.5 2.00006 366.5 79 376 118"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M356.5 105.5L376 118L384 97"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  ring: (
    <svg
      viewBox="0 0 220 90"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
      className="as-draw absolute left-1/2 top-1/2 h-[165%] w-[118%] -translate-x-1/2 -translate-y-1/2 -rotate-2 text-[#3b82f6]"
    >
      <path
        d="M199 20C173 2 45 -2 17 30C-6 58 55 88 122 84C180 80 213 57 196 34C191 27 182 22 172 20"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  bubble: (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden
      className="as-pop absolute bottom-[88%] left-[62%] hidden w-[0.85em] -rotate-6 text-[#2563eb] min-[900px]:motion-safe:block"
    >
      <path
        d="M32 4C15 4 4 13 4 24C4 32 10 38 19 40L15 50L29 41C46 41 60 34 60 23C60 12 48 4 32 4Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="23" r="2.5" fill="currentColor" />
      <circle cx="32" cy="23" r="2.5" fill="currentColor" />
      <circle cx="42" cy="23" r="2.5" fill="currentColor" />
    </svg>
  ),
  strike: (
    <svg
      viewBox="0 0 200 30"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
      className="as-draw absolute left-1/2 top-[52%] h-[0.28em] w-[112%] -translate-x-1/2 text-[#60a5fa]"
    >
      <path
        d="M5 22C60 16 140 8 195 6"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M10 27C70 23 150 15 190 13"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  ),
  arrowEnd: (
    <svg
      viewBox="0 0 140 127"
      fill="none"
      aria-hidden
      className="as-draw absolute left-[104%] top-[30%] hidden w-[1.4em] text-[#2563eb] min-[900px]:motion-safe:block"
    >
      <path
        d="M2.03125 2.42188C100.469 2.42188 130.156 52.4219 118.437 125.078"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M99.6875 107.891L118.438 125.078L137.969 110.234"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export function AdultsStatement() {
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useMotionMedia(section, {
    desktop: () => {
      const frameEl = frame.current;
      const trackEl = track.current;
      if (!frameEl || !trackEl) return;

      const letters = gsap.utils.toArray<HTMLElement>(".as-letter", trackEl);

      // Entrance runs while the frame approaches (one viewport of scroll);
      // the pinned travel maps ~1:1 scroll px to line px so pace stays
      // constant across line lengths. Ends re-measure on refresh; the
      // timeline's internal durations keep the initial ratio (Clio does the
      // same and the drift on resize is negligible).
      const entranceDistance = window.innerHeight;
      const pinnedDistance = trackEl.scrollWidth;

      const scrollTween = gsap.timeline({
        scrollTrigger: {
          trigger: frameEl,
          start: "top bottom",
          end: () => `+=${window.innerHeight + trackEl.scrollWidth}`,
          scrub: M.scrubSlow,
          invalidateOnRefresh: true,
        },
      });

      scrollTween
        .fromTo(
          trackEl,
          { x: () => window.innerWidth },
          { x: () => window.innerWidth * 0.5, ease: "none", duration: entranceDistance },
        )
        .to(trackEl, {
          x: () => -(trackEl.scrollWidth - window.innerWidth * 0.5),
          ease: "none",
          duration: pinnedDistance,
        });

      const pin = ScrollTrigger.create({
        trigger: frameEl,
        start: "top top",
        end: () => `+=${trackEl.scrollWidth}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });

      const bounces = letters.map((letter) =>
        gsap.from(letter, {
          yPercent: gsap.utils.random(-250, 250),
          rotation: gsap.utils.random(-30, 30),
          ease: "elastic.out(1.2, 1)",
          scrollTrigger: {
            trigger: letter,
            containerAnimation: scrollTween,
            start: "left 90%",
            end: "left 50%",
            scrub: M.scrub,
          },
        }),
      );

      // Doodles: stroke paths draw in, stickers elastic-pop, as they cross.
      const draws = gsap.utils.toArray<SVGSVGElement>(".as-draw", trackEl).map((svg) =>
        gsap.from(svg.querySelectorAll("path"), {
          drawSVG: "0%",
          scrollTrigger: {
            trigger: svg,
            containerAnimation: scrollTween,
            start: "left 92%",
            end: "left 55%",
            scrub: M.scrub,
          },
        }),
      );
      const pops = gsap.utils.toArray<HTMLElement>(".as-pop", trackEl).map((el) =>
        gsap.from(el, {
          scale: 0,
          yPercent: -120,
          rotation: -24,
          transformOrigin: "20% 100%",
          ease: "elastic.out(1.2, 1)",
          scrollTrigger: {
            trigger: el,
            containerAnimation: scrollTween,
            start: "left 90%",
            end: "left 55%",
            scrub: M.scrub,
          },
        }),
      );

      // Background glow — slow breathing pulse + a drifting second blob.
      const glowA = gsap.to(".as-glow-a", {
        scale: 1.15,
        autoAlpha: 0.7,
        duration: 4.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      const glowB = gsap.to(".as-glow-b", {
        xPercent: 45,
        yPercent: -22,
        scale: 1.3,
        duration: 6.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Gotham loads after hydration on cold cache; the line's width (= pin
      // distance) must re-measure once real glyphs are in.
      let cancelled = false;
      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });

      return () => {
        cancelled = true;
        [...bounces, ...draws, ...pops].forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
        glowA.kill();
        glowB.kill();
        pin.kill();
        scrollTween.scrollTrigger?.kill();
        scrollTween.kill();
        gsap.set(trackEl, { clearProps: "transform" });
        gsap.set(letters, { clearProps: "transform" });
      };
    },
  });

  return (
    <section
      ref={section}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#f5f6fa] text-navy"
    >
      {/* Pinned frame — 100svh stage on desktop motion, normal flow otherwise */}
      <div
        ref={frame}
        className="relative px-6 py-[clamp(110px,15vw,200px)] min-[900px]:motion-safe:h-[100svh] min-[900px]:motion-safe:overflow-hidden min-[900px]:motion-safe:px-0 min-[900px]:motion-safe:py-0"
      >
        {/* Animated glow field — sits behind the track */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="as-glow-a absolute left-1/2 top-1/2 aspect-square w-[min(56vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full [background:radial-gradient(closest-side,rgba(37,99,235,0.20)_0%,rgba(37,99,235,0.07)_45%,transparent_72%)]" />
          <div className="as-glow-b absolute left-[30%] top-[38%] aspect-square w-[min(30vw,420px)] rounded-full [background:radial-gradient(closest-side,rgba(96,165,250,0.22)_0%,transparent_70%)]" />
        </div>

        {/* Track — gsap owns x; the giant nowrap line lives here */}
        <div
          ref={track}
          className="relative z-[1] min-[900px]:motion-safe:absolute min-[900px]:motion-safe:top-1/2 min-[900px]:motion-safe:-translate-y-1/2 min-[900px]:motion-safe:whitespace-nowrap min-[900px]:motion-safe:will-change-transform"
        >
          <h2
            aria-label={STATEMENT}
            className="mx-auto max-w-[820px] text-center font-[family-name:var(--font-gotham)] text-[clamp(30px,4.4vw,54px)] font-bold leading-[1.28] tracking-[-0.02em] min-[900px]:motion-safe:max-w-none min-[900px]:motion-safe:text-[9vw] min-[900px]:motion-safe:font-black min-[900px]:motion-safe:leading-none min-[900px]:motion-safe:tracking-[-0.03em]"
          >
            {/* Separator spaces live BETWEEN spans — a trailing space inside
                an inline-block is trimmed by line-end whitespace collapsing. */}
            {TONED_PHRASES.map((words, pi) => (
              <Fragment key={pi}>
                {pi > 0 ? " " : null}
                <span aria-hidden className="block min-[900px]:motion-safe:inline">
                  {words.map((word, wi) => (
                    <Fragment key={word.text + wi}>
                      {wi > 0 ? " " : null}
                      <span className="relative inline-block whitespace-nowrap">
                        {word.letters.map((l, ci) => (
                          <span key={ci} className={`as-letter inline-block ${l.tone}`}>
                            {l.ch}
                          </span>
                        ))}
                        {word.doodle ? DOODLES[word.doodle] : null}
                      </span>
                    </Fragment>
                  ))}
                </span>
              </Fragment>
            ))}
          </h2>
        </div>

        {/* Supporting line — centered under the track (Clio bottom-text) */}
        <div className="relative mt-[clamp(28px,4vw,40px)] text-center min-[900px]:motion-safe:absolute min-[900px]:motion-safe:left-1/2 min-[900px]:motion-safe:top-1/2 min-[900px]:motion-safe:z-20 min-[900px]:motion-safe:mt-0 min-[900px]:motion-safe:w-max min-[900px]:motion-safe:max-w-[560px] min-[900px]:motion-safe:-translate-x-1/2 min-[900px]:motion-safe:translate-y-[9em]">
          <p className="mx-auto max-w-[560px] font-[family-name:var(--font-inter)] text-[clamp(14px,1.3vw,17px)] leading-[1.55] text-text-muted">
            A learning path that works around work, goals, and a full schedule.
          </p>
        </div>
      </div>
    </section>
  );
}
