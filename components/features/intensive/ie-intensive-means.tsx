"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/core/eyebrow";
import { IconBadge } from "@/components/core/icon-badge";
import { PageRail } from "@/components/core/page-rail";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { registerGsap, gsap, ScrollTrigger, SplitText, useGSAP, useScrollReveal, pinnedTimeline, M } from "@/lib/motion";
import { Placeholder } from "@/components/core/placeholder";
import { getIntensiveContent } from "@/components/features/intensive/_intensive-data";
import type { PageSegment } from "@/lib/page-segment";

registerGsap();

type IntensiveMeansItem = ReturnType<typeof getIntensiveContent>["means"][number];
type IntensiveMeansCoda = ReturnType<typeof getIntensiveContent>["meansCoda"];

/** Entry rotation (deg) per panel index — each card lands at a different angle. */
const ENTER_ROT: Record<number, number> = { 1: 7, 2: -10 };

function PanelMedia() {
  return <Placeholder className="absolute inset-0" iconSize={48} />;
}

/** The big full-bleed swapping panel: image + overlaid eyebrow/title/body. */
function BigPanel({
  item,
  index,
  total,
}: {
  item: IntensiveMeansItem;
  index: number;
  total: number;
}) {
  return (
    <article className="im-panel absolute inset-0 overflow-hidden rounded-[clamp(28px,3vw,44px)]">
      <PanelMedia />

      <div className="absolute inset-0 flex items-end">
        <div className="im-copy w-full p-[clamp(28px,5vw,72px)]">
          <div className="flex items-center gap-4">
            <IconBadge icon={item.icon} size={56} tone="blue" />
            <span className="font-[family-name:var(--font-inter)] text-[13px] font-bold uppercase tracking-[0.18em] text-[#8ea6ff]">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
          <h3 className="im-line mt-6 max-w-[14ch] font-[family-name:var(--font-gotham)] text-[clamp(34px,6vw,78px)] font-bold leading-[0.98] tracking-[-0.02em] text-[#f3f6ff]">
            {item.title}
          </h3>
          <p className="im-line mt-5 max-w-[36ch] font-[family-name:var(--font-inter)] text-[clamp(17px,2vw,24px)] leading-[1.5] text-[#c5cdf2]">
            {item.body}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * Finale back-layer: sits BEHIND the card stack. Its navy bg is revealed when
 * the last card throws away, then the text appears per-word (handled in GSAP).
 */
function CodaPanel({ coda }: { coda: IntensiveMeansCoda }) {
  return (
    <div className="im-coda-panel absolute inset-0 flex items-center justify-center overflow-hidden rounded-[clamp(28px,3vw,44px)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_120%,rgba(37,99,235,0.4)_0%,transparent_60%)]" />
      <p className="im-coda relative px-8 text-center font-[family-name:var(--font-gotham)] text-[clamp(30px,5vw,68px)] font-bold leading-[1.05] tracking-[-0.02em] text-[#f3f6ff]">
        {coda.lead}{" "}
        <span className="text-[#7da0ff]">{coda.accent}</span>
      </p>
    </div>
  );
}

/* ── Static fallback pieces (mobile / no-JS / reduced motion) ── */

function FallbackCard({ item }: { item: IntensiveMeansItem }) {
  return (
    <article
      data-reveal
      className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[24px] border border-[rgba(160,178,255,0.16)]"
    >
      <PanelMedia />
      <div className="relative p-7">
        <IconBadge icon={item.icon} size={48} tone="blue" />
        <h3 className="mt-4 font-[family-name:var(--font-gotham)] text-[clamp(20px,5vw,26px)] font-bold leading-tight text-[#f3f6ff]">
          {item.title}
        </h3>
        <p className="mt-2.5 font-[family-name:var(--font-inter)] text-[clamp(15px,3.5vw,17px)] leading-[1.55] text-[#c5cdf2]">
          {item.body}
        </p>
      </div>
    </article>
  );
}

function Header({ dark = true, reveal = true }: { dark?: boolean; reveal?: boolean }) {
  return (
    <div {...(reveal ? { "data-reveal": true } : {})} className="max-w-[720px]">
      <div className="mb-4">
        <Eyebrow dark={dark} tick={false}>
          What changes
        </Eyebrow>
      </div>
      <HedCursorEntry
        lead="What changes,"
        accent="and what doesn't."
        tone="dark"
        size="clamp(28px, 4vw, 46px)"
      />
    </div>
  );
}

export function IeIntensiveMeans({ segment = "adults" }: { segment?: PageSegment }) {
  const { means: panels, meansCoda } = getIntensiveContent(segment);
  const revealRef = useScrollReveal<HTMLElement>();
  const stagePinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Pinned swap renders only once mounted (JS confirmed). SSR / no-JS get the
  // readable vertical stack below.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Genuinely different query: adds `(pointer: fine)` on top of the house
  // desktop line, deliberately excluding touch devices from the heavy
  // SplitText/pinned swap even when they're wide + motion-allowed. Folding it
  // into useMotionMedia's `desktop` (which lacks that clause) would change
  // which devices get the animation, so it keeps a direct gsap.matchMedia.
  useGSAP(
    () => {
      const viewport = stagePinRef.current;
      const stage = stageRef.current;
      if (!viewport || !stage) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          // Image cards (throw away on swap) + the finale back-layer (coda).
          const cards = gsap.utils.toArray<HTMLElement>(".im-panel", stage);
          const coda = stage.querySelector<HTMLElement>(".im-coda-panel");
          const codaText = stage.querySelector<HTMLElement>(".im-coda");
          if (cards.length < 2 || !coda || !codaText) return;

          // SplitText each CARD's title/body into masked lines (roll up on swap).
          const splits: SplitText[] = [];
          cards.forEach((card) => {
            card.querySelectorAll<HTMLElement>(".im-line").forEach((el) => {
              splits.push(
                new SplitText(el, { type: "lines", linesClass: "im-split-line" }),
              );
            });
          });
          stage.querySelectorAll<HTMLElement>(".im-split-line").forEach((line) => {
            line.style.overflow = "hidden";
            line.innerHTML = `<span class="im-split-inner inline-block">${line.innerHTML}</span>`;
          });

          // The coda finale text reveals per-WORD (scale + blur) — distinct from
          // the cards' line-roll. Split into words behind no mask.
          const codaSplit = new SplitText(codaText, {
            type: "words",
            wordsClass: "im-coda-word",
          });
          splits.push(codaSplit);
          const codaWords = codaText.querySelectorAll<HTMLElement>(".im-coda-word");

          // ── Initial layered state ──
          // First card visible; the rest parked off-screen (alternating sides),
          // each at its own entry rotation, faded out.
          gsap.set(cards[0], { xPercent: 0, rotation: 0, autoAlpha: 1 });
          cards.slice(1).forEach((card, j) => {
            const i = j + 1;
            const fromRight = i % 2 === 1;
            gsap.set(card, {
              xPercent: fromRight ? 105 : -105,
              rotation: ENTER_ROT[i] ?? (fromRight ? 8 : -8),
              autoAlpha: 0,
            });
            gsap.set(card.querySelectorAll(".im-split-inner"), { yPercent: 110 });
          });
          // Coda waits behind, text hidden until the finale.
          gsap.set(coda, { autoAlpha: 1 });
          gsap.set(codaWords, { autoAlpha: 0, scale: 1.06, filter: "blur(8px)" });

          ScrollTrigger.refresh();

          // One scrubbed, pinned timeline. Each swap = one "beat".
          const STEP = 1; // relative duration per swap
          // beats: (cards.length - 1) card-to-card swaps + 1 finale beat
          const beats = cards.length;
          const pinCleanup = pinnedTimeline({
            trigger: viewport,
            end: () => `+=${beats * 90}%`,
            scrub: 1,
            build: (tl) => {
              tl.defaults({ ease: M.easeInOut });

              // ── Card-to-card swaps: alternate enter L/R, fade in/out, unique rotation ──
              for (let i = 1; i < cards.length; i++) {
                const prev = cards[i - 1];
                const next = cards[i];
                const fromRight = i % 2 === 1;
                const label = `swap-${i}`;
                tl.addLabel(label);

                // Outgoing card fades out with a slight counter-drift.
                tl.to(
                  prev,
                  {
                    autoAlpha: 0,
                    xPercent: fromRight ? -12 : 12,
                    rotation: fromRight ? -5 : 5,
                    ease: "power2.in",
                    duration: STEP * 0.9,
                  },
                  label,
                );
                // Incoming card slides from alternating side, fades in, rotation settles.
                tl.to(
                  next,
                  {
                    xPercent: 0,
                    rotation: 0,
                    autoAlpha: 1,
                    ease: M.easeOut,
                    duration: STEP,
                  },
                  label,
                );
                tl.to(
                  next.querySelectorAll(".im-split-inner"),
                  { yPercent: 0, stagger: 0.08, duration: STEP },
                  `${label}+=${STEP * 0.2}`,
                );
              }

              // ── Finale: last card fades out → coda text appears ──
              const last = cards[cards.length - 1];
              const lastIdx = cards.length - 1;
              const lastFromRight = lastIdx % 2 === 1;
              tl.addLabel("finale");
              tl.to(
                last,
                {
                  autoAlpha: 0,
                  xPercent: lastFromRight ? -12 : 12,
                  rotation: lastFromRight ? -5 : 5,
                  ease: "power2.in",
                  duration: STEP * 0.9,
                },
                "finale",
              );
              // text appears per-word: settle from scale + blur, accent lands last.
              tl.to(
                codaWords,
                {
                  autoAlpha: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  stagger: 0.1,
                  ease: "power2.out",
                  duration: STEP,
                },
                `finale+=${STEP * 0.45}`,
              );
            },
          });

          return () => {
            pinCleanup();
            splits.forEach((s) => s.revert());
          };
        },
      );
      return () => mm.revert();
    },
    { scope: stagePinRef, dependencies: [mounted] },
  );

  // a11y fix: the pinned stage is shown by width alone (`min-[900px]:flex`),
  // independent of motion pref, so a reduced-motion desktop visitor would
  // otherwise see every `.im-panel` at its default full opacity, absolutely
  // stacked with no gsap.set() ever run to park/order them — only the
  // topmost panel is visible, the rest (and the coda) are lost behind it.
  // Swap to the readable fallback stack instead (same swap used for mobile).
  // Bespoke query (not the shared MQ.staticFallback): also catches ≥900px
  // coarse-pointer devices (e.g. iPad landscape). The desktop branch above
  // requires `(pointer: fine)`, so a ≥900px touch device with motion allowed
  // would otherwise match neither branch and the `.im-panel`s would render
  // stacked/broken with no gsap.set() ever run to park/order them.
  useGSAP(
    () => {
      const viewport = stagePinRef.current;
      if (!viewport) return;
      const mm = gsap.matchMedia();
      mm.add(
        "(max-width: 899px), (prefers-reduced-motion: reduce), (min-width: 900px) and (pointer: coarse)",
        () => {
          const header = viewport.previousElementSibling as HTMLElement | null;
          const fallback = viewport.nextElementSibling as HTMLElement | null;
          gsap.set(viewport, { display: "none" });
          if (header) gsap.set(header, { display: "none" });
          if (fallback) gsap.set(fallback, { display: "flex" });
        },
      );
      return () => mm.revert();
    },
    { scope: stagePinRef, dependencies: [mounted] },
  );

  return (
    <section
      ref={revealRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] text-[#eaeefc]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_-10%,#1e3a8a_0%,rgba(30,58,138,0)_55%)]" />
      </div>

      <PageRail className="relative z-[1] hidden pt-[clamp(48px,6vw,72px)] pb-[clamp(28px,4vw,40px)] min-[900px]:block">
        <Header reveal={false} />
      </PageRail>

      {/* ── Desktop pinned swap (mounted + fine pointer only) ── */}
      {mounted && (
        <div
          ref={stagePinRef}
          className="relative z-[1] hidden h-[min(100dvh,860px)] w-full items-center justify-center overflow-hidden px-[clamp(20px,4vw,48px)] min-[900px]:flex"
        >
          <div
            ref={stageRef}
            className="relative h-[min(68vh,640px)] w-full max-w-[1120px]"
          >
            <CodaPanel coda={meansCoda} />
            {panels.map((item, i) => (
              <BigPanel key={item.title} item={item} index={i} total={panels.length} />
            ))}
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
            {panels.map((item) => (
              <FallbackCard key={item.title} item={item} />
            ))}
          </div>
          <div className="mt-[clamp(36px,4vw,52px)]">
            <p
              data-reveal
              className="text-center font-[family-name:var(--font-gotham)] text-[clamp(20px,2.6vw,30px)] font-bold tracking-[-0.02em] text-[#eef2ff]"
            >
              Speed isn&apos;t the product.{" "}
              <span className="text-[#7da0ff]">Rhythm is.</span>
            </p>
          </div>
        </PageRail>
      </div>
    </section>
  );
}
