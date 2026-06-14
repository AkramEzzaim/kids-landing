"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { IconBadge } from "@/components/patterns/icon-badge";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { registerGsap, gsap, ScrollTrigger, SplitText, useGSAP, useScrollReveal } from "@/lib/motion";
import { INTENSIVE_MEANS } from "@/components/sections/_intensive-data";

registerGsap();

/* ============================================================
   "What changes — and what doesn't." — navy.
   Capsule StickyCols, adapted: a PINNED, scrubbed section where big
   full-bleed image panels swap ONE AT A TIME. The active panel fades +
   scales out while the next slides in from the right (x:100%→0), and the
   incoming title/body roll up via SplitText line masks. It lands on the
   "Speed isn't the product. Rhythm is." coda. A node travels a rhythm line
   in step with the swaps.

   Images are internet placeholders (Unsplash) — see INTENSIVE_MEANS; swap
   for real brand assets at handoff.

   Reveal-safe: mount-gate + matchMedia. Touch / reduced-motion / no-JS get
   the readable vertical stack below (every panel visible). The big swap only
   runs on desktop + fine pointer + motion-allowed.
   ============================================================ */

const PANELS = INTENSIVE_MEANS;

function PanelMedia({ item }: { item: (typeof PANELS)[number] }) {
  return (
    <>
      {/* internet placeholder image — asset stand-in */}
      <img
        src={item.image}
        alt={item.imageAlt}
        data-placeholder
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* navy scrim for text legibility + brand tint */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,76,0.35)_0%,rgba(0,5,62,0.78)_72%,rgba(0,5,62,0.92)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,rgba(37,99,235,0.32)_0%,transparent_60%)]" />
    </>
  );
}

/** The big full-bleed swapping panel: image + overlaid eyebrow/title/body. */
function BigPanel({
  item,
  index,
  total,
}: {
  item: (typeof PANELS)[number];
  index: number;
  total: number;
}) {
  return (
    <article className="im-panel absolute inset-0 overflow-hidden rounded-[clamp(28px,3vw,44px)]">
      <PanelMedia item={item} />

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
function CodaPanel() {
  return (
    <div className="im-coda-panel absolute inset-0 flex items-center justify-center overflow-hidden rounded-[clamp(28px,3vw,44px)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(110%_70%_at_50%_120%,rgba(37,99,235,0.4)_0%,transparent_60%)]" />
      <p className="im-coda relative px-8 text-center font-[family-name:var(--font-gotham)] text-[clamp(30px,5vw,68px)] font-bold leading-[1.05] tracking-[-0.02em] text-[#f3f6ff]">
        Speed isn&apos;t the product.{" "}
        <span className="text-[#7da0ff]">Rhythm is.</span>
      </p>
    </div>
  );
}

/* ── Static fallback pieces (mobile / no-JS / reduced motion) ── */

function FallbackCard({ item }: { item: (typeof PANELS)[number] }) {
  return (
    <article
      data-reveal
      className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[24px] border border-[rgba(160,178,255,0.16)]"
    >
      <PanelMedia item={item} />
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

function Header({ dark = true }: { dark?: boolean }) {
  return (
    <div data-reveal className="max-w-[720px]">
      <div className="mb-4">
        <Eyebrow dark={dark} tick={false}>
          What changes
        </Eyebrow>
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

export function IeIntensiveMeans() {
  const revealRef = useScrollReveal<HTMLElement>();
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);

  // Pinned swap renders only once mounted (JS confirmed). SSR / no-JS get the
  // readable vertical stack below.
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
          // Image cards (throw away on swap) + the finale back-layer (coda).
          const cards = gsap.utils.toArray<HTMLElement>(".im-panel", stage);
          const coda = stage.querySelector<HTMLElement>(".im-coda-panel");
          const codaText = stage.querySelector<HTMLElement>(".im-coda");
          const node = nodeRef.current;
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
          // Cards stack on top of the coda. First card visible; the rest parked
          // to the right, sliding in as each predecessor throws away.
          gsap.set(cards, { xPercent: 0, yPercent: 0, rotation: 0, autoAlpha: 1 });
          gsap.set(cards.slice(1), { xPercent: 100 });
          cards.slice(1).forEach((card) => {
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
          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${beats * 90}%`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          const placeNode = (frac: number, at: string) => {
            if (node) tl.to(node, { left: `${frac * 100}%`, duration: STEP }, at);
          };

          // ── Card-to-card swaps: each card THROWS (drop + fall away) ──
          for (let i = 1; i < cards.length; i++) {
            const prev = cards[i - 1];
            const next = cards[i];
            const label = `swap-${i}`;
            tl.addLabel(label);
            // prev throws: drops down, tips, fades out of frame.
            tl.to(
              prev,
              { yPercent: 120, rotation: -8, autoAlpha: 0, ease: "power2.in", duration: STEP },
              label,
            );
            // next slides in from the right.
            tl.to(next, { xPercent: 0, ease: "power3.out", duration: STEP }, label);
            // its lines roll up behind their masks.
            tl.to(
              next.querySelectorAll(".im-split-inner"),
              { yPercent: 0, stagger: 0.08, duration: STEP },
              `${label}+=${STEP * 0.2}`,
            );
            placeNode(i / beats, label);
          }

          // ── Finale: the LAST card throws → coda bg is exposed → text appears ──
          const last = cards[cards.length - 1];
          tl.addLabel("finale");
          tl.to(
            last,
            { yPercent: 120, rotation: -8, autoAlpha: 0, ease: "power2.in", duration: STEP },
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
          placeNode(1, "finale");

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

            {/* rhythm line with travelling node */}
            <div
              className="relative mt-[clamp(24px,3vw,40px)] h-px w-full bg-[rgba(160,178,255,0.18)]"
              aria-hidden
            >
              <div
                ref={nodeRef}
                className="absolute top-1/2 left-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_18px_rgba(37,99,235,0.9)]"
              />
            </div>

            {/* the big swapping stage — panels are layered absolutely. The
                coda is the back-layer; cards stack on top and throw away. */}
            <div
              ref={stageRef}
              className="relative mt-[clamp(24px,3vw,40px)] h-[min(62vh,640px)] w-full"
            >
              <CodaPanel />
              {PANELS.map((item, i) => (
                <BigPanel key={item.title} item={item} index={i} total={PANELS.length} />
              ))}
            </div>
          </PageRail>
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
            {PANELS.map((item) => (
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
