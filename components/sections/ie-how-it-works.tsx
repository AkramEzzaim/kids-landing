"use client";

import { useRef } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { BridgeLine } from "@/components/patterns/bridge-line";
import { MediaSlot } from "@/components/patterns/media-slot";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { registerGsap, gsap, ScrollTrigger, useGSAP, useScrollReveal } from "@/lib/motion";
import { HOW_IT_WORKS } from "@/components/sections/_intensive-data";

registerGsap();

/* ============================================================
   "How it works" — navy. The three steps as a VERTICAL SCROLL TIMELINE:
   big cards alternate left/right down a central spine. On scroll (all
   scrubbed + reversible, NOT pinned — the cards travel through view):
     • the spine DRAWS top→bottom (strokeDashoffset, BridgeLine convention),
     • each card SCALES UP toward viewport center and back DOWN on exit
       (the scale/opacity IS the reveal — no separate one-shot),
     • each NODE lights while its card is centered.

   Reveal-safe: the resting DOM is the final, visible state — spine fully
   drawn, cards at scale 1, every node lit. JS only hides things just-in-time
   INSIDE the motion branch, so no-JS / reduced-motion show the complete,
   readable timeline. matchMedia drops the heavy scale on mobile (gentle fade)
   and moves the spine to the left rail.
   ============================================================ */

function StepCard({ step }: { step: (typeof HOW_IT_WORKS)[number] }) {
  return (
    <div className="hiw-card w-[min(46%,520px)] overflow-hidden rounded-[24px] border border-[rgba(123,164,255,0.18)] bg-[linear-gradient(180deg,rgba(28,44,96,0.55),rgba(12,24,72,0.55))] shadow-[0_40px_80px_-34px_rgba(5,12,46,0.8)] backdrop-blur-[10px] transition-shadow duration-300 [transform-origin:center] [will-change:transform,opacity] group-[.is-on]:shadow-[0_40px_90px_-30px_rgba(37,99,235,0.5),0_0_0_1px_rgba(37,99,235,0.25)] max-[760px]:ml-[46px] max-[760px]:w-full">
      <MediaSlot
        label={`Step ${step.num} — ${step.title}`}
        ratio="16/10"
        tone="blue"
        rounded={0}
        className="w-full"
      />
      <div className="px-7 pb-[30px] pt-[26px] max-[400px]:px-6">
        <span className="hiw-num block font-[family-name:var(--font-gotham)] text-[clamp(48px,6vw,76px)] font-black leading-[0.9] text-transparent [-webkit-text-stroke:2px_rgba(123,164,255,0.55)]">
          {step.num}
        </span>
        <h3 className="mt-2 font-[family-name:var(--font-gotham)] text-[clamp(22px,2.6vw,30px)] font-bold leading-tight text-white">
          {step.title}
        </h3>
        <p className="mt-2.5 max-w-[34ch] font-[family-name:var(--font-inter)] text-[16px] leading-[1.5] text-[#aebbe6]">
          {step.body}
        </p>
      </div>
    </div>
  );
}

