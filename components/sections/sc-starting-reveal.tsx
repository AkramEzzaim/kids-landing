"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import {
  STARTING_STEPS,
  STARTING_FINALE,
} from "@/components/sections/_starting-point-data";
import { CaretRevealText, driveCaretReveal } from "@/components/patterns/caret-reveal";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   "Where you start shapes everything" — cinematic pinned switcher.

   One pinned, scrubbed master timeline drives four stages:
     1. Panel transitions — crossfade the 4 step panels with 2D translate,
        scale, and a focal-lens blur(16px) -> blur(0px).
     2. Camera dolly zoom — scale the .camera-rig toward the active nav dot.
     3. Wave propagation — scale .wp-catalyst from the active dot until it
        blankets the viewport (radius from getBoundingClientRect corner math).
     4. Background wash morph — fade the light panels out as the wave expands,
        fill with navy, and reveal the finale headline.

   House reveal-safety rule: resting state IS the final visible state. The
   cinematic timeline lives only inside the no-preference matchMedia branch; on
   reduced motion / mobile the steps render as a plain visible stack and the
   finale shows statically on a dark band — never a blank pinned viewport.
   ============================================================ */

// Scroll budget (px) allotted to each phase of the master timeline.
const SCROLL_PER_PANEL = 480;
const SCROLL_HOLD_LAST = 280;
const SCROLL_FINALE = 1100;
// Wave overscales past the exact corner reach to guarantee full coverage.
const WAVE_COVERAGE_BUFFER = 1.8;
const PANEL_BLUR = 16;

/** Corner-distance scale needed for the wave circle to blanket the pin box. */
function getViewportWaveScale(pinEl: HTMLElement, wave: HTMLElement): number {
  const pinRect = pinEl.getBoundingClientRect();
  const waveRect = wave.getBoundingClientRect();
  const cx = waveRect.left - pinRect.left + waveRect.width / 2;
  const cy = waveRect.top - pinRect.top + waveRect.height / 2;
  const radius = Math.max(waveRect.width / 2, 1);

  const corners: [number, number][] = [
    [0, 0],
    [pinRect.width, 0],
    [0, pinRect.height],
    [pinRect.width, pinRect.height],
  ];
  let maxReach = 0;
  for (const [x, y] of corners) {
    maxReach = Math.max(maxReach, Math.hypot(x - cx, y - cy));
  }
  return (maxReach / radius) * WAVE_COVERAGE_BUFFER;
}

/** Place the wave circle over the active dot and lock the rig's zoom origin. */
function syncFocalPoint(
  pinEl: HTMLElement,
  rig: HTMLElement,
  dot: HTMLElement,
  wave: HTMLElement,
) {
  const pinRect = pinEl.getBoundingClientRect();
  const rigRect = rig.getBoundingClientRect();
  const dotRect = dot.getBoundingClientRect();

  // Wave: absolute position inside the pin box, centred on the dot.
  gsap.set(wave, {
    left: dotRect.left - pinRect.left + dotRect.width / 2,
    top: dotRect.top - pinRect.top + dotRect.height / 2,
    xPercent: -50,
    yPercent: -50,
    scale: 1,
    force3D: true,
  });

  // Rig: zoom origin expressed as a percentage of the rig box toward the dot.
  const ox = ((dotRect.left + dotRect.width / 2 - rigRect.left) / rigRect.width) * 100;
  const oy = ((dotRect.top + dotRect.height / 2 - rigRect.top) / rigRect.height) * 100;
  gsap.set(rig, { transformOrigin: `${ox}% ${oy}%`, force3D: true });
}

