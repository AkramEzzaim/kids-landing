"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { PageRail } from "@/components/ui/page-rail";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { BridgeLine } from "@/components/patterns/bridge-line";
import { MediaSlot } from "@/components/patterns/media-slot";
import { registerGsap, gsap, ScrollTrigger, useGSAP, useScrollReveal } from "@/lib/motion";
import { SYSTEM_STEPS } from "@/components/sections/_intensive-data";

registerGsap();

/* ============================================================
   "The System" — light-warm, the PEAK. Pinned scrubbed stepper: the left
   list steps through items (active = navy-bold + blue dot) while the right
   glass card swaps a mini stat. Reversible on scroll-up.

   Mount-gate + matchMedia: SSR / no-JS / reduced-motion / mobile render the
   readable static stack below (every step visible), so the section is fully
   reveal-safe.
   ============================================================ */

function Header() {
  return (
    <div data-reveal className="max-w-[720px]">
      <div className="mb-4">
        <Eyebrow tick={false}>The system</Eyebrow>
      </div>
      <CaretScrub
        lead="Frequency only works"
        accent="with structure."
        size="clamp(28px, 4vw, 46px)"
      />
      <p className="mt-4 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,18px)] leading-[1.62] text-[var(--color-text-muted)]">
        More classes don't fix anything on their own. The system around them does.
      </p>
    </div>
  );
}

function StepCard({
  step,
  index,
  reveal = false,
}: {
  step: (typeof SYSTEM_STEPS)[number];
  index: number;
  reveal?: boolean;
}) {
  return (
    <article
      {...(reveal ? { "data-reveal": true } : {})}
      className="flex flex-col gap-4 rounded-[24px] border border-[rgba(10,15,76,0.07)] bg-white/80 p-7 shadow-[0_18px_50px_-30px_rgba(10,15,76,0.2)] backdrop-blur-sm sm:flex-row sm:items-start sm:p-8"
    >
      <IconBadge icon={step.icon} size={52} tone={index === 3 ? "navy" : "soft"} />
      <div className="min-w-0 flex-1">
        <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(17px,1.8vw,21px)] font-bold text-navy">
          {step.term}
        </h3>
        <p className="mt-2.5 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
          {step.detail}
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[rgba(37,99,235,0.07)] px-3 py-1.5">
          <span className="font-[family-name:var(--font-inter)] text-[10.5px] font-bold uppercase tracking-[0.16em] text-primary">
            {step.statLabel}
          </span>
          <span className="font-[family-name:var(--font-gotham)] text-[13px] font-bold text-navy">
            {step.statValue}
          </span>
        </div>
      </div>
    </article>
  );
}

export function IeSystem() {
  const revealRef = useScrollReveal<HTMLElement>();
  const pinRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const pin = pinRef.current;
      if (!pin) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const count = SYSTEM_STEPS.length;
        // Pin the stage; scrub through the steps. Each step gets an equal slice.
        const st = ScrollTrigger.create({
          trigger: pin,
          start: "top top",
          end: `+=${count * 420}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: { snapTo: 1 / (count - 1), duration: 0.25, ease: "power2.out" },
          onUpdate: (self) => {
            const i = Math.min(count - 1, Math.floor(self.progress * count + 0.0001));
            setActive(i);
          },
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: pinRef, dependencies: [mounted] },
  );

  return (
    <section
      ref={revealRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#f6f3ec_0%,#f1ece1_100%)] text-navy"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_0%_0%,rgba(217,228,252,0.5)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_100%_100%,rgba(245,235,220,0.6)_0%,transparent_64%)]" />
      </div>

      {/* ── Desktop pinned stepper (mounted only) ── */}
      {mounted && (
        <div
          ref={pinRef}
          className="relative z-[1] hidden min-h-[100svh] flex-col justify-center py-[clamp(72px,9vw,120px)] min-[900px]:flex"
        >
          <PageRail>
            <Header />

            <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-[1fr_1.1fr] items-center gap-x-14">
              {/* left: stepping list */}
              <ul className="m-0 flex list-none flex-col gap-5 p-0">
                {SYSTEM_STEPS.map((step, i) => {
                  const on = i === active;
                  return (
                    <li key={step.term} className="flex items-center gap-4">
                      <span
                        className={`size-2.5 shrink-0 rounded-full transition-all duration-300 ${
                          on
                            ? "scale-125 bg-primary shadow-[0_0_14px_rgba(37,99,235,0.7)]"
                            : "bg-[rgba(10,15,76,0.18)]"
                        }`}
                      />
                      <span
                        className={`font-[family-name:var(--font-gotham)] text-[clamp(20px,2.4vw,28px)] font-bold tracking-[-0.02em] transition-all duration-300 ${
                          on ? "text-navy" : "text-[rgba(10,15,76,0.32)]"
                        }`}
                      >
                        {step.term}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* right: swapping glass stat card (image + stat) */}
              <div className="relative min-h-[420px]">
                {SYSTEM_STEPS.map((step, i) => (
                  <div
                    key={step.term}
                    className={`absolute inset-0 flex flex-col overflow-hidden rounded-[28px] border border-[rgba(10,15,76,0.08)] bg-white/85 p-5 shadow-[0_24px_70px_-34px_rgba(10,15,76,0.28)] backdrop-blur-md transition-all duration-500 sm:p-6 ${
                      i === active
                        ? "opacity-100 translate-y-0"
                        : "pointer-events-none translate-y-3 opacity-0"
                    }`}
                  >
                    <MediaSlot
                      label={`${step.term} — visual`}
                      ratio="16/9"
                      tone={i === 3 ? "dark" : "blue"}
                      rounded={16}
                      className="w-full"
                    />
                    <div className="mt-auto flex items-center gap-4 pt-6">
                      <IconBadge icon={step.icon} size={48} tone={i === 3 ? "navy" : "soft"} />
                      <div>
                        <span className="font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                          {step.statLabel}
                        </span>
                        <p className="mt-0.5 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.4vw,28px)] font-bold leading-tight text-navy">
                          {step.statValue}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* bridge: the suspension span completes at the peak */}
            <BridgeLine shape="span" on="light" className="mt-[clamp(32px,4vw,52px)] h-[56px] w-full" />
          </PageRail>
        </div>
      )}

      {/* ── Readable fallback: static stack (mobile + no-JS + reduced motion) ── */}
      <div
        className={`relative z-[1] min-h-[100svh] flex-col justify-center py-[clamp(96px,12vw,150px)] ${
          mounted ? "flex min-[900px]:hidden" : "flex"
        }`}
      >
        <PageRail>
          <Header />
          <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[760px]:grid-cols-2">
            {SYSTEM_STEPS.map((step, i) => (
              <StepCard key={step.term} step={step} index={i} reveal />
            ))}
          </div>
        </PageRail>
      </div>
    </section>
  );
}
