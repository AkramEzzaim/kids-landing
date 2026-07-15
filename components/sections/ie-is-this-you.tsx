"use client";

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuMinus } from "react-icons/lu";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { CaretRevealText, driveCaretReveal } from "@/components/patterns/caret-reveal";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { MediaSlot } from "@/components/patterns/media-slot";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { BorderGlow } from "@/components/ui/border-glow";
import { registerGsap, gsap, useGSAP, useScrollReveal, useMotionMedia, pinnedTimeline, M } from "@/lib/motion";
import { getIntensiveContent } from "@/components/sections/_intensive-data";
import type { PageSegment } from "@/lib/page-segment";

registerGsap();

type IsThisYouContent = ReturnType<typeof getIntensiveContent>["isThisYou"];

/** BorderGlow presets — royal blue edge trace on frosted cards. */
const GLOW_ACTIVE = {
  tone: "light" as const,
  glowColor: "221 83 58",
  borderRadius: 24,
  glowRadius: 28,
  glowIntensity: 1.35,
  coneSpread: 32,
  animated: false,
  colors: ["#2563eb", "#7da0ff", "#d9e4fc"],
  fillOpacity: 0.7,
};

const GLOW_MUTED = {
  ...GLOW_ACTIVE,
  glowColor: "230 38 62",
  colors: ["#5a5f8a", "#9fb0e8", "#d9e4fc"],
  fillOpacity: 0.55,
};

