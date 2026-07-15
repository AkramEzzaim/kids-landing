"use client";

import { useEffect, useRef, useState } from "react";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { KidCloud, MissionBadge, PlayfulStar, SparkleDoodle } from "@/components/features/kids-shared/kids-space-decor";
import {
  KidsIndividualSpaceBg,
  KIP_SPACE_SECTION,
  SectionEyebrow,
} from "@/components/features/kids-shared/kids-individual-ui";
import { KIP_FOCUS_TAGS } from "@/components/features/kids-individual/_kids-individual-data";
import { registerGsap, gsap, useGSAP, useScrollReveal, pinnedTimeline, M, MQ } from "@/lib/motion";

registerGsap();

const FOCUS_COUNT = KIP_FOCUS_TAGS.length;
const STEP_COUNT = FOCUS_COUNT + 1;
const SCROLL_PER_STEP = 520;
const PIN_HOLD = 420;
const PIN_SCROLL = (STEP_COUNT - 1) * SCROLL_PER_STEP + PIN_HOLD;
const STACK_PEEK = 20;
const STACK_SCALE = 0.045;
const BLUR_STEP = 6;
const STAGE_HEIGHT = "h-[min(820px,calc(100svh-56px))]";
const STACK_Z = ["z-[1]", "z-[2]", "z-[3]", "z-[4]", "z-[5]", "z-[6]"] as const;
const CARD_TILTS = [-2, 2.5, -1.5, 2, -2.5, 1.5] as const;

const CLOSING_QUOTE =
  "The aim is to help the child move with more support, not just more intensity.";

function FocusStageCard({
  tag,
  index,
  stage = false,
}: {
  tag: (typeof KIP_FOCUS_TAGS)[number];
  index: number;
  stage?: boolean;
}) {
  const Icon = tag.icon;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      data-focus-card={stage ? true : undefined}
      className={`group relative overflow-hidden rounded-[clamp(28px,3.2vw,38px)] bg-gradient-to-br ${tag.accent} shadow-[0_18px_52px_-14px_rgba(8,24,68,0.55)] ${
        stage
          ? `absolute inset-x-0 top-0 mx-auto w-full max-w-[min(100%,560px)] p-[clamp(28px,3.5vw,40px)] will-change-transform ${STACK_Z[index] ?? "z-[1]"}${index > 0 ? " opacity-0" : ""}`
          : "p-[clamp(20px,2.4vw,26px)]"
      }`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-white/20 blur-2xl" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_90%_at_8%_0%,rgba(255,255,255,0.5)_0%,transparent_58%)]"
        aria-hidden
      />
      <PlayfulStar className="pointer-events-none absolute right-4 top-3 size-4 text-white/70" aria-hidden />
      <SparkleDoodle className="pointer-events-none absolute bottom-3 left-4 size-3.5 text-white/45" aria-hidden />

      <div className={`relative flex items-center ${stage ? "gap-5" : "gap-3.5"}`}>
        <span
          className={`grid shrink-0 place-items-center rounded-full bg-white/30 text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-sm ${
            stage ? "size-[clamp(56px,6.5vw,68px)]" : "size-[clamp(48px,5.5vw,56px)]"
          }`}
        >
          <Icon className={stage ? "size-[clamp(26px,3vw,32px)]" : "size-[clamp(22px,2.4vw,26px)]"} strokeWidth={2.25} aria-hidden />
        </span>
        <p
          className={`m-0 flex-1 font-[family-name:var(--font-gotham)] font-bold capitalize leading-snug tracking-[-0.02em] text-white drop-shadow-[0_2px_8px_rgba(15,23,42,0.28)] ${
            stage ? "text-[clamp(20px,2.4vw,30px)]" : "text-[clamp(14px,1.5vw,18px)]"
          }`}
        >
          {tag.label}
        </p>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0f172a]/20 font-[family-name:var(--font-inter)] text-[11px] font-bold text-white backdrop-blur-sm">
          {num}
        </span>
      </div>
    </article>
  );
}

function FocusFallbackGrid() {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[560px]:grid-cols-2 min-[560px]:gap-5">
      {KIP_FOCUS_TAGS.map((tag, i) => (
        <li key={tag.label}>
          <FocusStageCard tag={tag} index={i} />
        </li>
      ))}
    </ul>
  );
}

function ClosingQuote({ stage = false }: { stage?: boolean }) {
  return (
    <div
      data-focus-quote={stage ? true : undefined}
      className={
        stage
          ? "absolute inset-0 z-[7] mx-auto flex max-w-[min(100%,640px)] flex-col items-center justify-center px-[clamp(24px,4vw,48px)] text-center opacity-0 will-change-transform"
          : "mt-[clamp(36px,5vw,48px)] px-2 text-center"
      }
    >
      <PlayfulStar className="mb-5 size-6 text-[#fde047]" aria-hidden />
      <p className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.8vw,36px)] font-bold leading-[1.28] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(8,24,68,0.35)]">
        {CLOSING_QUOTE}
      </p>
      <SparkleDoodle className="mt-5 size-5 text-[#bfdbfe]/70" aria-hidden />
    </div>
  );
}