export function ScStartingReveal() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  // The desktop cinematic stage stacks its 4 panels absolutely and needs JS to
  // cycle them — with no JS only one panel would show. So we render it only
  // once mounted (JS confirmed). Until then (SSR / no-JS) the readable stack
  // below is the resting, fully-visible state for every viewport.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const root = rootRef.current;
      const pinEl = pinRef.current;
      if (!root || !pinEl) return;

      const mm = gsap.matchMedia();

      // ── Desktop, motion allowed: the full cinematic timeline ────────────
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const rig = pinEl.querySelector<HTMLElement>(".camera-rig");
        const wave = pinEl.querySelector<HTMLElement>(".wp-catalyst");
        const navy = pinEl.querySelector<HTMLElement>(".wp-cinematic-bg");
        const finale = pinEl.querySelector<HTMLElement>(".wp-reveal-finale");
        const panels = gsap.utils.toArray<HTMLElement>(".wp-reveal-panel", pinEl);
        const dots = gsap.utils.toArray<HTMLElement>(".wp-reveal-dot", pinEl);
        if (!rig || !wave || !navy || !finale || !panels.length) return;

        const PANEL_COUNT = panels.length;
        const TOTAL =
          PANEL_COUNT * SCROLL_PER_PANEL + SCROLL_HOLD_LAST + SCROLL_FINALE;

        // Normalised phase boundaries on a 0..1 master progress.
        const panelPhase = (PANEL_COUNT * SCROLL_PER_PANEL) / TOTAL;
        const finaleStart =
          (PANEL_COUNT * SCROLL_PER_PANEL + SCROLL_HOLD_LAST) / TOTAL;
        const finaleSpan = SCROLL_FINALE / TOTAL;
        const segment = panelPhase / PANEL_COUNT;

        // Initial (cinematic) states — set at JS level so the resting DOM stays
        // visible if this branch never runs.
        panels.forEach((p, i) => {
          gsap.set(p, {
            autoAlpha: i === 0 ? 1 : 0,
            scale: i === 0 ? 1 : 0.94,
            x: i === 0 ? 0 : 48,
            filter: i === 0 ? "blur(0px)" : `blur(${PANEL_BLUR}px)`,
            force3D: true,
          });
        });
        dots.forEach((d, i) =>
          d.classList.toggle("is-active", i === 0),
        );
        gsap.set(rig, { scale: 1, autoAlpha: 1, force3D: true });
        gsap.set(wave, { autoAlpha: 0, scale: 1, force3D: true });
        gsap.set(navy, { opacity: 0 });
        gsap.set(finale, { autoAlpha: 0 });
        // Finale headline reveals via the antigravity cursor, driven by this
        // pinned master timeline at stage 4 — no separate ScrollTrigger.
        driveCaretReveal(finale, 0);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: `+=${TOTAL}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // ── STAGE 1 — Panel transitions (focal-lens crossfade) ──
        for (let i = 1; i < PANEL_COUNT; i++) {
          const at = i * segment;
          const prev = panels[i - 1];
          const next = panels[i];
          const dur = segment * 0.6;

          tl.to(
            prev,
            { autoAlpha: 0, scale: 0.94, x: -32, filter: `blur(${PANEL_BLUR}px)`, ease: "power2.inOut", duration: dur },
            at,
          );
          tl.fromTo(
            next,
            { autoAlpha: 0, scale: 0.94, x: 48, filter: `blur(${PANEL_BLUR}px)` },
            { autoAlpha: 1, scale: 1, x: 0, filter: "blur(0px)", ease: "power2.inOut", duration: dur },
            at,
          );
          tl.add(() => {
            const active = tl.scrollTrigger && tl.scrollTrigger.direction === 1 ? i : i - 1;
            dots.forEach((d, di) => d.classList.toggle("is-active", di === active));
          }, at + dur * 0.5);
        }

        // ── STAGE 2 — Camera dolly zoom toward the active (last) dot ──
        const zoomAt = finaleStart;
        const zoomDur = finaleSpan * 0.45;
        tl.add(() => {
          const activeDot = dots[PANEL_COUNT - 1];
          if (activeDot) syncFocalPoint(pinEl, rig, activeDot, wave);
        }, zoomAt);
        tl.to(rig, { scale: 1.35, ease: "power2.in", duration: zoomDur, force3D: true }, zoomAt);

        // ── STAGE 3 — Wave propagation from the dot to blanket the viewport ──
        const waveAt = finaleStart + finaleSpan * 0.3;
        const waveDur = finaleSpan * 0.32;
        tl.set(wave, { autoAlpha: 1 }, waveAt);
        tl.to(
          wave,
          { scale: () => getViewportWaveScale(pinEl, wave), ease: "power3.in", duration: waveDur, force3D: true },
          waveAt,
        );
        // ── STAGE 4 — Background wash morph + finale headline reveal ──
        tl.to(navy, { opacity: 1, ease: "power1.inOut", duration: waveDur * 0.8 }, waveAt + waveDur * 0.1);
        tl.to(rig, { autoAlpha: 0, ease: "power2.in", duration: waveDur * 0.4 }, waveAt + waveDur * 0.2);
        tl.to(wave, { autoAlpha: 0, ease: "power2.in", duration: waveDur * 0.3 }, waveAt + waveDur * 0.7);
        tl.set(finale, { autoAlpha: 1 }, waveAt + waveDur * 0.6);
        // Type the finale in char-by-char with the caret riding the frontier.
        const finaleP = { p: 0 };
        tl.to(
          finaleP,
          {
            p: 1,
            ease: "power3.out",
            duration: finaleSpan * 0.4,
            onUpdate: () => driveCaretReveal(finale, finaleP.p),
          },
          waveAt + waveDur * 0.65,
        );

        return () => {
          dots.forEach((d) => d.classList.remove("is-active"));
        };
      });

      // ── Reduced-motion (desktop): show finale statically, no pin/wave ───
      mm.add("(min-width: 900px) and (prefers-reduced-motion: reduce)", () => {
        const navy = pinEl.querySelector<HTMLElement>(".wp-cinematic-bg");
        const finale = pinEl.querySelector<HTMLElement>(".wp-reveal-finale");
        const rig = pinEl.querySelector<HTMLElement>(".camera-rig");
        if (navy) gsap.set(navy, { opacity: 1 });
        if (finale) {
          gsap.set(finale, { autoAlpha: 1 });
          driveCaretReveal(finale, 1);
        }
        if (rig) gsap.set(rig, { autoAlpha: 0 });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="relative bg-white text-navy">
      {/* Desktop cinematic stage (pinned). Rendered only once mounted (JS
          confirmed) so a no-JS desktop never sees a single stacked panel — it
          gets the readable stack below instead. */}
      {mounted && (
      <div
        ref={pinRef}
        className="relative hidden min-h-[100svh] overflow-hidden min-[900px]:block"
      >
        {/* light field behind the panels */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#f6f8fc_0%,#eef1f8_100%)]" aria-hidden />

        {/* camera rig — owns the dolly zoom */}
        <div className="camera-rig relative z-[1] mx-auto flex min-h-[100svh] w-full max-w-[min(1100px,90vw)] items-center will-change-transform">
          <div className="grid w-full grid-cols-[220px_1fr] items-center gap-x-16">
            {/* left dot-nav */}
            <nav aria-label="Steps" className="self-center">
              <ul className="m-0 flex list-none flex-col gap-6 p-0">
                {STARTING_STEPS.map((step) => (
                  <li key={step.num} className="flex items-center gap-3">
                    <span className="wp-reveal-dot h-2.5 w-2.5 shrink-0 rounded-full bg-[rgba(10,15,76,0.18)] transition-all duration-300 [&.is-active]:scale-125 [&.is-active]:bg-primary [&.is-active]:shadow-[0_0_14px_rgba(37,99,235,0.7)]" />
                    <span className="font-[family-name:var(--font-gotham)] text-[14px] font-bold tracking-[-0.01em] text-[rgba(10,15,76,0.45)]">
                      {step.title}
                    </span>
                  </li>
                ))}
              </ul>
            </nav>

            {/* stacked panels (only the active one is opaque) */}
            <div className="relative min-h-[360px]">
              {STARTING_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="wp-reveal-panel absolute inset-0 flex flex-col justify-center will-change-[transform,opacity,filter]"
                  >
                    <div className="max-w-[640px] rounded-[28px] border border-[rgba(10,15,76,0.06)] bg-white p-10 shadow-[0_24px_70px_-30px_rgba(10,15,76,0.28)]">
                      <div className="flex items-center gap-4">
                        <IconBadge icon={Icon} size={56} tone="blue" />
                        <span className="font-[family-name:var(--font-inter)] text-[13px] font-bold tracking-[0.18em] text-primary">
                          STEP {step.num}
                        </span>
                      </div>
                      <h3 className="mt-6 font-[family-name:var(--font-gotham)] text-[clamp(26px,3vw,38px)] font-bold leading-[1.1] tracking-[-0.02em] text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,19px)] leading-[1.62] text-[var(--color-text-muted)]">
                        {step.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* wave circle — scales from the active dot to blanket the stage */}
        <div
          className="wp-catalyst pointer-events-none absolute z-[20] h-4 w-4 rounded-full bg-primary shadow-[0_0_30px_rgba(37,99,235,0.9)]"
          aria-hidden
        />

        {/* navy wash + finale headline */}
        <div
          className="wp-cinematic-bg pointer-events-none absolute inset-0 z-[25] bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_50%,#00053e_100%)] opacity-0"
          aria-hidden
        />
        <div className="wp-reveal-finale pointer-events-none absolute inset-0 z-[30] flex items-center justify-center px-[clamp(20px,5vw,80px)] opacity-0">
          <h2 className="mx-auto max-w-[min(900px,92vw)] text-center font-[family-name:var(--font-gotham)] text-[clamp(28px,4.4vw,52px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#f3f6ff]">
            <CaretRevealText lead={STARTING_FINALE} tone="dark" />
          </h2>
        </div>
      </div>
      )}

      {/* ── Readable fallback: plain visible stack + static dark finale band.
          Always shown on mobile; also shown on desktop until the cinematic
          stage mounts, so no viewport ever renders a single stacked panel. ── */}
      <div className={mounted ? "min-[900px]:hidden" : ""}>
        <div className="mx-auto w-full max-w-[min(680px,90vw)] py-[clamp(80px,16vw,120px)]">
          <div className="mb-4">
            <Eyebrow tick={false}>How your starting point is determined</Eyebrow>
          </div>
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(26px,7vw,34px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy">
            How we determine <span className="text-primary">your starting point</span>
          </h2>
          <div className="mt-10 flex flex-col gap-8">
            {STARTING_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.num}
                  className="rounded-[24px] border border-[rgba(10,15,76,0.06)] bg-white p-6 shadow-[0_8px_36px_-20px_rgba(10,15,76,0.18)]"
                >
                  <div className="flex items-center gap-3">
                    <IconBadge icon={Icon} size={48} tone="soft" />
                    <h3 className="font-[family-name:var(--font-gotham)] text-[18px] font-bold leading-tight text-navy">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-4 font-[family-name:var(--font-inter)] text-[15px] leading-[1.62] text-[var(--color-text-muted)]">
                    {step.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
        <div className="bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_50%,#00053e_100%)] px-[clamp(20px,8vw,40px)] py-[clamp(80px,18vw,120px)]">
          <h2 className="mx-auto max-w-[680px] text-center font-[family-name:var(--font-gotham)] text-[clamp(26px,7vw,36px)] font-bold leading-[1.14] tracking-[-0.02em] text-[#f3f6ff]">
            {STARTING_FINALE}
          </h2>
        </div>
      </div>
    </section>
  );
}