function BlurWords({
  text,
  wordClass = "q-word",
  className = "",
}: {
  text: string;
  wordClass?: string;
  className?: string;
}) {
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

function CardHeading({ children, muted = false }: { children: string; muted?: boolean }) {
  return (
    <h3
      className={`font-[family-name:var(--font-gotham)] text-[clamp(17px,1.7vw,20px)] font-bold ${
        muted ? "text-[rgba(10,15,76,0.55)]" : "text-navy"
      }`}
    >
      {children}
    </h3>
  );
}

function Row({ text, kind }: { text: string; kind: "ok" | "no" }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${
          kind === "ok"
            ? "bg-blue-soft text-primary"
            : "bg-[rgba(10,15,76,0.06)] text-[rgba(10,15,76,0.5)]"
        }`}
      >
        {kind === "ok" ? (
          <LuCheck className="size-[14px]" strokeWidth={2.5} aria-hidden />
        ) : (
          <LuMinus className="size-[14px]" strokeWidth={2.5} aria-hidden />
        )}
      </span>
      <span
        className={`font-[family-name:var(--font-inter)] text-[15px] leading-[1.5] ${
          kind === "ok" ? "text-[rgba(10,15,76,0.78)]" : "text-[var(--color-text-muted)]"
        }`}
      >
        {text}
      </span>
    </li>
  );
}

function RightCard({ content }: { content: IsThisYouContent }) {
  return (
    <CardHeadingBlock heading={content.rightHeading} media={content.rightMedia}>
      <ul className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
        {content.right.map((t) => (
          <Row key={t} text={t} kind="ok" />
        ))}
      </ul>
    </CardHeadingBlock>
  );
}

function NotYetCard({ content }: { content: IsThisYouContent }) {
  return (
    <CardHeadingBlock heading={content.notYetHeading} muted media={content.notYetMedia}>
      <ul className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
        {content.notYet.map((t) => (
          <Row key={t} text={t} kind="no" />
        ))}
      </ul>
    </CardHeadingBlock>
  );
}

function CardHeadingBlock({
  heading,
  muted,
  media,
  children,
}: {
  heading: string;
  muted?: boolean;
  media: string;
  children: React.ReactNode;
}) {
  const glow = muted ? GLOW_MUTED : GLOW_ACTIVE;

  return (
    <BorderGlow
      {...glow}
      className="q-card-inner h-full shadow-[0_30px_60px_-28px_rgba(20,40,110,0.35)]"
    >
      <div
        className={`flex h-full flex-col rounded-[22px] p-5 backdrop-blur-[14px] sm:p-6 ${
          muted
            ? "border border-[rgba(10,15,76,0.06)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.74))] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
            : "border border-[rgba(123,164,255,0.18)] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(255,255,255,0.78))] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
        }`}
      >
        <MediaSlot label={media} ratio="16/10" rounded={16} className="w-full" />
        <div className="px-2 pt-6 pb-2 sm:px-3">
          <CardHeading muted={muted}>{heading}</CardHeading>
          {children}
        </div>
      </div>
    </BorderGlow>
  );
}

function StaticHeader({ content }: { content: IsThisYouContent }) {
  return (
    <div className="grid grid-cols-1 gap-8 min-[900px]:grid-cols-2 min-[900px]:items-end">
      <div data-reveal>
        <div className="mb-4">
          <Eyebrow tick={false}>{content.eyebrow}</Eyebrow>
        </div>
        <CaretScrub
          lead={content.lead}
          accent={content.accent}
          size="clamp(28px, 4vw, 46px)"
        />
      </div>
      <div
        data-reveal
        className="q-sub max-w-[440px] min-[900px]:justify-self-end min-[900px]:text-right"
      >
        <ScrollReveal
          as="div"
          enableBlur
          baseOpacity={0.1}
          baseRotation={3}
          blurStrength={4}
          size="clamp(16px,1.6vw,18px)"
          color="var(--color-text-muted)"
          containerClassName="w-full"
          textClassName="!font-normal !leading-[1.62] min-[900px]:text-right"
        >
          {content.subtitle}
        </ScrollReveal>
      </div>
    </div>
  );
}

function StaticBanner({ banner }: { banner: string }) {
  return (
    <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,#2563eb_0%,#1d3fd6_100%)] p-7 text-center text-white shadow-[0_30px_70px_-24px_rgba(37,99,235,0.55)] sm:p-9">
      <p className="relative m-0 font-[family-name:var(--font-gotham)] text-[clamp(17px,1.9vw,22px)] font-bold leading-snug">
        {banner}
      </p>
    </div>
  );
}

export function IeIsThisYou({ segment = "adults" }: { segment?: PageSegment }) {
  const content = getIntensiveContent(segment).isThisYou;
  const root = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bannerTextRef = useRef<HTMLParagraphElement>(null);
  const staticRef = useScrollReveal<HTMLDivElement>();
  const [mounted, setMounted] = useState(false);
  const [cinematic, setCinematic] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setCinematic(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope || !mounted) return;

      // Genuinely different query (motion pref only, no width component — it
      // targets whichever of the pin/static trees is currently mounted), so
      // it keeps a direct gsap.matchMedia rather than useMotionMedia.
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const target =
          cinematic && pinRef.current ? pinRef.current : staticRef.current ?? scope;
        const parallaxEls = gsap.utils.toArray<HTMLElement>(
          target.querySelectorAll(".q-card-parallax"),
        );
        if (!parallaxEls.length) return;

        const movers = parallaxEls.map((el) => {
          const depth = Number(el.dataset.depth) || 0.6;
          const side = el.dataset.side === "left" ? -1 : 1;
          const lag = 0.42 + depth * 0.38;
          return {
            side,
            xTo: gsap.quickTo(el, "x", { duration: lag, ease: M.easeOut }),
            yTo: gsap.quickTo(el, "y", { duration: lag, ease: M.easeOut }),
            rotTo: gsap.quickTo(el, "rotation", { duration: lag * 1.05, ease: M.easeOut }),
            depth,
          };
        });

        const onMove = (e: PointerEvent) => {
          const r = target.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
          for (const m of movers) {
            m.xTo(nx * 26 * m.depth * m.side);
            m.yTo(ny * 20 * m.depth);
            m.rotTo(nx * 1.6 * m.depth * m.side);
          }
        };

        const onLeave = () => {
          for (const m of movers) {
            m.xTo(0);
            m.yTo(0);
            m.rotTo(0);
          }
        };

        target.addEventListener("pointermove", onMove);
        target.addEventListener("pointerleave", onLeave);

        return () => {
          target.removeEventListener("pointermove", onMove);
          target.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [mounted, cinematic] },
  );

  // Pinned reveal only ever mounts (pinRef/overlayRef/bannerTextRef exist in
  // the DOM) when `cinematic` is true — i.e. exactly the useMotionMedia
  // `desktop` condition (min-width: 900px, prefers-reduced-motion: no-preference).
  // A reduced-motion or mobile visitor never renders this subtree at all: the
  // `staticRef` block above renders instead, already fully visible. No
  // `static` branch is needed here.
  useMotionMedia(
    root,
    {
      desktop: () => {
        if (!cinematic) return;
        const pinEl = pinRef.current;
        const overlay = overlayRef.current;
        const bannerText = bannerTextRef.current;
        if (!pinEl || !overlay || !bannerText) return;

        const eyebrow = pinEl.querySelector<HTMLElement>(".q-eyebrow");
        const title = pinEl.querySelector<HTMLElement>(".q-title");
        const subWords = gsap.utils.toArray<HTMLElement>(pinEl.querySelectorAll(".q-sub-word"));
        const intro = pinEl.querySelector<HTMLElement>(".q-intro");
        const cardsLayer = pinEl.querySelector<HTMLElement>(".q-cards-layer");
        const cardLeft = pinEl.querySelector<HTMLElement>(".q-card--left");
        const cardRight = pinEl.querySelector<HTMLElement>(".q-card--right");

        if (!eyebrow || !title || !intro || !cardsLayer || !cardLeft || !cardRight) return;

        const throwX = () => Math.min(window.innerWidth * 0.55, 640);

        gsap.set(eyebrow, { autoAlpha: 0, y: 18 });
        driveCaretReveal(title, 0);
        gsap.set(subWords, { opacity: 0.1, filter: "blur(8px)", y: 24 });
        gsap.set(intro, { autoAlpha: 1 });
        gsap.set(cardsLayer, { autoAlpha: 1 });
        gsap.set([cardLeft, cardRight], {
          autoAlpha: 0,
          y: 48,
          scale: 0.9,
          rotation: 0,
          filter: "blur(0px)",
        });
        gsap.set(cardLeft, { x: -72 });
        gsap.set(cardRight, { x: 72 });
        gsap.set(overlay, { autoAlpha: 0 });
        gsap.set(bannerText, {
          autoAlpha: 0,
          y: 28,
          filter: "blur(10px)",
          clipPath: "none",
        });

        const EYEBROW_IN = 0.06;
        const TITLE_IN = 0.12;
        const SUB_IN = 0.1;
        const CARD1_START = 0.28;
        const CARD2_START = 0.4;
        const CARD_REVEAL = 0.10;
        const CARDS_HOLD = 0.56;
        const EXIT_START = 0.6;
        const TEXT_REVEAL = 0.14;

        return pinnedTimeline({
          trigger: pinEl,
          end: "+=7200",
          scrub: M.scrub,
          build: (tl) => {
        tl.to(eyebrow, { autoAlpha: 1, y: 0, ease: "none", duration: EYEBROW_IN }, 0);

        const titleP = { p: 0 };
        tl.to(
          titleP,
          {
            p: 1,
            ease: "none",
            duration: TITLE_IN,
            onUpdate: () => driveCaretReveal(title, titleP.p),
          },
          EYEBROW_IN * 0.35,
        );

        tl.to(
          subWords,
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            ease: "none",
            duration: SUB_IN,
            stagger: { each: 0.018, from: "start" },
          },
          EYEBROW_IN + TITLE_IN * 0.55,
        );

        tl.to(
          cardLeft,
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            ease: "none",
            duration: CARD_REVEAL,
          },
          CARD1_START,
        );
        tl.to(cardLeft, { y: -10, scale: 1.02, ease: "none", duration: CARD_REVEAL * 0.12 }, CARD1_START + CARD_REVEAL * 0.78);
        tl.to(cardLeft, { y: 0, scale: 1, ease: "none", duration: CARD_REVEAL * 0.1 }, CARD1_START + CARD_REVEAL * 0.9);

        tl.to(
          cardRight,
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            ease: "none",
            duration: CARD_REVEAL,
          },
          CARD2_START,
        );
        tl.to(cardRight, { y: -10, scale: 1.02, ease: "none", duration: CARD_REVEAL * 0.12 }, CARD2_START + CARD_REVEAL * 0.78);
        tl.to(cardRight, { y: 0, scale: 1, ease: "none", duration: CARD_REVEAL * 0.1 }, CARD2_START + CARD_REVEAL * 0.9);

        tl.to(
          intro,
          {
            autoAlpha: 0,
            y: -32,
            filter: "blur(8px)",
            ease: "none",
            duration: EXIT_START - CARDS_HOLD + 0.04,
          },
          CARDS_HOLD,
        );

        const tx = throwX();
        tl.to(
          cardLeft,
          {
            x: -tx,
            y: -36,
            rotation: -18,
            scale: 0.72,
            autoAlpha: 0,
            filter: "blur(10px)",
            ease: "none",
            duration: 0.12,
          },
          EXIT_START,
        );
        tl.to(
          cardRight,
          {
            x: tx,
            y: 36,
            rotation: 18,
            scale: 0.72,
            autoAlpha: 0,
            filter: "blur(10px)",
            ease: "none",
            duration: 0.12,
          },
          EXIT_START + 0.02,
        );
        tl.to(cardsLayer, { autoAlpha: 0, ease: "none", duration: 0.04 }, EXIT_START + 0.1);

        const quoteAt = EXIT_START + 0.1;
        tl.to(overlay, { autoAlpha: 1, ease: "none", duration: 0.04 }, quoteAt);
        tl.to(
          bannerText,
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            ease: "none",
            duration: TEXT_REVEAL,
          },
          quoteAt + 0.02,
        );
          },
        });
      },
    },
    [cinematic],
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] text-navy"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,rgba(217,228,252,0.6)_0%,transparent_60%)]" />
      </div>

      {mounted && cinematic && (
        <div
          ref={pinRef}
          className="q-pin relative z-[1] h-[100svh] w-full overflow-hidden"
        >
          <PageRail className="relative flex h-full flex-col justify-center py-[clamp(48px,8vh,88px)]">
            <div className="q-intro will-change-[transform,opacity,filter]">
              <div className="grid grid-cols-1 gap-8 min-[900px]:grid-cols-2 min-[900px]:items-end">
                <div>
                  <div className="q-eyebrow mb-4">
                    <Eyebrow tick={false}>{content.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="q-title m-0 font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                    <CaretRevealText lead={content.lead} accent={content.accent} />
                  </h2>
                </div>
                <div className="max-w-[440px] min-[900px]:justify-self-end min-[900px]:text-right">
                  <BlurWords
                    text={content.subtitle}
                    wordClass="q-sub-word"
                    className="m-0 font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,18px)] font-normal leading-[1.62] text-[var(--color-text-muted)] min-[900px]:text-right"
                  />
                </div>
              </div>
            </div>

            <div className="q-cards-layer mt-[clamp(40px,5vw,56px)] grid grid-cols-2 gap-5">
              <article className="q-card q-card--left will-change-transform">
                <div
                  className="q-card-parallax h-full will-change-transform"
                  data-depth="0.68"
                  data-side="left"
                >
                  <RightCard content={content} />
                </div>
              </article>
              <article className="q-card q-card--right will-change-transform">
                <div
                  className="q-card-parallax h-full will-change-transform"
                  data-depth="0.54"
                  data-side="right"
                >
                  <NotYetCard content={content} />
                </div>
              </article>
            </div>
          </PageRail>

          <div
            ref={overlayRef}
            className="q-overlay pointer-events-none invisible absolute inset-0 z-[3] flex items-center justify-center px-[clamp(20px,5vw,80px)] opacity-0"
          >
            <p
              ref={bannerTextRef}
              className="q-banner-text relative m-0 max-w-[920px] text-center font-[family-name:var(--font-gotham)] text-[clamp(22px,2.8vw,32px)] font-bold leading-[1.22] tracking-[-0.02em] text-navy will-change-[transform,opacity,filter]"
            >
              {content.banner}
            </p>
          </div>
        </div>
      )}

      <div
        ref={staticRef}
        className={`relative z-[1] py-[clamp(72px,9vw,120px)] min-[900px]:py-[clamp(96px,12vw,150px)] ${
          mounted && cinematic ? "hidden" : ""
        }`}
      >
        <PageRail>
          <StaticHeader content={content} />
          <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[700px]:grid-cols-2">
            <article data-reveal>
              <div
                className="q-card-parallax h-full will-change-transform"
                data-depth="0.68"
                data-side="left"
              >
                <RightCard content={content} />
              </div>
            </article>
            <article data-reveal>
              <div
                className="q-card-parallax h-full will-change-transform"
                data-depth="0.54"
                data-side="right"
              >
                <NotYetCard content={content} />
              </div>
            </article>
          </div>
          <div data-reveal className="mt-6">
            <StaticBanner banner={content.banner} />
          </div>
        </PageRail>
      </div>
    </section>
  );
}