export function KidsIndividualTargets() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const pinRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const pin = pinRef.current;
      const stack = stackRef.current;
      if (!pin || !stack) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-focus-card]", stack);
      const quote = stack.querySelector<HTMLElement>("[data-focus-quote]");
      if (!cards.length || !quote) return;

      // Raw matchMedia kept: the second branch is a width-independent
      // "(prefers-reduced-motion: reduce)" restore (no MQ constant —
      // MQ.staticFallback would newly fire it on mobile+motion too), so the
      // pair doesn't fit useMotionMedia's {desktop, static} shape.
      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const cardTilt = (i: number) => CARD_TILTS[i % CARD_TILTS.length] ?? 0;

        cards.forEach((card, i) => {
          gsap.set(card, { transformOrigin: "50% 0%" });
        });

        gsap.set(cards[0], { y: 0, scale: 1, rotation: cardTilt(0), filter: "blur(0px)", autoAlpha: 1 });
        cards.slice(1).forEach((card, i) => {
          gsap.set(card, {
            y: "118%",
            scale: 0.92,
            rotation: 3,
            filter: "blur(12px)",
            autoAlpha: 1,
          });
        });
        gsap.set(quote, { y: "90%", scale: 0.92, autoAlpha: 0, filter: "blur(8px)" });

        const stepDur = 1;
        return pinnedTimeline({
          trigger: pin,
          end: `+=${PIN_SCROLL}`,
          scrub: 0.55,
          build: (tl) => {
            for (let i = 1; i < cards.length; i++) {
              const label = `focus-${i}`;
              tl.addLabel(label, (i - 1) * stepDur);
              const incoming = cards[i];

              tl.fromTo(
                incoming,
                { y: "118%", scale: 0.92, rotation: 3, filter: "blur(12px)" },
                {
                  y: 0,
                  scale: 1,
                  rotation: cardTilt(i),
                  filter: "blur(0px)",
                  ease: M.easeOut,
                  duration: stepDur,
                },
                label,
              );

              for (let j = 0; j < i; j++) {
                const depth = i - j;
                const buried = cards[j];
                tl.to(
                  buried,
                  {
                    y: -depth * STACK_PEEK,
                    scale: 1 - depth * STACK_SCALE,
                    rotation: cardTilt(j) - depth * 2,
                    filter: `blur(${Math.min(depth * BLUR_STEP, 20)}px)`,
                    autoAlpha: Math.max(0.15, 1 - depth * 0.14),
                    ease: M.easeInOut,
                    duration: stepDur,
                  },
                  label,
                );
              }
            }

            const quoteLabel = "quote";
            tl.addLabel(quoteLabel, (cards.length - 1) * stepDur);

            tl.to(
              cards,
              {
                y: "-28%",
                scale: 0.88,
                autoAlpha: 0,
                filter: "blur(10px)",
                stagger: 0.04,
                ease: "power2.in",
                duration: stepDur * 0.72,
              },
              quoteLabel,
            );

            tl.fromTo(
              quote,
              { y: "70%", scale: 0.9, autoAlpha: 0, filter: "blur(10px)" },
              {
                y: 0,
                scale: 1,
                autoAlpha: 1,
                filter: "blur(0px)",
                ease: M.easeOut,
                duration: stepDur * 0.78,
              },
              `${quoteLabel}+=${stepDur * 0.12}`,
            );

            tl.to({}, { duration: 0.45 });
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(cards, { autoAlpha: 1, y: 0, scale: 1, rotation: 0, filter: "blur(0px)" });
        gsap.set(quote, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" });
      });

      return () => mm.revert();
    },
    { scope: pinRef, dependencies: [mounted] },
  );

  return (
    <section ref={sectionRef} className={KIP_SPACE_SECTION}>
      <KidsIndividualSpaceBg />
      <KidCloud className="pointer-events-none absolute right-[3%] top-[10%] w-[min(20vw,120px)] text-white/40" />

      <PageRail className="relative z-[1]">
        <div className="max-w-[680px]">
          <div data-reveal className="mb-4">
            <MissionBadge>What it targets</MissionBadge>
          </div>
          <div data-reveal>
            <HedCursorEntry
              tone="dark"
              lead="Not more content,"
              accent="more precision"
              size="clamp(28px, 4vw, 46px)"
              onComplete={() => setSubPlay(true)}
            />
          </div>
          <div className="mt-5 max-w-[52ch]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.15}
              blurStrength={3}
              size="clamp(16px,1.7vw,19px)"
              color="#dbeafe"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62]"
            >
              Private lessons focus on the child&apos;s current stage and what&apos;s slowing progress down.
            </ScrollReveal>
          </div>
        </div>

        <div data-reveal className="mt-[clamp(36px,5vw,52px)] mb-5 flex items-center gap-3">
          <SectionEyebrow>Focus areas</SectionEyebrow>
          <PlayfulStar className="size-4 text-[#fde047]" />
        </div>
      </PageRail>

      <div ref={pinRef} className="relative z-[1] hidden min-[900px]:block motion-reduce:hidden">
        <div ref={stackRef} className={`relative mx-auto w-full max-w-[640px] px-[clamp(20px,4vw,48px)] ${STAGE_HEIGHT}`}>
          {KIP_FOCUS_TAGS.map((tag, i) => (
            <FocusStageCard key={tag.label} tag={tag} index={i} stage />
          ))}
          <ClosingQuote stage />
        </div>
      </div>

      <PageRail className="relative z-[1] pb-[clamp(80px,10vw,120px)] min-[900px]:hidden motion-reduce:min-[900px]:block">
        <FocusFallbackGrid />
        <ClosingQuote />
      </PageRail>
    </section>
  );
}
