"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { registerGsap, gsap, useGSAP, useMotionMedia, M, ScrollTrigger } from "@/lib/motion";
import { CaretRevealText, driveCaretReveal } from "@/components/patterns/caret-reveal";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { LuCheck, LuCircleCheck, LuTriangleAlert } from "react-icons/lu";

registerGsap();

const TITLE_SOLID = "Who it's";
const TITLE_GHOST = "for";
const SUB =
  "This is not the main full course. It is the speaking layer that helps English stay active and more usable.";
const LEDE =
  "A lighter format for adults who need more live speaking, not another full course.";
const TAGS = ["Some base", "Speaking practice", "Not full course"];

/** Card scale origin sits on the center rail */
const CARD_ORIGIN = { left: "100% 50%", right: "0% 50%" } as const;

type StepDef = {
  id: string;
  side: "left" | "right";
  body: string;
  group?: string;
  label?: string;
  kind?: "default" | "good" | "warn";
};

const TIMELINE: StepDef[] = [
  {
    id: "b0",
    side: "left",
    group: "Speaking Club is best for adults who:",
    body: "already have some English to work with",
  },
  { id: "b1", side: "right", body: "need more comfort speaking aloud" },
  { id: "b2", side: "left", body: "benefit from regular extra speaking practice" },
  {
    id: "b3",
    side: "right",
    body: "want to stay active between courses or alongside a main course",
  },
  {
    id: "u0",
    side: "left",
    group: "It is especially useful for learners who want:",
    body: "more speaking exposure without another full course commitment",
  },
  { id: "u1", side: "right", body: "a lighter format with clear purpose" },
  { id: "u2", side: "left", body: "a better complement to their main learning path" },
  {
    id: "good",
    side: "right",
    kind: "good",
    label: "Best fit if",
    body: "You already have some base and what is missing is more live speaking confidence.",
  },
  {
    id: "warn",
    side: "left",
    kind: "warn",
    label: "Less ideal if",
    body: "You need the full structured route from the beginning. In that case, the Adults English Course is usually the better first step.",
  },
];

function RevealWords({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, i) =>
        part.match(/^\s+$/) ? (
          part
        ) : (
          <span key={i} className="wh-word inline-block">
            {part}
          </span>
        ),
      )}
    </>
  );
}

function TagPill({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span
      className={`wh-tag inline-flex rounded-full border px-4 py-2 font-[var(--font-inter),sans-serif] text-[12px] font-medium tracking-[0.04em] ${
        active
          ? "border-[var(--color-navy)] bg-[var(--color-navy)] text-white"
          : "border-[rgba(10,15,76,0.18)] bg-white text-[var(--color-navy)]"
      }`}
    >
      {label}
    </span>
  );
}

function TimelineCard({ step, large = false }: { step: StepDef; large?: boolean }) {
  const isGood = step.kind === "good";
  const isWarn = step.kind === "warn";

  return (
    <article
      className={`wh-step-card shadow-[0_24px_60px_-28px_rgba(10,15,76,0.18)] will-change-[transform,filter,opacity] ${
        large
          ? "rounded-[clamp(22px,2.4vw,28px)] p-[clamp(28px,3.2vw,40px)]"
          : "rounded-[20px] p-[clamp(18px,2vw,24px)] shadow-[0_20px_50px_-32px_rgba(10,15,76,0.14)]"
      } ${
        isGood
          ? "bg-[linear-gradient(150deg,#2f5cff_0%,#1d3fd6_100%)] text-white"
          : isWarn
            ? "border border-[rgba(10,15,76,0.1)] bg-white"
            : "border border-[rgba(10,15,76,0.08)] bg-white"
      }`}
    >
      {step.group && (
        <p
          className={`mb-3 font-[var(--font-inter),sans-serif] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)] ${
            large ? "text-[11px]" : "mb-2 text-[10px]"
          }`}
        >
          {step.group}
        </p>
      )}
      {step.label && (
        <div className={`flex items-center gap-2.5 ${large ? "mb-3" : "mb-2"}`}>
          {isGood && <LuCircleCheck size={large ? 20 : 16} aria-hidden />}
          {isWarn && (
            <LuTriangleAlert
              size={large ? 20 : 16}
              className="text-[var(--color-text-muted)]"
              aria-hidden
            />
          )}
          <span
            className={`font-[var(--font-gotham),sans-serif] font-bold ${
              large ? "text-[clamp(16px,1.6vw,20px)]" : "text-[14px]"
            } ${isGood ? "text-white" : "text-[var(--color-navy)]"}`}
          >
            {step.label}
          </span>
        </div>
      )}
      <div className={`flex items-start ${large ? "gap-3.5" : "gap-2.5"}`}>
        {!step.label && (
          <span
            className={`grid shrink-0 place-content-center rounded-full bg-[rgba(37,99,235,0.1)] text-[var(--color-primary)] ${
              large ? "mt-1 h-7 w-7" : "mt-0.5 h-5 w-5"
            }`}
          >
            <LuCheck size={large ? 16 : 12} strokeWidth={2.25} aria-hidden />
          </span>
        )}
        <p
          className={`m-0 leading-[1.45] ${
            large
              ? "font-[var(--font-gotham),sans-serif] text-[clamp(22px,2.6vw,32px)] font-bold tracking-[-0.02em]"
              : "text-[clamp(14px,1.4vw,16px)] leading-[1.55]"
          } ${isGood ? "text-[rgba(255,255,255,0.93)]" : "text-[var(--color-text)]"}`}
        >
          {step.body}
        </p>
      </div>
    </article>
  );
}

