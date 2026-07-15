"use client";

import { useEffect, useRef, useState } from "react";
import { PageRail } from "@/components/ui/page-rail";
import { MagneticButton } from "@/components/patterns/magnetic-button";
import { Button } from "@/components/ui/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { registerGsap, gsap, ScrollTrigger, useGSAP, pinnedTimeline, M } from "@/lib/motion";
import { CaretRevealText, driveCaretReveal } from "@/components/patterns/caret-reveal";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { getIntensiveContent } from "@/components/sections/_intensive-data";
import type { PageSegment } from "@/lib/page-segment";

registerGsap();

type HowItWorksStep = ReturnType<typeof getIntensiveContent>["howItWorks"][number];

const CARD_POS = [
  { left: "0%", top: "24%", rotate: -5, z: 10 },
  { left: "33%", top: "44%", rotate: 4, z: 20 },
  { left: "66%", top: "64%", rotate: -4, z: 30 },
] as const;

function StepCard({ step, index }: { step: HowItWorksStep; index: number }) {
  const pos = CARD_POS[index];
  const Icon = step.icon;

  return (
    <article
      className="hiw-card group relative block w-full min-[900px]:absolute min-[900px]:w-[clamp(18rem,25vw,23rem)] min-[900px]:left-(--pl) min-[900px]:top-(--pt)"
      style={
        {
          "--pl": pos.left,
          "--pt": pos.top,
          zIndex: pos.z,
        } as React.CSSProperties
      }
    >
      <div className="hiw-card-inner flex min-h-80 flex-col rounded-[28px] bg-white p-8 text-navy shadow-[0_30px_60px_-25px_rgba(10,15,76,0.45)] ring-1 ring-[rgba(10,15,76,0.06)] sm:p-10">
        <div className="flex items-center justify-between gap-4">
          <span
            className="grid size-12 place-content-center rounded-2xl bg-blue-soft text-primary"
            aria-hidden
          >
            <Icon className="size-6" strokeWidth={2} />
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgba(10,15,76,0.4)]">
            Step {step.num}
          </span>
        </div>
        <h3
          className="mt-7 font-[family-name:var(--font-gotham)] font-bold leading-tight text-navy"
          style={{
            fontSize: "clamp(1.6rem, 2.4vw, 2.1rem)",
            letterSpacing: "-0.03em",
          }}
        >
          {step.title}
        </h3>
        <p className="mt-4 font-[family-name:var(--font-inter)] text-[1rem] leading-relaxed text-[var(--color-text-muted)]">
          {step.body}
        </p>
      </div>
    </article>
  );
}

function HowItWorksHeader() {
  return (
    <div className="hiw-head relative z-20 mb-8 max-w-2xl sm:mb-10">
      <p className="hiw-sub mb-6 font-[family-name:var(--font-inter)] text-[13px] font-medium uppercase tracking-[0.16em] text-[#8ea6ff]">
        How it works
      </p>
      <h2 className="hiw-title m-0 font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#f3f6ff]">
        <CaretRevealText lead="Three steps in," accent="you're moving." tone="dark" />
      </h2>
    </div>
  );
}