export function IeHowItWorks() {
  const ref = useScrollReveal<HTMLElement>();
  const timelineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = timelineRef.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const draw = q<SVGPathElement>(".hiw-draw")[0];
      const rows = q<HTMLElement>(".hiw-row");
      if (!draw || !rows.length) return;

      // Reduced motion → final resting state: spine drawn, cards at scale 1,
      // every node lit. No motion, nothing hidden.
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        gsap.set(draw, { clearProps: "strokeDasharray,strokeDashoffset" });
        gsap.set(q<HTMLElement>(".hiw-card"), { autoAlpha: 1, scale: 1, y: 0 });
        rows.forEach((r) => r.classList.add("is-on"));
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          isMobile: "(max-width: 760px) and (prefers-reduced-motion: no-preference)",
          isDesktop: "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const isDesktop = !!ctx.conditions?.isDesktop;
          const triggers: ScrollTrigger[] = [];

          // 1) Spine draws across the timeline (BridgeLine convention).
          const len = draw.getTotalLength();
          gsap.set(draw, { strokeDasharray: len, strokeDashoffset: len });
          const drawTween = gsap.to(draw, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          if (drawTween.scrollTrigger) triggers.push(drawTween.scrollTrigger);

          // 2) + 3) Per-row: card scales up→down through center; node lights at center.
          const rowTls: gsap.core.Timeline[] = [];
          rows.forEach((row) => {
            const card = row.querySelector<HTMLElement>(".hiw-card");
            if (card) {
              const tl = gsap
                .timeline({
                  scrollTrigger: {
                    trigger: row,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                    invalidateOnRefresh: true,
                  },
                })
                .fromTo(
                  card,
                  { scale: isDesktop ? 0.8 : 0.92, autoAlpha: 0.25, y: isDesktop ? 40 : 0 },
                  { scale: 1, autoAlpha: 1, y: 0, ease: "power1.out", duration: 0.5 },
                )
                .to(card, {
                  scale: isDesktop ? 0.82 : 0.94,
                  autoAlpha: 0.4,
                  y: isDesktop ? -30 : 0,
                  ease: "power1.in",
                  duration: 0.5,
                });
              rowTls.push(tl);
              if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
            }

            const nodeTrigger = ScrollTrigger.create({
              trigger: row,
              start: "top 55%",
              end: "bottom 45%",
              onToggle: (self) => row.classList.toggle("is-on", self.isActive),
            });
            triggers.push(nodeTrigger);
          });

          ScrollTrigger.refresh();

          return () => {
            triggers.forEach((t) => t.kill());
            rowTls.forEach((t) => t.kill());
            rows.forEach((r) => r.classList.remove("is-on"));
            gsap.set(draw, { clearProps: "strokeDasharray,strokeDashoffset" });
          };
        },
      );
      return () => mm.revert();
    },
    { scope: timelineRef },
  );

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-[#eaeefc]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]" />
      </div>

      <PageRail className="relative z-[1]">
        <div data-reveal className="max-w-[680px]">
          <div className="mb-4">
            <Eyebrow dark tick={false}>How it works</Eyebrow>
          </div>
          <HedCursorEntry lead="Three steps" accent="in." tone="dark" size="clamp(28px, 4vw, 46px)" />
        </div>

        {/* ── Vertical timeline: alternating cards on a drawn spine ── */}
        <div ref={timelineRef} className="hiw-timeline relative mt-[clamp(40px,5vw,64px)]">
          {/* spine */}
          <svg
            className="pointer-events-none absolute left-1/2 top-0 h-full w-[14px] -translate-x-1/2 overflow-visible max-[760px]:left-[22px] max-[760px]:translate-x-0"
            viewBox="0 0 10 1000"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="hiw-line" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7da0ff" />
                <stop offset="1" stopColor="#2563eb" />
              </linearGradient>
              <filter id="hiw-glow" x="-300%" y="-2%" width="700%" height="104%">
                <feGaussianBlur stdDeviation="2.5" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path className="hiw-track" d="M5 0 V1000" stroke="rgba(123,164,255,0.16)" strokeWidth={2} />
            <path
              className="hiw-draw"
              d="M5 0 V1000"
              stroke="url(#hiw-line)"
              strokeWidth={2.4}
              filter="url(#hiw-glow)"
            />
          </svg>

          {HOW_IT_WORKS.map((step, i) => (
            <article
              key={step.num}
              className={`hiw-row group relative flex min-h-[78vh] items-center max-[760px]:my-[34px] max-[760px]:min-h-0 max-[760px]:justify-start ${
                i % 2 ? "justify-end" : "justify-start"
              }`}
            >
              {/* node */}
              <span
                className="hiw-node absolute left-1/2 top-1/2 z-[3] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[rgba(123,164,255,0.4)] bg-[#1a2c63] transition-[background-color,box-shadow,border-color] duration-300 group-[.is-on]:border-[#bcd0ff] group-[.is-on]:bg-primary group-[.is-on]:shadow-[0_0_22px_4px_rgba(37,99,235,0.7)] max-[760px]:left-[22px] max-[760px]:top-[42px]"
                aria-hidden
              />
              <StepCard step={step} />
            </article>
          ))}
        </div>

        <div data-reveal className="mt-[clamp(36px,4vw,52px)] flex flex-wrap items-center gap-3.5">
          <MagneticButton variant="primary">Enroll Now</MagneticButton>
          <Button variant="ghost" dark>
            Take Free Level Test
          </Button>
        </div>

        {/* bridge: a 5-beat rhythm waveform (5 classes a week) */}
        <BridgeLine shape="waveform" on="dark" className="mt-[clamp(32px,4vw,52px)] h-[52px] w-full" />
      </PageRail>
    </section>
  );
}
