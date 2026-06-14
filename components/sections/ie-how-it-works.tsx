"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { MediaSlot } from "@/components/patterns/media-slot";
import { registerGsap, gsap, SplitText, useGSAP, useScrollReveal } from "@/lib/motion";
import { HOW_IT_WORKS } from "@/components/sections/_intensive-data";

registerGsap();

/* ============================================================
   "How it works" — navy. Capsule's StickyCols content-swap, rebuilt to
   Bridgeway standards: a pinned, scrubbed stage where the text panel swaps
   01 → 02 → 03 (SplitText line rolls) beside a clip-path image wipe.

   Reveal-safe: mount-gate + matchMedia, scoped GSAP, distinct `hiw-` hooks
   (no global `.col` selectors → no collision with other pinned sections).
   Touch / reduced-motion / no-JS get the readable numbered-step stack below.
   Image is a MediaSlot placeholder (asset handoff).
   ============================================================ */

const STEPS = HOW_IT_WORKS;

function Header() {
  return (
    <div data-reveal className="max-w-[720px]">
      <div className="mb-4">
        <Eyebrow dark tick={false}>
          How it works
        </Eyebrow>
      </div>
      <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#f3f6ff]">
        Three steps in,{" "}
        <span className="text-[#7da0ff]">you&apos;re moving.</span>
      </h2>
    </div>
  );
}

function StepBlock({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="font-[family-name:var(--font-gotham)] text-[clamp(14px,1.4vw,16px)] font-bold tracking-[0.18em] text-[#8ea6ff]">
          {step.num}
        </span>
        <span className="h-px w-10 bg-[rgba(160,178,255,0.4)]" />
      </div>
      <h3 className="hiw-line mt-5 font-[family-name:var(--font-gotham)] text-[clamp(26px,3.4vw,44px)] font-bold leading-[1.04] tracking-[-0.02em] text-[#f3f6ff]">
        {step.title}
      </h3>
      <p className="hiw-line mt-4 max-w-[34ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,20px)] leading-[1.55] text-[#c5cdf2]">
        {step.body}
      </p>
    </>
  );
}

export function IeHowItWorks() {
  const revealRef = useScrollReveal<HTMLElement>();
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const pin = pinRef.current;
      const stage = stageRef.current;
      if (!pin || !stage) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const slides = gsap.utils.toArray<HTMLElement>(".hiw-slide", stage);
          const images = gsap.utils.toArray<HTMLElement>(".hiw-image", stage);
          if (slides.length < 2) return;

          // SplitText each slide's lines into masks so they roll on swap.
          const splits: SplitText[] = [];
          slides.forEach((slide) => {
            slide.querySelectorAll<HTMLElement>(".hiw-line").forEach((el) => {
              splits.push(
                new SplitText(el, { type: "lines", linesClass: "hiw-split-line" }),
              );
            });
          });
          stage.querySelectorAll<HTMLElement>(".hiw-split-line").forEach((line) => {
            line.style.overflow = "hidden";
            line.innerHTML = `<span class="hiw-split-inner inline-block">${line.innerHTML}</span>`;
          });

          // Initial: slide 1 visible; the rest stacked, lines hidden below masks.
          gsap.set(slides, { autoAlpha: 0 });
          gsap.set(slides[0], { autoAlpha: 1 });
          slides.slice(1).forEach((slide) => {
            gsap.set(slide.querySelectorAll(".hiw-split-inner"), { yPercent: 110 });
          });
          // Images: first shown, rest clip-wiped closed (collapsed on the right).
          gsap.set(images, { clipPath: "inset(0% 0% 0% 100%)" });
          gsap.set(images[0], { clipPath: "inset(0% 0% 0% 0%)" });

          const STEP = 1;
          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${(slides.length - 1) * 90}%`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          for (let i = 1; i < slides.length; i++) {
            const prev = slides[i - 1];
            const next = slides[i];
            const label = `swap-${i}`;
            tl.addLabel(label);
            // prev text rolls up + fades; next rolls in.
            tl.to(prev, { autoAlpha: 0, duration: STEP }, label)
              .to(
                prev.querySelectorAll(".hiw-split-inner"),
                { yPercent: -110, stagger: 0.06, duration: STEP },
                label,
              )
              .to(next, { autoAlpha: 1, duration: STEP }, label)
              .to(
                next.querySelectorAll(".hiw-split-inner"),
                { yPercent: 0, stagger: 0.08, duration: STEP },
                `${label}+=${STEP * 0.15}`,
              );
            // image wipe: prev closes left→right, next opens (Capsule clip wipe).
            tl.to(
              images[i - 1],
              { clipPath: "inset(0% 100% 0% 0%)", duration: STEP },
              label,
            ).to(
              images[i],
              { clipPath: "inset(0% 0% 0% 0%)", duration: STEP },
              label,
            );
          }

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
            splits.forEach((s) => s.revert());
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

      {/* ── Desktop pinned swap (mounted + fine pointer only) ── */}
      {mounted && (
        <div
          ref={pinRef}
          className="relative z-[1] hidden min-h-[100svh] flex-col justify-center overflow-hidden py-[clamp(48px,6vw,80px)] min-[900px]:flex"
        >
          <PageRail>
            <Header />

            <div
              ref={stageRef}
              className="mt-[clamp(40px,5vw,64px)] grid grid-cols-[1fr_1.05fr] items-center gap-[clamp(32px,5vw,72px)]"
            >
              {/* left: swapping text panel (slides layered) */}
              <div className="relative min-h-[clamp(280px,34vh,360px)]">
                {STEPS.map((step) => (
                  <div key={step.num} className="hiw-slide absolute inset-0 flex flex-col justify-center">
                    <StepBlock step={step} />
                  </div>
                ))}
              </div>

              {/* right: clip-wiping image stack (placeholders) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[clamp(24px,2.6vw,40px)]">
                {STEPS.map((step) => (
                  <div key={step.num} className="hiw-image absolute inset-0">
                    <MediaSlot
                      label={`Step ${step.num} — ${step.title}`}
                      ratio="4/3"
                      tone="blue"
                      rounded={0}
                      className="!absolute !inset-0 size-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </PageRail>
        </div>
      )}

      {/* ── Readable fallback: numbered-step stack (mobile + no-JS + reduced motion) ── */}
      <div
        className={`relative z-[1] min-h-[100svh] flex-col justify-center py-[clamp(96px,12vw,150px)] ${
          mounted ? "flex min-[900px]:hidden" : "flex"
        }`}
      >
        <PageRail>
          <Header />
          <ol className="mt-[clamp(40px,5vw,64px)] m-0 flex list-none flex-col gap-px overflow-hidden rounded-[24px] border border-[rgba(160,178,255,0.16)] p-0">
            {STEPS.map((step) => (
              <li
                key={step.num}
                data-reveal
                className="flex items-start gap-5 bg-[rgba(217,228,252,0.04)] p-[clamp(20px,4vw,32px)]"
              >
                <span className="font-[family-name:var(--font-gotham)] text-[clamp(15px,3.5vw,18px)] font-bold tracking-[0.12em] text-[#8ea6ff]">
                  {step.num}
                </span>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(19px,4.5vw,24px)] font-bold leading-tight text-[#f3f6ff]">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-inter)] text-[clamp(15px,3.5vw,17px)] leading-[1.55] text-[#c5cdf2]">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </PageRail>
      </div>
    </section>
  );
}