function HowItWorksCards({
  steps,
  desktop = false,
}: {
  steps: readonly HowItWorksStep[];
  desktop?: boolean;
}) {
  return (
    <div
      className={`hiw-cards relative z-10 flex flex-col gap-6 ${
        desktop ? "min-[900px]:mt-2 min-[900px]:block min-[900px]:h-[clamp(26rem,38vh,34rem)] min-[900px]:gap-0" : ""
      }`}
    >
      {steps.map((step, i) => (
        <StepCard key={step.num} step={step} index={i} />
      ))}
    </div>
  );
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function IeHowItWorks({ segment = "adults" }: { segment?: PageSegment }) {
  const steps = getIntensiveContent(segment).howItWorks;
  const root = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ribbonRef = useRef<SVGPathElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Genuinely different shape: each branch is gated purely on width, then
  // internally forks on `reduce` (a single `if (reduce) { ...static...;
  // return; }` per branch) rather than on the house desktop/static queries.
  // Folding this onto useMotionMedia's {desktop, static} would either drop
  // the per-branch reduced-motion static state or duplicate it across both
  // keys, so it keeps a direct gsap.matchMedia.
  useGSAP(
    () => {
      if (!mounted) return;

      const pin = pinRef.current;
      if (!pin) return;

      const reduce = prefersReducedMotion();
      const mm = gsap.matchMedia();

      mm.add("(max-width: 899px)", () => {
        const mobile = mobileRef.current;
        if (!mobile) return;

        gsap.set(gsap.utils.toArray(".hiw-card-inner", mobile), { rotate: 0, y: 0 });
        if (reduce) {
          gsap.set(gsap.utils.toArray(".hiw-card", mobile), { opacity: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          gsap.utils.toArray(".hiw-card", mobile),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: M.easeOut,
            stagger: M.staggerLoose,
            scrollTrigger: {
              trigger: mobile.querySelector(".hiw-cards"),
              start: "top 85%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      });

      mm.add("(min-width: 900px)", () => {
        const ribbon = ribbonRef.current;
        const cards = gsap.utils.toArray<HTMLElement>(".hiw-card", pin);
        const inners = gsap.utils.toArray<HTMLElement>(".hiw-card-inner", pin);

        if (reduce) {
          gsap.set(cards, { opacity: 1, y: 0, yPercent: -50 });
          gsap.set(inners, { rotate: 0, y: 0 });
          if (pin.querySelector(".hiw-head")) gsap.set(pin.querySelector(".hiw-head"), { y: 0 });
          if (pin.querySelector(".hiw-title")) driveCaretReveal(pin.querySelector(".hiw-title"), 1);
          if (ribbon) gsap.set(ribbon, { strokeDashoffset: 0, opacity: 1 });
          return;
        }

        if (ribbon) {
          const len = ribbon.getTotalLength();
          gsap.set(ribbon, {
            strokeDasharray: len,
            strokeDashoffset: len,
            opacity: 1,
          });
        }

        const baseTilt = [-5, 4, -4];

        const head = pin.querySelector<HTMLElement>(".hiw-head");
        const title = pin.querySelector<HTMLElement>(".hiw-title");
        const sub = pin.querySelector<HTMLElement>(".hiw-sub");

        gsap.set(cards, { y: 140, yPercent: -50, opacity: 0 });
        gsap.set(inners, { rotate: (i) => baseTilt[i] ?? 0, y: 0 });
        if (head) gsap.set(head, { y: 0 });
        if (sub) gsap.set(sub, { y: 22, opacity: 0 });
        if (title) driveCaretReveal(title, 0);

        ScrollTrigger.refresh();

        return pinnedTimeline({
          trigger: pin,
          end: "+=3000",
          scrub: 1,
          build: (tl) => {
          if (sub) {
            tl.to(sub, { y: 0, opacity: 1, ease: M.easeOut, duration: 0.08 }, 0);
          }

          if (title) {
            const titleP = { p: 0 };
            tl.to(
              titleP,
              {
                p: 1,
                ease: "none",
                duration: 0.18,
                onUpdate: () => driveCaretReveal(title, titleP.p),
              },
              0.02,
            );
          }

          if (ribbon) {
            tl.to(ribbon, { strokeDashoffset: 0, ease: "none", duration: 0.5 }, 0);
          }

          tl.to(cards[0], { y: 0, opacity: 1, ease: "back.out(1.5)", duration: 0.22 }, 0.08);
          tl.to(cards[1], { y: 0, opacity: 1, ease: "back.out(1.5)", duration: 0.22 }, 0.22);
          tl.to(cards[2], { y: 0, opacity: 1, ease: "back.out(1.5)", duration: 0.22 }, 0.36);

          const drift = [-46, -26, -64];
          inners.forEach((inner, i) => {
            tl.fromTo(inner, { y: 0 }, { y: drift[i] ?? -40, ease: "none", duration: 1 }, 0);
            tl.fromTo(
              inner,
              { rotate: baseTilt[i] ?? 0 },
              { rotate: (baseTilt[i] ?? 0) * -0.5, ease: "sine.inOut", duration: 1 },
              0,
            );
          });

          if (head) {
            tl.to(head, { y: -160, ease: "none", duration: 1 }, 0);
          }

          tl.to(cards[0], { y: -340, opacity: 0, ease: "power3.in", duration: 0.16 }, 0.74);
          tl.to(cards[1], { y: -340, opacity: 0, ease: "power3.in", duration: 0.16 }, 0.81);
          tl.to(cards[2], { y: -340, opacity: 0, ease: "power3.in", duration: 0.16 }, 0.88);

          if (svgRef.current) {
            tl.to(
              svgRef.current,
              { yPercent: -120, xPercent: 12, ease: "power2.in", duration: 0.28 },
              0.72,
            );
          }
          },
        });
      });

      if (reduce) {
        gsap.set(".hiw-cta", { scale: 1, opacity: 1 });
        gsap.set(".hiw-cta-item", { y: 0, opacity: 1, filter: "blur(0px)" });
      } else {
        gsap.fromTo(
          ".hiw-cta",
          { scale: 0.86, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".hiw-cta",
              start: "top 95%",
              end: "top 45%",
              scrub: 1,
            },
          },
        );
        gsap.fromTo(
          ".hiw-cta-item",
          { y: 26, opacity: 0, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.8,
            ease: M.easeOut,
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".hiw-cta",
              start: "top 66%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      }

      if (typeof window !== "undefined" && document.readyState !== "complete") {
        window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
      }

      return () => mm.revert();
    },
    { scope: root, dependencies: [mounted] },
  );

  return (
    <section
      ref={root}
      className="relative rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] text-[#eaeefc]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]"
        aria-hidden
      />

      {mounted && (
        <div
          ref={pinRef}
          className="hiw-pin relative hidden min-h-screen flex-col justify-start overflow-hidden px-0 pt-[clamp(88px,11vh,128px)] pb-16 min-[900px]:flex sm:pb-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-40 h-24 bg-[#0a0f4c]/25 backdrop-blur-[6px]"
            style={{
              maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
            }}
          />

          <svg
            ref={svgRef}
            className="pointer-events-none absolute inset-x-0 top-[36%] z-0 h-[48%] w-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              ref={ribbonRef}
              d="M-25,58 C0,58 16,40 30,40 C44,40 46,82 60,82 C74,82 78,46 92,46 C108,46 112,52 125,52"
              fill="none"
              stroke="currentColor"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary/80"
            />
          </svg>

          <PageRail className="relative z-10">
            <HowItWorksHeader />
            <HowItWorksCards steps={steps} desktop />
          </PageRail>
        </div>
      )}

      <div
        ref={mobileRef}
        className={`relative flex flex-col justify-center py-16 sm:py-20 ${
          mounted ? "min-[900px]:hidden" : ""
        }`}
      >
        <PageRail>
          <HowItWorksHeader />
          <HowItWorksCards steps={steps} />
        </PageRail>
      </div>

      <PageRail className="relative z-[1] pb-20 pt-4 sm:pb-28 lg:pb-32">
        <div className="hiw-cta relative overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#2563eb_0%,#1d3fd6_100%)] px-8 py-16 text-center text-white shadow-[0_40px_90px_-40px_rgba(37,99,235,0.7)] sm:px-12 sm:py-20 lg:py-24">
          <span
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-white/10 blur-2xl"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-[#0a0f4c]/20 blur-2xl"
          />
          <div className="relative mx-auto max-w-3xl">
            <p className="hiw-cta-item mb-6 font-[family-name:var(--font-inter)] text-[13px] font-medium uppercase tracking-[0.16em] text-[#cdd9ff]">
              Ready to start
            </p>
            <HedCursorEntry
              lead="Begin the"
              accent="five-week intensive."
              tone="dark"
              align="center"
              size="clamp(2.75rem, 6vw, 5rem)"
              className="hiw-cta-title [&_.hce-char--lead]:!text-white [&_.hce-char--accent]:!text-white [&_.hce-line]:whitespace-nowrap [&_.hce-title]:tracking-[-0.035em] [&_.hce-title]:leading-[1.02]"
            />
            <p className="hiw-cta-item mx-auto mt-6 max-w-xl font-[family-name:var(--font-inter)] text-[clamp(16px,1.8vw,19px)] leading-[1.58] text-[#cdd9ff]">
              Check your level, confirm the fit, then enroll. Momentum starts on day one.
            </p>
            <div className="hiw-cta-item mt-10 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton variant="primary" strength={0.5}>
                Enroll Now
              </MagneticButton>
              <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
                Take Free Level Test
              </Button>
            </div>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
