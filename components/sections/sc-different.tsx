"use client";

import { useRef, type CSSProperties } from "react";
import {
  LuArrowUpRight,
  LuLayers,
  LuCalendarCheck,
  LuTarget,
  LuCompass,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { Button } from "@/components/ui/button";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   S3 — "What makes it different"
   Pinned 100vh stage:
     0) big title + subtitle word reveal
     1) intro fades out → cards scrub in one-by-one
     2) quote + CTAs overlay replaces cards (scroll-driven)
   ============================================================ */

type CardDef = {
  title: string;
  body: string;
  icon: IconType;
  tags: string[];
  side: "left" | "right";
};

const CARDS: CardDef[] = [
  {
    title: "Groups by level",
    body: "You're matched to a group that fits — not dropped into a random room.",
    icon: LuLayers,
    tags: ["Level-matched", "Right fit"],
    side: "left",
  },
  {
    title: "Monthly rhythm",
    body: "4 sessions per month keep speaking regular and harder to abandon.",
    icon: LuCalendarCheck,
    tags: ["4 sessions", "Every month"],
    side: "right",
  },
  {
    title: "Clear purpose",
    body: "The format exists to build speaking confidence — not to fill time.",
    icon: LuTarget,
    tags: ["Confidence", "Structure"],
    side: "left",
  },
  {
    title: "Guided environment",
    body: "Intentional enough to feel worth showing up for, every session.",
    icon: LuCompass,
    tags: ["Intentional", "Worth showing up"],
    side: "right",
  },
];

const QUOTE_A = "The value is not simply more talking.";
const QUOTE_B = "The value is better conditions for speaking to actually improve.";

const INTRO_TITLE = "What makes it different";
const INTRO_SUB =
  "More than a casual conversation group";
const INTRO_BODY =
  "Speaking Club is designed with enough structure to actually support confidence — not a loose, mixed-level room with no real purpose behind it.";

function Words({ text, className, wordClass = "df-word" }: { text: string; className?: string; wordClass?: string }) {
  return (
    <p className={className}>
      {text.split(/(\s+)/).map((part, i) =>
        part.match(/^\s+$/) ? (
          part
        ) : (
          <span key={i} className={`${wordClass} inline-block`}>
            {part}
          </span>
        ),
      )}
    </p>
  );
}

type CardVariant = "white" | "royal" | "soft" | "navy";

const CARD_VARIANTS: CardVariant[] = ["white", "royal", "soft", "navy"];

