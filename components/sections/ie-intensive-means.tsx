"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { registerGsap, gsap, ScrollTrigger, useGSAP, useScrollReveal } from "@/lib/motion";
import { INTENSIVE_MEANS } from "@/components/sections/_intensive-data";

registerGsap();

/* ============================================================
   "What 'intensive' actually means here" — navy.
   The ONE horizontal-scroll moment: on desktop with motion allowed, the
   section pins and the 3 panels travel left→right on a scrubbed xPercent
   track, with a node travelling a horizontal "rhythm" line. On touch /
   reduced-motion / no-JS, the readable vertical stack renders instead
   (mount-gate + matchMedia) — fully reveal-safe.
   ============================================================ */

function MeansCard({
  item,
  reveal = false,
}: {
  item: (typeof INTENSIVE_MEANS)[number];
  reveal?: boolean;
}) {
  return (
    <article
      {...(reveal ? { "data-reveal": true } : {})}
      className="flex flex-col rounded-[24px] border border-[rgba(160,178,255,0.16)] bg-[rgba(217,228,252,0.05)] p-7 backdrop-blur-sm sm:p-8"
    >
      <IconBadge icon={item.icon} size={52} tone="blue" />
      <h3 className="mt-5 font-[family-name:var(--font-gotham)] text-[clamp(18px,1.9vw,22px)] font-bold leading-tight text-[#eef2ff]">
        {item.title}
      </h3>
      <p className="mt-3 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,16px)] leading-[1.6] text-[#aab2e0]">
        {item.body}
      </p>
    </article>
  );
}

function Header() {
  return (
    <div data-reveal className="max-w-[720px]">
      <div className="mb-4">
        <Eyebrow dark tick={false}>What changes</Eyebrow>
      </div>
      <HedCursorEntry
        lead="What changes —"
        accent="and what doesn't."
        tone="dark"
        size="clamp(28px, 4vw, 46px)"
      />
    </div>
  );
}

function Coda() {
  return (
    <p
      data-reveal
      className="text-center font-[family-name:var(--font-gotham)] text-[clamp(20px,2.6vw,30px)] font-bold tracking-[-0.02em] text-[#eef2ff]"
    >
      Speed isn't the product. <span className="text-[#7da0ff]">Rhythm is.</span>
    </p>
  );
}

export function IeIntensiveMeans() {
  const revealRef = useScrollReveal<HTMLElement>();
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);

  // Horizontal track renders only once mounted (JS confirmed). SSR / no-JS get
  // the readable vertical stack below.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const panels = gsap.utils.toArray<HTMLElement>(".ie-h-panel", track);
          const distance = () => track.scrollWidth - pin.clientWidth;

          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // node travels the rhythm line in step with the track
          if (nodeRef.current) {
            gsap.to(nodeRef.current, {
              left: "100%",
              ease: "none",
              scrollTrigger: {
                trigger: pin,
                start: "top top",
                end: () => `+=${distance()}`,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });
          }

          // gentle active-scale as each panel reaches centre
          panels.forEach((panel) => {
            gsap.fromTo(
              panel,
              { scale: 0.96, autoAlpha: 0.55 },
              {
                scale: 1,
                autoAlpha: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: "left center",
                  end: "right center",
                  scrub: true,
                },
              },
            );
          });

          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
          };
        },
      );
      return () => mm.revert();
    },
    { scope: pinRef, dependencies: [mounted] },
  );

  return (
    <section
      ref={revealRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] text-[#eaeefc]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]" />
      </div>

      {/* ── Desktop horizontal track (mounted + fine pointer only) ── */}
      {mounted && (
        <div
          ref={pinRef}
          className="relative z-[1] hidden min-h-[100svh] flex-col justify-center overflow-hidden min-[900px]:flex"
        >
          <PageRail>
            <Header />
          </PageRail>

          {/* horizontal rhythm line with a travelling node */}
          <div className="relative mt-[clamp(28px,4vw,44px)] h-px w-full bg-[rgba(160,178,255,0.18)]" aria-hidden>
            <div
              ref={nodeRef}
              className="absolute top-1/2 left-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_18px_rgba(37,99,235,0.9)]"
            />
          </div>

          <div className="mt-[clamp(28px,4vw,48px)] overflow-hidden">
            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-6 pl-[clamp(20px,5vw,80px)] pr-[40vw] will-change-transform"
            >
              {INTENSIVE_MEANS.map((item) => (
                <div key={item.title} className="ie-h-panel w-[min(420px,80vw)] shrink-0">
                  <MeansCard item={item} />
                </div>
              ))}
              <div className="ie-h-panel flex w-[min(420px,80vw)] shrink-0 items-center">
                <Coda />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Readable fallback: vertical stack (mobile + no-JS + reduced motion) ── */}
      <div
        className={`relative z-[1] min-h-[100svh] flex-col justify-center py-[clamp(96px,12vw,150px)] ${
          mounted ? "flex min-[900px]:hidden" : "flex"
        }`}
      >
        <PageRail>
          <Header />
          <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[760px]:grid-cols-3">
            {INTENSIVE_MEANS.map((item) => (
              <MeansCard key={item.title} item={item} reveal />
            ))}
          </div>
          <div className="mt-[clamp(36px,4vw,52px)]">
            <Coda />
          </div>
        </PageRail>
      </div>
    </section>
  );
}