function chunkPairs<T>(items: T[]): T[][] {
  const pairs: T[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    pairs.push(items.slice(i, i + 2));
  }
  return pairs;
}

function DesktopIntro() {
  return (
    <div className="wh-intro-inner relative z-[2] mx-auto flex min-h-[inherit] w-full max-w-[1200px] flex-col justify-center will-change-[transform,opacity]">
      <div className="wh-intro-head will-change-[transform,opacity]">
        <div className="wh-intro-secondary flex flex-wrap gap-2.5">
          {TAGS.map((tag, i) => (
            <TagPill key={tag} label={tag} active={i === 0} />
          ))}
        </div>

        <div className="wh-intro-title mt-[clamp(24px,4vh,44px)] origin-top-left">
          <h2
            className="wh-title-solid m-0 font-[var(--font-gotham),sans-serif] text-[clamp(52px,9vw,120px)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[var(--color-navy)]"
            style={{ transformOrigin: "0% 0%" }}
          >
            <CaretRevealText lead={TITLE_SOLID} />
          </h2>
          <p
            aria-hidden
            className="wh-title-ghost m-0 -mt-1 font-[var(--font-gotham),sans-serif] text-[clamp(52px,9vw,120px)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[rgba(10,15,76,0.09)]"
          >
            {TITLE_GHOST}
          </p>
        </div>
      </div>

      <div
        className="wh-intro-secondary wh-body-copy mt-[clamp(20px,3vh,32px)] max-w-[min(820px,88%)]"
        style={{ transformOrigin: "0% 50%" }}
      >
        <p className="m-0 text-[clamp(15px,1.45vw,18px)] leading-[1.65] text-[var(--color-text-muted)]">
          <RevealWords text={SUB} />
        </p>
      </div>
    </div>
  );
}