function FeatureCard({
  title,
  body,
  icon: Icon,
  tags,
  variant = "white",
  className = "",
  style,
}: Omit<CardDef, "side"> & {
  variant?: CardVariant;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <article
      data-variant={variant}
      style={style}
      className={`df-card group relative flex min-h-[clamp(300px,38vh,420px)] flex-col overflow-hidden rounded-[32px] border p-[clamp(28px,3vw,40px)] will-change-transform shadow-[0_28px_70px_-36px_rgba(10,15,76,0.18)] transition-[box-shadow,border-color] duration-500 max-md:min-h-0 max-md:max-h-[min(68svh,460px)] max-md:rounded-[22px] max-md:p-5 max-md:shadow-[0_18px_48px_-28px_rgba(10,15,76,0.28)] [&.is-lit]:border-[rgba(37,99,235,0.45)] [&.is-lit]:shadow-[0_36px_80px_-32px_rgba(37,99,235,0.32)] ${className}`}
    >
      {/* wave ripples — expand from icon circle on hover */}
      <span className="df-waves pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]" aria-hidden>
        <span className="df-wave" />
        <span className="df-wave" />
        <span className="df-wave" />
      </span>

      <div className="df-content relative z-[1] flex min-h-0 flex-1 flex-col">
        <span className="df-icon mb-5 grid h-11 w-11 place-content-center rounded-full transition-colors duration-500 md:mb-8 md:h-14 md:w-14">
          <Icon size={26} strokeWidth={1.75} className="size-[22px] md:size-[26px]" />
        </span>

        <h3 className="df-title font-[var(--font-gotham),sans-serif] text-[21px] font-bold leading-[1.12] tracking-[-0.025em] transition-colors duration-500 md:text-[clamp(22px,2.4vw,28px)] md:leading-[1.1]">
          {title}
        </h3>
        <p className="df-body mt-3 flex-1 text-[14px] leading-[1.6] transition-colors duration-500 md:mt-4 md:text-[clamp(15px,1.5vw,17px)] md:leading-[1.65]">
          {body}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3 md:mt-8 md:items-center md:gap-4">
          <div className="flex flex-wrap gap-x-2.5 gap-y-1 md:gap-x-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="df-tag font-[var(--font-inter),sans-serif] text-[12px] transition-colors duration-500 md:text-[13px]"
              >
                # {tag}
              </span>
            ))}
          </div>
          <span
            aria-hidden
            className="df-arrow grid h-10 w-10 shrink-0 place-content-center rounded-full border transition-all duration-500 group-hover:scale-[1.06] md:h-12 md:w-12"
          >
            <LuArrowUpRight size={20} strokeWidth={2} className="size-[18px] md:size-5" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function ScDifferent() {
  const root = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pinEl = pinRef.current;
        const cardsLayer = scope.querySelector<HTMLElement>(".df-cards-layer");
        const overlay = scope.querySelector<HTMLElement>(".df-overlay");
        const ctas = scope.querySelector<HTMLElement>(".df-ctas");
        const introLayer = scope.querySelector<HTMLElement>(".df-intro-layer");
        const introPill = scope.querySelector<HTMLElement>(".df-intro-pill");
        const introWords = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".df-intro-word"));
        const introBody = scope.querySelector<HTMLElement>(".df-intro-body");
        const cards = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".df-card"));
        const quoteAWords = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".df-quote-a-word"));
        const quoteBWords = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".df-quote-b-word"));
        const quoteA = scope.querySelector<HTMLElement>(".df-quote-a");
        const quoteB = scope.querySelector<HTMLElement>(".df-quote-b");
        const quoteMark = scope.querySelector<HTMLElement>(".df-quote-mark");
        const bgIntro = scope.querySelector<HTMLElement>(".df-bg-intro");
        const bgCards = scope.querySelector<HTMLElement>(".df-bg-cards");
        const bgQuoteA = scope.querySelector<HTMLElement>(".df-bg-quote-a");
        const bgQuoteGap = scope.querySelector<HTMLElement>(".df-bg-quote-gap");
        const bgQuoteB = scope.querySelector<HTMLElement>(".df-bg-quote-b");
        const bgLayers = [bgIntro, bgCards, bgQuoteA, bgQuoteGap, bgQuoteB].filter(
          (el): el is HTMLElement => !!el,
        );

        if (!pinEl || !cardsLayer || !overlay || !introLayer || !cards.length) return;

        const mobileCards = window.matchMedia("(max-width: 767px)").matches;
        const cardEnterX = mobileCards ? 32 : 72;
        const cardEnterY = mobileCards ? 22 : 36;
        const throwX = () => Math.min(window.innerWidth * (mobileCards ? 0.38 : 0.62), mobileCards ? 320 : 720);
        const BG_XFADE = 0.055;

        gsap.set(introLayer, { autoAlpha: 1 });
        gsap.set(introPill, { autoAlpha: 0, y: 20 });
        gsap.set(introWords, { opacity: 0.1, filter: "blur(8px)", y: 32 });
        if (introBody) gsap.set(introBody, { opacity: 0.1, filter: "blur(8px)", y: 24 });
        cards.forEach((el, i) => {
          gsap.set(el, {
            autoAlpha: 0,
            x: CARDS[i]?.side === "right" ? cardEnterX : -cardEnterX,
            scale: mobileCards ? 0.94 : 0.9,
            rotation: 0,
            y: cardEnterY,
          });
        });
        gsap.set(overlay, { autoAlpha: 0 });
        gsap.set(cardsLayer, { autoAlpha: 1 });
        gsap.set(bgLayers, { autoAlpha: 0 });
        if (bgIntro) gsap.set(bgIntro, { autoAlpha: 1 });
        gsap.set(quoteAWords, { opacity: 0.1, filter: "blur(8px)", y: 32 });
        gsap.set(quoteBWords, { opacity: 0.1, filter: "blur(8px)", y: 32 });
        if (quoteA) gsap.set(quoteA, { autoAlpha: 1 });
        if (quoteB) gsap.set(quoteB, { autoAlpha: 0 });
        if (quoteMark) gsap.set(quoteMark, { autoAlpha: 1 });
        if (ctas) gsap.set(ctas, { autoAlpha: 0, y: 28 });

        const INTRO_REVEAL = 0.1;
        const INTRO_HOLD = 0.32;
        const INTRO_OUT = 0.44;
        const CARD_START = 0.46;
        const CARD_REVEAL_END = 0.58;
        const CARD_HOLD = 0.68;
        const EXIT_START = 0.7;
        const QUOTE_A_START = 0.74;
        /** Scroll hold on line 1 — fade only starts after this point */
        const QUOTE_A_HOLD = 0.96;
        const QUOTE_REVEAL = 0.035;
        const QUOTE_FADE = 0.04;
        /** Empty stage after line 1 — no tweens from QUOTE_A_OUT → QUOTE_B_START */
        const QUOTE_GAP = 0.08;
        const QUOTE_A_OUT = QUOTE_A_HOLD + QUOTE_FADE;
        const QUOTE_B_START = QUOTE_A_OUT + QUOTE_GAP;
        const QUOTE_B_HOLD = 0.012;
        const CTA_START = QUOTE_B_START + QUOTE_REVEAL + QUOTE_B_HOLD;
        const cardRevealStep = (CARD_REVEAL_END - CARD_START) / CARDS.length;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: mobileCards ? "+=6400" : "+=10500",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = (self.animation as gsap.core.Timeline | undefined)?.progress() ?? self.progress;

              if (p >= EXIT_START) {
                cards.forEach((c) => c.classList.remove("is-lit"));
                return;
              }

              if (p < CARD_START) return;

              cards.forEach((card, i) => {
                const revealAt = CARD_START + i * cardRevealStep;
                const active = Math.min(
                  CARDS.length - 1,
                  Math.floor((p - CARD_START) / cardRevealStep + 0.001),
                );
                card.classList.toggle("is-lit", i === active && p > revealAt && p < CARD_HOLD);
              });
            },
          },
        });

        const switchBg = (active: HTMLElement | null, at: number) => {
          if (!active) return;
          bgLayers.forEach((layer) => {
            tl.to(
              layer,
              { autoAlpha: layer === active ? 1 : 0, ease: "none", duration: BG_XFADE },
              at,
            );
          });
        };

        // Phase 0 — intro pill + title/subtitle word reveal
        tl.to(introPill, { autoAlpha: 1, y: 0, ease: "none", duration: INTRO_REVEAL * 0.4 }, 0);
        tl.to(
          introWords,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            ease: "none",
            duration: INTRO_REVEAL * 0.85,
            stagger: { each: 0.012, from: "start" },
          },
          0.02,
        );
        if (introBody) {
          tl.to(
            introBody,
            { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: INTRO_REVEAL * 0.45 },
            INTRO_REVEAL * 0.5,
          );
        }

        // Phase 0b — hold (no tweens) then intro fades out
        tl.to(
          introWords,
          {
            opacity: 0.1,
            filter: "blur(10px)",
            y: -36,
            ease: "none",
            duration: INTRO_OUT - INTRO_HOLD,
            stagger: { each: 0.012, from: "end" },
          },
          INTRO_HOLD,
        );
        if (introBody) {
          tl.to(
            introBody,
            { opacity: 0.1, filter: "blur(10px)", y: -24, ease: "none", duration: INTRO_OUT - INTRO_HOLD - 0.02 },
            INTRO_HOLD + 0.02,
          );
        }
        tl.to(introPill, { autoAlpha: 0, y: -16, ease: "none", duration: 0.06 }, INTRO_HOLD + 0.04);
        tl.to(introLayer, { autoAlpha: 0, ease: "none", duration: 0.05 }, INTRO_OUT - 0.02);

        switchBg(bgCards, CARD_START);

        // Phase 1 — cards slide in with settle bounce, then hold before exit
        cards.forEach((card, i) => {
          const at = CARD_START + i * cardRevealStep;
          const d = cardRevealStep;
          tl.to(
            card,
            { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, ease: "none", duration: d * 0.72 },
            at,
          );
          tl.to(card, { y: -16, scale: 1.024, ease: "none", duration: d * 0.14 }, at + d * 0.72);
          tl.to(card, { y: 0, scale: 1, ease: "none", duration: d * 0.14 }, at + d * 0.86);
        });

        // Phase 2 — cards thrown, quote bg in
        switchBg(bgQuoteA, EXIT_START);

        cards.forEach((card, i) => {
          const left = CARDS[i]?.side === "left";
          const tx = throwX();
          tl.to(
            card,
            {
              x: left ? -tx : tx,
              y: i < 2 ? (mobileCards ? -28 : -48) : mobileCards ? 28 : 48,
              rotation: left ? (mobileCards ? -14 : -22) : mobileCards ? 14 : 22,
              scale: mobileCards ? 0.86 : 0.78,
              autoAlpha: 0,
              ease: "none",
              duration: 0.11,
            },
            EXIT_START + i * 0.018,
          );
        });

        tl.to(overlay, { autoAlpha: 1, ease: "none", duration: 0.12 }, EXIT_START + 0.06);

        // Phase 3a — line 1: word reveal → hold → whole block fades out
        tl.to(
          quoteAWords,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            ease: "none",
            duration: QUOTE_REVEAL,
            stagger: { each: 0.012, from: "start" },
          },
          QUOTE_A_START,
        );
        if (quoteA) {
          tl.to(quoteA, { autoAlpha: 0, y: -28, ease: "none", duration: QUOTE_FADE }, QUOTE_A_HOLD);
        }
        if (quoteMark) {
          tl.to(quoteMark, { autoAlpha: 0, ease: "none", duration: QUOTE_FADE }, QUOTE_A_HOLD);
        }

        switchBg(bgQuoteGap, QUOTE_A_OUT);
        if (quoteMark) {
          tl.to(quoteMark, { color: "rgba(255,255,255,0.14)", ease: "none", duration: BG_XFADE }, QUOTE_A_OUT);
        }

        // Phase 3b — QUOTE_GAP: intentional dead zone (no tweens) then line 2 alone → CTAs
        if (quoteMark) {
          tl.set(quoteMark, { autoAlpha: 1 }, QUOTE_B_START);
        }
        if (quoteB) {
          tl.set(quoteB, { autoAlpha: 1 }, QUOTE_B_START);
        }
        switchBg(bgQuoteB, QUOTE_B_START);
        if (quoteMark) {
          tl.to(quoteMark, { color: "rgba(37,99,235,0.11)", ease: "none", duration: BG_XFADE }, QUOTE_B_START);
        }
        tl.to(
          quoteBWords,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            ease: "none",
            duration: QUOTE_REVEAL,
            stagger: { each: 0.012, from: "start" },
          },
          QUOTE_B_START,
        );
        if (ctas) {
          tl.to(ctas, { autoAlpha: 1, y: 0, ease: "none", duration: 0.05 }, CTA_START);
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelector(".df-intro-layer"), { autoAlpha: 0 });
        gsap.set(scope.querySelectorAll(".df-card"), { autoAlpha: 1, x: 0, scale: 1, rotation: 0 });
        gsap.set(scope.querySelector(".df-cards-layer"), { autoAlpha: 0 });
        gsap.set(scope.querySelector(".df-overlay"), { autoAlpha: 1 });
        gsap.set(scope.querySelectorAll(".df-bg-intro, .df-bg-cards, .df-bg-quote-a, .df-bg-quote-gap, .df-bg-quote-b"), {
          autoAlpha: 0,
        });
        gsap.set(scope.querySelector(".df-bg-quote-b"), { autoAlpha: 1 });
        gsap.set(scope.querySelector(".df-quote-a"), { autoAlpha: 1 });
        gsap.set(scope.querySelector(".df-quote-b"), { autoAlpha: 1 });
        gsap.set(scope.querySelectorAll(".df-quote-a-word, .df-quote-b-word"), {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
        });
        gsap.set(scope.querySelector(".df-ctas"), { autoAlpha: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[#f7f9fe] pt-[clamp(96px,14vh,160px)] text-[var(--color-text)]"
    >
      {/* ── pinned stage: intro → cards → quote ── */}
      <div ref={pinRef} className="relative z-[1] h-[100svh] w-full overflow-hidden">
        {/* solid brand washes — alternate light / dark per phase */}
        <div className="df-pin-bg absolute inset-0" aria-hidden>
          <div className="df-bg-intro absolute inset-0 bg-[#f7f9fe]" />
          <div className="df-bg-cards absolute inset-0 bg-[var(--color-navy)]" />
          <div className="df-bg-quote-a absolute inset-0 bg-[var(--color-blue-soft)]" />
          <div className="df-bg-quote-gap absolute inset-0 bg-[var(--color-navy-deep)]" />
          <div className="df-bg-quote-b absolute inset-0 bg-[var(--color-bg)]" />
        </div>

        {/* intro layer — big title + subtitle, fades before cards */}
        <div className="df-intro-layer absolute inset-0 z-[4] flex items-center justify-center px-[clamp(24px,5vw,80px)]">
          <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
            <span className="df-intro-pill mb-8 inline-flex rounded-full bg-[rgba(37,99,235,0.09)] px-5 py-2 font-[var(--font-inter),sans-serif] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
              What makes it different
            </span>
            <Words
              text={INTRO_TITLE}
              wordClass="df-intro-word"
              className="font-[var(--font-gotham),sans-serif] text-[clamp(48px,11vw,120px)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--color-navy)]"
            />
            <Words
              text={INTRO_SUB}
              wordClass="df-intro-word"
              className="mt-[clamp(20px,3vw,32px)] font-[var(--font-gotham),sans-serif] text-[clamp(22px,3vw,34px)] font-bold leading-[1.22] tracking-[-0.02em] text-[var(--color-navy)]"
            />
            <p className="df-intro-body mt-5 max-w-[560px] text-[clamp(15px,1.6vw,17px)] leading-[1.72] text-[var(--color-text-muted)]">
              {INTRO_BODY}
            </p>
          </div>
        </div>

        {/* cards layer — mobile: stacked deck in one slot; desktop: 2×2 grid */}
        <div className="df-cards-layer absolute inset-0 z-[2] flex items-center justify-center px-4 sm:px-6 md:px-[clamp(24px,5vw,80px)]">
          <div className="relative h-[min(68svh,460px)] w-full max-w-[1100px] md:h-auto md:grid md:grid-cols-2 md:gap-7">
            {CARDS.map((c, i) => (
              <FeatureCard
                key={c.title}
                {...c}
                variant={CARD_VARIANTS[i % CARD_VARIANTS.length]}
                style={{ zIndex: i + 1 }}
                className="max-md:absolute max-md:inset-0 max-md:mx-auto max-md:w-full"
              />
            ))}
          </div>
        </div>

        {/* overlay — quote + CTAs */}
        <div className="df-overlay pointer-events-none absolute inset-0 z-[3] flex items-center justify-center px-[clamp(24px,5vw,80px)] opacity-0">
          <div className="flex max-w-[960px] flex-col items-center gap-10 text-center">
            <blockquote className="relative w-full min-h-[clamp(120px,18vw,200px)]">
              <span
                aria-hidden
                className="df-quote-mark pointer-events-none absolute -left-4 -top-10 font-[var(--font-gotham),sans-serif] text-[clamp(100px,18vw,180px)] font-bold leading-none text-[rgba(37,99,235,0.11)]"
              >
                &ldquo;
              </span>
              <div className="df-quote-a relative">
                <Words
                  text={QUOTE_A}
                  wordClass="df-quote-a-word"
                  className="relative font-[var(--font-gotham),sans-serif] text-[clamp(44px,6.4vw,64px)] font-bold leading-[1.22] tracking-[-0.03em] text-[var(--color-navy)]"
                />
              </div>
              <div className="df-quote-b absolute inset-0 flex items-center justify-center">
                <Words
                  text={QUOTE_B}
                  wordClass="df-quote-b-word"
                  className="relative font-[var(--font-gotham),sans-serif] text-[clamp(44px,6.4vw,64px)] font-bold leading-[1.22] tracking-[-0.03em] text-[var(--color-primary)]"
                />
              </div>
            </blockquote>

            <div className="df-ctas pointer-events-auto flex flex-wrap items-center justify-center gap-3.5">
              <Button variant="primary">Enroll now</Button>
              <Button variant="ghost">Free level test</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[clamp(80px,12vh,120px)]" aria-hidden />

      <style jsx global>{`
        /* ── wave hover fill (origin = icon circle) ── */
        .df-card .df-wave {
          position: absolute;
          left: calc(clamp(28px, 3vw, 40px) + 28px);
          top: calc(clamp(28px, 3vw, 40px) + 28px);
          width: 56px;
          height: 56px;
          transform: translate(-50%, -50%) scale(0);
          transition:
            transform 0.75s cubic-bezier(0.16, 1, 0.3, 1),
            opacity 0.55s ease;
          opacity: 0.9;
        }
        .df-card .df-wave:nth-child(1) {
          border-radius: 58% 42% 52% 48% / 48% 54% 46% 52%;
        }
        .df-card .df-wave:nth-child(2) {
          border-radius: 44% 56% 48% 52% / 52% 44% 56% 48%;
          transition-delay: 0.08s;
          opacity: 0.72;
        }
        .df-card .df-wave:nth-child(3) {
          border-radius: 52% 48% 44% 56% / 46% 52% 48% 54%;
          transition-delay: 0.16s;
          opacity: 0.5;
        }
        /* scale to card diagonal — full-width mobile needs more than 2-col desktop */
        .df-card:hover .df-wave {
          transform: translate(-50%, -50%) scale(46);
          opacity: 1;
        }
        @media (max-width: 767px) {
          .df-card .df-wave {
            left: calc(20px + 22px);
            top: calc(20px + 22px);
            width: 44px;
            height: 44px;
          }
          .df-card:hover .df-wave {
            transform: translate(-50%, -50%) scale(24);
          }
        }

        @media (min-width: 768px) {
          .df-card:hover .df-wave {
            transform: translate(-50%, -50%) scale(32);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .df-card .df-wave {
            transition-duration: 0.01ms;
          }
        }

        /* ── white ── */
        .df-card[data-variant="white"] {
          background: var(--color-bg);
          border-color: rgba(10, 15, 76, 0.08);
        }
        .df-card[data-variant="white"] .df-wave {
          background: var(--color-primary);
        }
        .df-card[data-variant="white"] .df-title {
          color: var(--color-navy);
        }
        .df-card[data-variant="white"] .df-body,
        .df-card[data-variant="white"] .df-tag {
          color: var(--color-text-muted);
        }
        .df-card[data-variant="white"] .df-icon {
          background: rgba(10, 15, 76, 0.05);
          color: var(--color-navy);
        }
        .df-card[data-variant="white"] .df-arrow {
          border-color: rgba(10, 15, 76, 0.1);
          background: var(--color-bg);
          color: var(--color-navy);
        }
        .df-card[data-variant="white"]:hover .df-title,
        .df-card[data-variant="white"]:hover .df-body,
        .df-card[data-variant="white"]:hover .df-tag,
        .df-card[data-variant="white"]:hover .df-icon {
          color: #fff;
        }
        .df-card[data-variant="white"]:hover .df-icon {
          background: rgba(255, 255, 255, 0.18);
        }
        .df-card[data-variant="white"]:hover .df-arrow {
          border-color: rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.14);
          color: #fff;
        }

        /* ── royal blue ── */
        .df-card[data-variant="royal"] {
          background: var(--color-primary);
          border-color: rgba(255, 255, 255, 0.18);
        }
        .df-card[data-variant="royal"] .df-wave {
          background: var(--color-navy);
        }
        .df-card[data-variant="royal"] .df-title,
        .df-card[data-variant="royal"] .df-body,
        .df-card[data-variant="royal"] .df-tag,
        .df-card[data-variant="royal"] .df-icon {
          color: #fff;
        }
        .df-card[data-variant="royal"] .df-body,
        .df-card[data-variant="royal"] .df-tag {
          opacity: 0.88;
        }
        .df-card[data-variant="royal"] .df-icon {
          background: rgba(255, 255, 255, 0.16);
        }
        .df-card[data-variant="royal"] .df-arrow {
          border-color: rgba(255, 255, 255, 0.45);
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
        }
        .df-card[data-variant="royal"]:hover .df-body,
        .df-card[data-variant="royal"]:hover .df-tag {
          opacity: 0.82;
        }
        .df-card[data-variant="royal"]:hover .df-icon {
          background: rgba(255, 255, 255, 0.14);
        }
        .df-card[data-variant="royal"]:hover .df-arrow {
          background: var(--color-primary);
          border-color: rgba(255, 255, 255, 0.6);
        }

        /* ── soft blue ── */
        .df-card[data-variant="soft"] {
          background: var(--color-blue-soft);
          border-color: rgba(37, 99, 235, 0.14);
        }
        .df-card[data-variant="soft"] .df-wave {
          background: var(--color-primary);
        }
        .df-card[data-variant="soft"] .df-title {
          color: var(--color-navy);
        }
        .df-card[data-variant="soft"] .df-body,
        .df-card[data-variant="soft"] .df-tag {
          color: var(--color-text-muted);
        }
        .df-card[data-variant="soft"] .df-icon {
          background: rgba(37, 99, 235, 0.12);
          color: var(--color-primary);
        }
        .df-card[data-variant="soft"] .df-arrow {
          border-color: rgba(37, 99, 235, 0.28);
          background: rgba(255, 255, 255, 0.55);
          color: var(--color-primary);
        }
        .df-card[data-variant="soft"]:hover .df-title,
        .df-card[data-variant="soft"]:hover .df-body,
        .df-card[data-variant="soft"]:hover .df-tag,
        .df-card[data-variant="soft"]:hover .df-icon {
          color: #fff;
        }
        .df-card[data-variant="soft"]:hover .df-icon {
          background: rgba(255, 255, 255, 0.18);
        }
        .df-card[data-variant="soft"]:hover .df-arrow {
          border-color: rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.14);
          color: #fff;
        }

        /* ── navy ── */
        .df-card[data-variant="navy"] {
          background: var(--color-navy);
          border-color: rgba(255, 255, 255, 0.12);
        }
        .df-card[data-variant="navy"] .df-wave {
          background: var(--color-primary);
        }
        .df-card[data-variant="navy"] .df-title,
        .df-card[data-variant="navy"] .df-icon {
          color: #eef2ff;
        }
        .df-card[data-variant="navy"] .df-body,
        .df-card[data-variant="navy"] .df-tag {
          color: #aab2e0;
        }
        .df-card[data-variant="navy"] .df-icon {
          background: rgba(255, 255, 255, 0.1);
        }
        .df-card[data-variant="navy"] .df-arrow {
          border-color: rgba(255, 255, 255, 0.35);
          background: rgba(255, 255, 255, 0.08);
          color: #eef2ff;
        }
        .df-card[data-variant="navy"]:hover .df-title,
        .df-card[data-variant="navy"]:hover .df-body,
        .df-card[data-variant="navy"]:hover .df-tag,
        .df-card[data-variant="navy"]:hover .df-icon {
          color: #fff;
        }
        .df-card[data-variant="navy"]:hover .df-icon {
          background: rgba(255, 255, 255, 0.18);
        }
        .df-card[data-variant="navy"]:hover .df-arrow {
          border-color: rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.14);
          color: #fff;
        }
      `}</style>
    </section>
  );
}