export function ScWho() {
  const root = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const outroPinRef = useRef<HTMLDivElement>(null);

  // Main dual-pin intro→timeline→outro sequence: the one exact-match desktop
  // query folds into useMotionMedia's `desktop` branch. Bespoke camera-rig-
  // style body moves in unchanged (do not redesign). Both pins stay direct
  // gsap.timeline() rather than pinnedTimeline: they rely on `onLeave` /
  // `onEnterBack` / `onUpdate` scrollTrigger callbacks (drive the intro→
  // timeline handoff, bloom propagation, and the scroll-tip line draw), none
  // of which pinnedTimeline's typed options expose.
  useMotionMedia(
    root,
    {
      desktop: () => {
        const scope = root.current;
        if (!scope) return;
        const introEl = introRef.current;
        const timelineEl = timelineRef.current;
        const outroPinEl = outroPinRef.current;
        if (!introEl || !timelineEl || !outroPinEl) return;

        const tags = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".wh-desktop .wh-tag"));
        const titleSolid = scope.querySelector<HTMLElement>(".wh-title-solid");
        const titleGhost = scope.querySelector<HTMLElement>(".wh-title-ghost");
        const bodyCopy = scope.querySelector<HTMLElement>(".wh-body-copy");
        const bodyWords = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".wh-body-copy .wh-word"),
        );
        const introInner = scope.querySelector<HTMLElement>(".wh-intro-inner");
        const introHead = scope.querySelector<HTMLElement>(".wh-intro-head");
        const bgIntro = scope.querySelector<HTMLElement>(".wh-bg-intro");
        const bgTimeline = scope.querySelector<HTMLElement>(".wh-bg-timeline");
        const bgOutro = scope.querySelector<HTMLElement>(".wh-bg-outro");
        const bloomTimeline = scope.querySelector<HTMLElement>(".wh-bg-bloom-timeline");
        const bloomOutro = scope.querySelector<HTMLElement>(".wh-bg-bloom-outro");
        const bgLayer = scope.querySelector<HTMLElement>(".wh-bg");
        const outroLedeWrap = scope.querySelector<HTMLElement>(".wh-outro-lede-wrap");
        const outroWords = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".wh-outro-lede .wh-word"),
        );
        const outroCtas = scope.querySelector<HTMLElement>(".wh-ctas");
        const lineTrack = scope.querySelector<HTMLElement>(".wh-desktop .wh-line-track");
        const lineDraw = scope.querySelector<HTMLElement>(".wh-desktop .wh-line-draw");
        const dots = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".wh-desktop .wh-dot"));
        const steps = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".wh-desktop .wh-step"));

        const SR = { opacity: 0.1, blur: 4, rotation: 3 };
        const cardEase = gsap.parseEase("back.out(1.65)");
        const dotEase = gsap.parseEase("back.out(2.4)");

        gsap.set(tags, { autoAlpha: 0, y: 14 });
        gsap.set(titleSolid, { rotate: SR.rotation, transformOrigin: "0% 50%" });
        // Title now reveals via the antigravity cursor (char-by-char + caret),
        // driven by this same pinned timeline — no separate ScrollTrigger.
        driveCaretReveal(titleSolid, 0);
        gsap.set(titleGhost, { autoAlpha: 0, y: 24 });
        gsap.set(bodyCopy, { rotate: SR.rotation, transformOrigin: "0% 50%" });
        gsap.set(bodyWords, { opacity: SR.opacity, filter: `blur(${SR.blur}px)`, y: 12 });
        if (introInner) gsap.set(introInner, { transformOrigin: "0% 0%", y: 0, opacity: 1 });
        if (introHead) gsap.set(introHead, { autoAlpha: 1, y: 0 });
        gsap.set(introEl, { autoAlpha: 1 });
        if (bgIntro) gsap.set(bgIntro, { autoAlpha: 1 });
        if (bgTimeline) gsap.set(bgTimeline, { autoAlpha: 0 });
        if (bgOutro) gsap.set(bgOutro, { autoAlpha: 0 });
        const resetBloom = (el: HTMLElement | null) => {
          if (!el) return;
          gsap.set(el, {
            autoAlpha: 0,
            scale: 1,
            transformOrigin: "50% 50%",
            backgroundColor: "var(--color-primary)",
            borderColor: "white",
            boxShadow: "0 0 16px 5px rgba(37,99,235,0.42)",
          });
        };
        resetBloom(bloomTimeline);
        resetBloom(bloomOutro);
        if (outroLedeWrap) gsap.set(outroLedeWrap, { rotate: SR.rotation, transformOrigin: "0% 50%" });
        if (outroWords.length) {
          gsap.set(outroWords, { opacity: SR.opacity, filter: `blur(${SR.blur}px)`, y: 18 });
        }
        if (outroCtas) gsap.set(outroCtas, { autoAlpha: 0, y: 20 });
        gsap.set(timelineEl, { autoAlpha: 0 });
        gsap.set(dots, { scale: 0, transformOrigin: "50% 50%" });

        const lastDot = dots[dots.length - 1];

        let introActive = true;
        let handoffActive = false;
        const BLOOM_SCALE = 320;
        const INTRO_BLOOM_DUR = 0.14;
        let bloomAnchor: { x: number; y: number } | null = null;

        const REVEAL_END = 0.34;
        const TITLE_HOLD_END = 0.52;
        const TITLE_FADE_END = 0.61;
        const BODY_FADE_END = 0.67;
        const BLOOM_START = BODY_FADE_END;
        const HANDOFF = BLOOM_START + INTRO_BLOOM_DUR;

        const captureBloomAnchor = () => {
          if (!lastDot || !bgLayer || bloomAnchor) return;
          const dr = lastDot.getBoundingClientRect();
          const br = bgLayer.getBoundingClientRect();
          bloomAnchor = {
            x: dr.left - br.left + dr.width / 2,
            y: dr.top - br.top + dr.height / 2,
          };
        };

        const syncIntroBloom = () => {
          if (!bloomTimeline) return;
          gsap.set(bloomTimeline, { left: "50%", top: "58%", xPercent: -50, yPercent: -50 });
        };

        const syncOutroBloom = () => {
          if (!bloomOutro) return;
          if (bloomAnchor) {
            gsap.set(bloomOutro, {
              left: bloomAnchor.x,
              top: bloomAnchor.y,
              xPercent: -50,
              yPercent: -50,
            });
            return;
          }
          if (!lastDot || !bgLayer) {
            gsap.set(bloomOutro, { left: "50%", top: "42%", xPercent: -50, yPercent: -50 });
            return;
          }
          const dr = lastDot.getBoundingClientRect();
          const br = bgLayer.getBoundingClientRect();
          const inView = dr.bottom > 0 && dr.top < window.innerHeight;
          if (inView) {
            gsap.set(bloomOutro, {
              left: dr.left - br.left + dr.width / 2,
              top: dr.top - br.top + dr.height / 2,
              xPercent: -50,
              yPercent: -50,
            });
          } else {
            gsap.set(bloomOutro, { left: "50%", top: "42%", xPercent: -50, yPercent: -50 });
          }
        };

        const propagateBg = (
          tl: gsap.core.Timeline,
          bloom: HTMLElement | null,
          opts: {
            sync: () => void;
            at: number;
            duration: number;
            reveal: HTMLElement | null;
            hide: HTMLElement | null;
            toColor: string;
            toBorder?: string;
            fromBorder?: string;
            onDone?: () => void;
          },
        ) => {
          const { sync, at, duration, reveal, hide, toColor, toBorder, fromBorder, onDone } = opts;
          if (!bloom) {
            if (onDone) tl.call(onDone, [], at);
            return;
          }
          tl.call(sync, [], at);
          tl.set(
            bloom,
            {
              autoAlpha: 1,
              scale: 1,
              backgroundColor: "var(--color-primary)",
              borderColor: fromBorder ?? "white",
              boxShadow: "0 0 16px 5px rgba(37,99,235,0.42)",
            },
            at,
          );
          tl.to(
            bloom,
            {
              scale: BLOOM_SCALE,
              backgroundColor: toColor,
              borderColor: toBorder ?? toColor,
              boxShadow: "0 0 0 transparent",
              ease: "none",
              duration,
            },
            at,
          );
          tl.call(
            () => {
              if (reveal) gsap.set(reveal, { autoAlpha: 1 });
              if (hide) gsap.set(hide, { autoAlpha: 0 });
              resetBloom(bloom);
              onDone?.();
            },
            [],
            at + duration + 0.001,
          );
        };

        const lockRevealComplete = () => {
          gsap.set(bodyWords, { opacity: 1, filter: "blur(0px)", y: 0, rotate: 0 });
          driveCaretReveal(titleSolid, 1);
          gsap.set([titleSolid, bodyCopy], { rotate: 0 });
          gsap.set(titleGhost, { autoAlpha: 1, y: 0 });
          gsap.set(tags, { autoAlpha: 1, y: 0 });
        };

        const hideCard = (wrap: HTMLElement, side: "left" | "right") => {
          gsap.set(wrap, {
            autoAlpha: 0,
            scale: 0,
            x: 0,
            filter: "blur(8px)",
            transformOrigin: CARD_ORIGIN[side],
          });
        };

        steps.forEach((step) => {
          const wrap = step.querySelector<HTMLElement>(".wh-step-card-wrap");
          const side = step.dataset.side as "left" | "right";
          if (wrap) hideCard(wrap, side);
        });

        let lineStartY = 0;
        let lineSpan = 1;
        let dotYs: number[] = [];

        const dotYInTimeline = (dot: HTMLElement) => {
          const tr = timelineEl.getBoundingClientRect();
          const dr = dot.getBoundingClientRect();
          return dr.top - tr.top + dr.height / 2;
        };

        const syncLine = () => {
          if (!dots.length || !lineTrack || !lineDraw) return;

          lineStartY = dotYInTimeline(dots[0]);
          const lineEndY = dotYInTimeline(dots[dots.length - 1]);
          lineSpan = Math.max(1, lineEndY - lineStartY);

          gsap.set(lineTrack, { top: lineStartY, height: lineSpan });
          gsap.set(lineDraw, { top: lineStartY, height: 0 });

          dotYs = dots.map(dotYInTimeline);
        };

        /** Line tip follows scroll position — stays in sync with what's on screen */
        const getTipY = () => {
          const tr = timelineEl.getBoundingClientRect();
          const timelineDocTop = tr.top + window.scrollY;
          const drawHeadDocY = window.scrollY + window.innerHeight * 0.62;
          return gsap.utils.clamp(lineStartY, lineStartY + lineSpan, drawHeadDocY - timelineDocTop);
        };

        const updateTimeline = () => {
          if (!lineDraw || introActive) return;

          const tipY = getTipY();
          const drawH = tipY - lineStartY;
          lineDraw.style.height = `${drawH}px`;

          const CARD_REVEAL_PX = 48;

          dots.forEach((dot, i) => {
            const distPast = tipY - dotYs[i];
            if (distPast < -4) {
              gsap.set(dot, { scale: 0 });
            } else {
              const t = gsap.utils.clamp(0, 1, (distPast + 4) / 22);
              gsap.set(dot, { scale: dotEase(t) });
            }
          });

          steps.forEach((step, i) => {
            const wrap = step.querySelector<HTMLElement>(".wh-step-card-wrap");
            const side = step.dataset.side as "left" | "right";
            if (!wrap) return;

            const distPast = tipY - dotYs[i];
            if (distPast < 0) {
              hideCard(wrap, side);
              return;
            }

            const raw = gsap.utils.clamp(0, 1, distPast / CARD_REVEAL_PX);
            const t = cardEase(raw);
            gsap.set(wrap, {
              autoAlpha: Math.min(1, raw * 1.2),
              scale: t,
              x: 0,
              filter: `blur(${8 * (1 - t)}px)`,
              transformOrigin: CARD_ORIGIN[side],
            });
          });

          if (drawH >= lineSpan - 4) {
            captureBloomAnchor();
          }
        };

        const finishIntro = () => {
          if (introEl.style.display === "none") return;
          introTl.progress(1);
          introTl.pause();
          gsap.set(introEl, { display: "none" });
          requestAnimationFrame(() => ScrollTrigger.refresh());
        };

        const applyHandoff = (active: boolean) => {
          if (active === handoffActive) return;
          handoffActive = active;
          if (active) {
            introActive = false;
            gsap.set(timelineEl, { autoAlpha: 1, marginTop: "calc(-100svh)" });
            gsap.set(introEl, { autoAlpha: 0 });
            timelineEl.classList.add("wh-on-navy");
            sectionRef.current?.classList.add("wh-on-navy");
            syncLine();
            updateTimeline();
            return;
          }
          introActive = true;
          gsap.set(timelineEl, { autoAlpha: 0, marginTop: 0 });
          gsap.set(introEl, { autoAlpha: 1 });
          timelineEl.classList.remove("wh-on-navy");
          sectionRef.current?.classList.remove("wh-on-navy");
        };

        // Intro pins first — timeline + navy bg reveal during handoff
        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: introEl,
            start: "top top",
            end: "+=920",
            pin: true,
            pinSpacing: true,
            scrub: 0.35,
            anticipatePin: 1,
            onLeave: finishIntro,
            onEnterBack: () => {
              introActive = true;
              handoffActive = false;
              introTl.play(0);
              gsap.set(introEl, { display: "", autoAlpha: 1 });
              if (introHead) gsap.set(introHead, { autoAlpha: 1, y: 0 });
              if (bodyCopy) gsap.set(bodyCopy, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
              gsap.set(timelineEl, { autoAlpha: 0, marginTop: 0 });
              timelineEl.classList.remove("wh-on-navy");
              sectionRef.current?.classList.remove("wh-on-navy");
              if (bgIntro) gsap.set(bgIntro, { autoAlpha: 1 });
              if (bgTimeline) gsap.set(bgTimeline, { autoAlpha: 0 });
              if (bgOutro) gsap.set(bgOutro, { autoAlpha: 0 });
              resetBloom(bloomTimeline);
              resetBloom(bloomOutro);
              bloomAnchor = null;
              if (outroLedeWrap) gsap.set(outroLedeWrap, { rotate: SR.rotation });
              if (outroWords.length) {
                gsap.set(outroWords, { opacity: SR.opacity, filter: `blur(${SR.blur}px)`, y: 18 });
              }
              if (outroCtas) gsap.set(outroCtas, { autoAlpha: 0, y: 20 });
              if (lineTrack) gsap.set(lineTrack, { autoAlpha: 1 });
              if (lineDraw) gsap.set(lineDraw, { autoAlpha: 1 });
            },
            onUpdate(self) {
              const p = self.progress;
              introEl.dataset.pinProgress = p.toFixed(3);

              if (p >= REVEAL_END && p < TITLE_HOLD_END) {
                lockRevealComplete();
              }

              applyHandoff(p >= HANDOFF - 0.008);

              if (p >= 0.999) {
                finishIntro();
              }
            },
          },
        });

        introTl.to(tags, { autoAlpha: 1, y: 0, ease: "none", duration: 0.05, stagger: 0.014 }, 0);
        introTl.fromTo(
          titleSolid,
          { rotate: SR.rotation },
          { rotate: 0, ease: "none", duration: 0.12 },
          0.04,
        );
        // Cursor reveal: type the title in char-by-char with the caret riding
        // the frontier, mapped onto the same window the word-reveal used.
        const titleP = { p: 0 };
        introTl.to(
          titleP,
          {
            p: 1,
            ease: "none",
            duration: 0.14,
            onUpdate: () => driveCaretReveal(titleSolid, titleP.p),
          },
          0.04,
        );
        introTl.to(titleGhost, { autoAlpha: 1, y: 0, ease: "none", duration: 0.08 }, 0.14);
        introTl.fromTo(
          bodyCopy,
          { autoAlpha: 0, y: 20, rotate: SR.rotation, filter: `blur(${SR.blur}px)` },
          { autoAlpha: 1, y: 0, rotate: 0, filter: "blur(0px)", ease: "none", duration: 0.1 },
          0.22,
        );
        introTl.set(bodyWords, { opacity: 1, filter: "blur(0px)", y: 0 }, 0.22);
        introTl.call(lockRevealComplete, [], REVEAL_END);
        introTl.to({}, { duration: TITLE_HOLD_END - REVEAL_END }, REVEAL_END);

        if (introHead) {
          introTl.to(
            introHead,
            { autoAlpha: 0, y: -32, ease: "power2.in", duration: TITLE_FADE_END - TITLE_HOLD_END },
            TITLE_HOLD_END,
          );
        }
        if (bodyCopy) {
          introTl.to(
            bodyCopy,
            { autoAlpha: 0, y: -20, filter: "blur(6px)", ease: "power2.in", duration: BODY_FADE_END - TITLE_FADE_END },
            TITLE_FADE_END,
          );
        }

        propagateBg(introTl, bloomTimeline, {
          sync: syncIntroBloom,
          at: BLOOM_START,
          duration: INTRO_BLOOM_DUR,
          reveal: bgTimeline,
          hide: bgIntro,
          toColor: "var(--color-navy)",
          toBorder: "var(--color-navy)",
        });

        introTl.to({}, { duration: 1 - HANDOFF - 0.04 }, HANDOFF);

        const OUTRO_HOLD_END = 0.14;
        const OUTRO_BLOOM_END = 0.42;
        const OUTRO_TEXT_END = 0.72;
        const OUTRO_CTA_START = 0.76;
        const OUTRO_BLOOM_START = OUTRO_HOLD_END;
        const OUTRO_BLOOM_DUR = OUTRO_BLOOM_END - OUTRO_HOLD_END;

        const outroTl = gsap.timeline({
          scrollTrigger: {
            trigger: outroPinEl,
            start: "top top",
            end: "+=980",
            pin: true,
            pinSpacing: true,
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: syncOutroBloom,
            onEnter: syncOutroBloom,
            onUpdate(self) {
              outroPinEl.dataset.pinProgress = self.progress.toFixed(3);
            },
          },
        });

        // Hold — first scrolls pin but nothing animates yet
        outroTl.to({}, { duration: OUTRO_HOLD_END }, 0);

        propagateBg(outroTl, bloomOutro, {
          sync: syncOutroBloom,
          at: OUTRO_BLOOM_START,
          duration: OUTRO_BLOOM_DUR,
          reveal: bgOutro,
          hide: bgTimeline,
          toColor: "var(--color-blue-soft)",
          fromBorder: "var(--color-navy)",
        });

        if (lineTrack && lineDraw) {
          outroTl.to(
            [lineTrack, lineDraw],
            { autoAlpha: 0, ease: "none", duration: 0.08 },
            OUTRO_BLOOM_START + 0.04,
          );
        }
        if (lastDot) {
          outroTl.to(
            lastDot,
            { scale: 0, autoAlpha: 0, ease: "none", duration: 0.08 },
            OUTRO_BLOOM_START + 0.04,
          );
        }

        if (outroLedeWrap) {
          outroTl.fromTo(
            outroLedeWrap,
            { rotate: SR.rotation },
            {
              rotate: 0,
              ease: "none",
              duration: OUTRO_TEXT_END - OUTRO_BLOOM_END - 0.04,
            },
            OUTRO_BLOOM_END + 0.04,
          );
        }
        if (outroWords.length) {
          outroTl.fromTo(
            outroWords,
            { opacity: SR.opacity, filter: `blur(${SR.blur}px)`, y: 18 },
            {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              ease: "none",
              duration: 0.48,
              stagger: { each: 0.04, from: "start" },
            },
            OUTRO_BLOOM_END + 0.06,
          );
        }
        if (outroCtas) {
          outroTl.to(outroCtas, { autoAlpha: 1, y: 0, ease: "none", duration: 0.12 }, OUTRO_CTA_START);
        }
        outroTl.to({}, { duration: 1 - OUTRO_CTA_START - 0.12 }, OUTRO_CTA_START + 0.12);

        // Phase 2 — line tip + cards track scroll position through timeline
        ScrollTrigger.create({
          trigger: timelineEl,
          start: "top bottom",
          end: "bottom top",
          invalidateOnRefresh: true,
          onRefresh: () => {
            syncLine();
            updateTimeline();
          },
          onUpdate: () => updateTimeline(),
        });

        syncLine();
        updateTimeline();

        requestAnimationFrame(() => {
          syncLine();
          updateTimeline();
          ScrollTrigger.refresh();
        });
      },
    },
    [],
  );

  // The mobile+motion query is its own animated experience (not a static
  // fallback), and the reduce-only query (no width clause) targets the
  // `.wh-desktop` markup specifically by toggling the `wh-static` class —
  // folding either onto useMotionMedia's `static` (which also matches
  // mobile+motion) would wrongly swap mobile visitors onto the desktop
  // static-fallback markup instead of the `.wh-mobile` block. Kept as a
  // direct gsap.matchMedia.
  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();

      mm.add("(max-width: 899px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(
          scope.querySelectorAll(".wh-mobile [data-reveal]"),
        );
        if (!items.length) return;
        gsap.from(items, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: { trigger: scope.querySelector(".wh-mobile"), start: "top 82%", once: true },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        scope.classList.add("wh-static");
        sectionRef.current?.classList.add("wh-on-navy");
        gsap.set(scope.querySelector(".wh-bg-intro"), { autoAlpha: 0 });
        gsap.set(scope.querySelector(".wh-bg-timeline"), { autoAlpha: 1 });
        gsap.set(scope.querySelector(".wh-bg-outro"), { autoAlpha: 1 });
        gsap.set(scope.querySelector(".wh-outro-lede-wrap"), { rotate: 0 });
        gsap.set(scope.querySelectorAll(".wh-outro-lede .wh-word"), {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
        });
        gsap.set(scope.querySelector(".wh-ctas"), { autoAlpha: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="who"
      ref={sectionRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#f3f6ff] text-[var(--color-text)]"
    >
      <div ref={root} className="wh-root relative">
        <div className="wh-bg pointer-events-none absolute inset-0 z-0 overflow-hidden [.wh-static_&]:hidden" aria-hidden>
          <div className="wh-bg-intro absolute inset-0 bg-[#f3f6ff]" />
          <div className="wh-bg-timeline absolute inset-0 bg-[var(--color-navy)] opacity-0" />
          <div className="wh-bg-outro absolute inset-0 bg-[var(--color-blue-soft)] opacity-0" />
          <div
            className="wh-bg-bloom-timeline absolute z-[3] h-4 w-4 rounded-full border-[3px] border-white bg-[var(--color-primary)] opacity-0 shadow-[0_0_16px_5px_rgba(37,99,235,0.42)] will-change-transform"
            aria-hidden
          />
          <div
            className="wh-bg-bloom-outro absolute z-[3] h-4 w-4 rounded-full border-[3px] border-white bg-[var(--color-primary)] opacity-0 shadow-[0_0_16px_5px_rgba(37,99,235,0.42)] will-change-transform"
            aria-hidden
          />
        </div>

        {/* ── DESKTOP: intro pin → timeline ── */}
        <div className="wh-desktop relative z-[1] hidden min-[900px]:block [.wh-static_&]:!hidden">
          <div
            ref={introRef}
            className="wh-intro wh-intro-shell relative z-20 flex min-h-[100svh] items-center overflow-hidden px-[clamp(28px,4vw,64px)]"
          >
            <DesktopIntro />
          </div>

          <div
            ref={timelineRef}
            className="wh-timeline relative z-10 mx-auto w-full max-w-[1200px] px-[clamp(28px,4vw,64px)] pb-[clamp(48px,8vh,80px)]"
          >
            {/* Center timeline — faint track + scroll-drawn line (first dot → last dot) */}
            <div
              className="wh-line-track pointer-events-none absolute left-1/2 z-[1] w-[3px] -translate-x-1/2 rounded-full bg-[rgba(37,99,235,0.2)] [.wh-on-navy_&]:bg-[rgba(255,255,255,0.16)]"
              aria-hidden
            />
            <div
              className="wh-line-draw pointer-events-none absolute left-1/2 z-[2] w-[3px] -translate-x-1/2 rounded-full bg-[var(--color-primary)] shadow-[0_0_14px_3px_rgba(37,99,235,0.5)] [.wh-on-navy_&]:shadow-[0_0_18px_4px_rgba(37,99,235,0.65)]"
              aria-hidden
            />

            {chunkPairs(TIMELINE).map((pair, pairIndex) => (
              <div
                key={`pair-${pairIndex}`}
                className={`wh-pair relative h-[100dvh] ${
                  pair.length === 2 ? "grid grid-rows-2" : "flex items-center"
                }`}
              >
                {pair.map((step) => (
                  <div
                    key={step.id}
                    data-side={step.side}
                    className={`wh-step relative w-full ${pair.length === 2 ? "h-full min-h-0" : "h-[50dvh]"}`}
                  >
                    <span
                      className="wh-dot absolute top-1/2 left-1/2 z-[3] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-[var(--color-primary)] shadow-[0_0_16px_5px_rgba(37,99,235,0.42)] [.wh-on-navy_&]:border-[var(--color-navy)]"
                      aria-hidden
                    />
                    <div
                      className={`wh-step-card-wrap invisible absolute top-1/2 -translate-y-1/2 opacity-0 will-change-[transform,filter,opacity] ${
                        step.side === "left"
                          ? "right-[calc(50%+24px)] w-[min(calc(50%-56px),480px)]"
                          : "left-[calc(50%+24px)] w-[min(calc(50%-56px),480px)]"
                      }`}
                    >
                      <TimelineCard step={step} large />
                    </div>
                  </div>
                ))}
              </div>
            ))}

          </div>

          {/* ── Outro pin: last dot → bg wash → S2 word reveal → CTAs ── */}
          <div
            ref={outroPinRef}
            className="wh-outro-pin relative flex min-h-[100svh] items-center justify-center overflow-hidden px-[clamp(28px,4vw,64px)]"
          >
            <div className="wh-timeline-outro relative z-10 flex w-full max-w-[900px] flex-col items-center text-center">
              <div className="wh-outro-lede-wrap max-w-[min(720px,88vw)]">
                <p className="wh-outro-lede m-0 font-[var(--font-gotham),sans-serif] text-[clamp(22px,3vw,34px)] font-bold leading-[1.22] tracking-[-0.02em] text-[var(--color-navy)]">
                  <RevealWords text={LEDE} />
                </p>
              </div>
              <div className="wh-ctas mt-[clamp(32px,5vh,48px)] flex flex-wrap items-center justify-center gap-3.5">
                <Button variant="primary">Enroll Now</Button>
                <Button variant="ghost" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
              </div>
            </div>
          </div>
        </div>

        {/* static fallback */}
        <div className="hidden [.wh-static_&]:block">
          <div className="mx-auto max-w-[800px] px-6 py-20">
            <CaretScrub
              lead="Who it's "
              accent="for"
              size="3rem"
              className="[&_.cs-title]:uppercase [&_.cs-title]:leading-[0.92]"
            />
            <p className="mt-4 text-[var(--color-text-muted)]">{SUB}</p>
            <ul className="mt-10 grid gap-4">
              {TIMELINE.map((s) => (
                <li key={s.id}>
                  <TimelineCard step={s} />
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center font-bold text-[var(--color-navy)]">{LEDE}</p>
            <div className="mt-6 flex justify-center gap-3">
              <Button variant="primary">Enroll Now</Button>
              <Button variant="ghost" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
            </div>
          </div>
        </div>

        {/* mobile */}
        <div className="wh-mobile min-[900px]:hidden">
          <div className="px-[clamp(20px,5vw,32px)] py-[clamp(64px,10vw,96px)]">
            <div data-reveal className="mb-5 flex flex-wrap gap-2">
              {TAGS.map((tag, i) => (
                <TagPill key={tag} label={tag} active={i === 0} />
              ))}
            </div>
            <div data-reveal>
              <CaretScrub
                lead="Who it's "
                accent="for"
                size="clamp(36px,11vw,64px)"
                className="[&_.cs-title]:uppercase [&_.cs-title]:leading-[0.92] [&_.cs-title]:tracking-[-0.04em]"
              />
            </div>
            <p data-reveal className="mt-5 text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
              {SUB}
            </p>
            <div className="mt-10 flex flex-col gap-3">
              {TIMELINE.map((step, i) => {
                const prev = TIMELINE[i - 1];
                const sectionBreak =
                  i > 0 &&
                  (step.group != null ||
                    step.kind === "good" ||
                    (prev?.kind !== "good" && step.kind === "warn"));
                return (
                  <div
                    key={step.id}
                    data-reveal
                    className={sectionBreak ? "mt-4 first:mt-0" : undefined}
                  >
                    <TimelineCard step={step} />
                  </div>
                );
              })}
            </div>
            <p data-reveal className="mt-10 text-center font-[var(--font-gotham),sans-serif] text-[16px] font-bold text-[var(--color-navy)]">
              {LEDE}
            </p>
            <div data-reveal className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="primary">Enroll Now</Button>
              <Button variant="ghost" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
