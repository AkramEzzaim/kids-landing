"use client";

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuMinus } from "react-icons/lu";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { CaretScrub } from "@/components/patterns/caret-scrub";
import { BridgeLine } from "@/components/patterns/bridge-line";
import { MediaSlot } from "@/components/patterns/media-slot";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { registerGsap, gsap, ScrollTrigger, useGSAP, useScrollReveal } from "@/lib/motion";
import { IS_THIS_YOU_RIGHT, IS_THIS_YOU_NOT_YET } from "@/components/sections/_intensive-data";

registerGsap();

/* ============================================================
   "Intensive isn't for everyone." — Qualifier (this, not that).
   Cinematic rebuild: a pinned, scrubbed master timeline drives two glass
   cards that rise + un-tilt in 3D + un-blur; the "Right" card lifts forward
   and glows while "Not yet" recedes + desaturates; list rows reveal on
   demand; the banner lands last with an accent sweep. Subtle pointer-tilt
   at rest. Fully reversible on scroll-up.

   Reveal-safety: the cinematic stage is mount-gated — SSR / no-JS / reduced
   motion / mobile render the readable static stack instead (every card and
   row visible). matchMedia drops pin + 3D on touch.
   ============================================================ */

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
    <li className="q-item flex items-start gap-3">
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

function RightCard() {
  return (
    <CardHeadingBlock heading="Right if you" media="Adult learner — in their rhythm" mediaTone="blue">
      <ul className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
        {IS_THIS_YOU_RIGHT.map((t) => (
          <Row key={t} text={t} kind="ok" />
        ))}
      </ul>
    </CardHeadingBlock>
  );
}

function NotYetCard() {
  return (
    <CardHeadingBlock heading="Not yet if you" muted media="Steadier pace — a lighter week">
      <ul className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
        {IS_THIS_YOU_NOT_YET.map((t) => (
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
  mediaTone = "dark",
  children,
}: {
  heading: string;
  muted?: boolean;
  media: string;
  mediaTone?: "dark" | "blue";
  children: React.ReactNode;
}) {
  return (
    <div className="q-inner flex h-full flex-col rounded-[24px] border border-[rgba(123,164,255,0.28)] bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(255,255,255,0.66))] p-5 shadow-[0_30px_60px_-28px_rgba(20,40,110,0.35),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-[14px] sm:p-6">
      <MediaSlot label={media} ratio="16/10" tone={mediaTone} rounded={16} className="w-full" />
      <div className="px-2 pt-6 pb-2 sm:px-3">
        <CardHeading muted={muted}>{heading}</CardHeading>
        {children}
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="grid grid-cols-1 gap-8 min-[900px]:grid-cols-2 min-[900px]:items-end">
      <div data-reveal>
        <div className="mb-4">
          <Eyebrow tick={false}>The right rhythm</Eyebrow>
        </div>
        <CaretScrub lead="Intensive isn't" accent="for everyone." size="clamp(28px, 4vw, 46px)" />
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
          And that&apos;s the point. It works when the rhythm fits you.
        </ScrollReveal>
      </div>
    </div>
  );
}

function Banner() {
  return (
    <div className="q-banner relative overflow-hidden rounded-[24px] bg-[linear-gradient(120deg,#2563eb_0%,#1d3fd6_100%)] p-7 text-center text-white shadow-[0_30px_70px_-24px_rgba(37,99,235,0.55)] sm:p-9">
      <span
        className="q-sweep pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.35)_50%,transparent_65%)]"
        aria-hidden
      />
      <p className="relative m-0 font-[family-name:var(--font-gotham)] text-[clamp(17px,1.9vw,22px)] font-bold leading-snug">
        Pick the rhythm that makes your effort compound — not the one that just looks
        harder.
      </p>
    </div>
  );
}

export function IeIsThisYou() {
  const revealRef = useScrollReveal<HTMLElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;
      const q = gsap.utils.selector(stage);

      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const isDesktop = !!ctx.conditions?.isDesktop;
          const cards = q<HTMLElement>(".q-card");
          const rightCard = q<HTMLElement>(".q-card.is-right");
          const notYet = q<HTMLElement>(".q-card.is-notyet");
          const rights = q<HTMLElement>(".is-right .q-item");
          const nots = q<HTMLElement>(".is-notyet .q-item");
          const banner = q<HTMLElement>(".q-banner");
          const sweep = q<HTMLElement>(".q-sweep");

          // initial cinematic states
          gsap.set(cards, {
            autoAlpha: 0,
            yPercent: 14,
            filter: "blur(10px)",
            transformPerspective: 1200,
            transformOrigin: "50% 100%",
            rotateX: isDesktop ? 16 : 0,
            rotateY: isDesktop ? -7 : 0,
          });
          gsap.set([...rights, ...nots], { autoAlpha: 0, y: 18 });
          gsap.set(banner, { autoAlpha: 0, yPercent: 24, scale: 0.96, filter: "blur(8px)" });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: isDesktop ? "+=2200" : "+=1100",
              pin: isDesktop,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.to(
            cards,
            {
              autoAlpha: 1,
              yPercent: 0,
              rotateX: 0,
              rotateY: 0,
              filter: "blur(0px)",
              stagger: 0.12,
              ease: "power3.out",
            },
            0.05,
          );

          if (isDesktop) {
            tl.to(rightCard, { z: 46, ease: "none" }, 0.22).to(
              notYet,
              { z: -34, filter: "saturate(0.72)", ease: "none" },
              0.22,
            );
          }

          tl.to(rights, { autoAlpha: 1, y: 0, stagger: 0.09, ease: "back.out(1.6)" }, 0.3)
            .to(nots, { autoAlpha: 1, y: 0, stagger: 0.09, ease: "power2.out" }, 0.46)
            .to(
              banner,
              { autoAlpha: 1, yPercent: 0, scale: 1, filter: "blur(0px)", ease: "power3.out" },
              0.62,
            )
            .fromTo(sweep, { xPercent: -130 }, { xPercent: 130, ease: "none" }, 0.66);

          // pointer-tilt at rest (desktop only)
          if (isDesktop) {
            const inners = q<HTMLElement>(".q-inner");
            const onMove = (e: PointerEvent) => {
              const r = stage.getBoundingClientRect();
              const cx = (e.clientX - r.left) / r.width - 0.5;
              const cy = (e.clientY - r.top) / r.height - 0.5;
              gsap.to(inners, {
                rotateY: cx * 6,
                rotateX: -cy * 6,
                duration: 0.5,
                overwrite: "auto",
              });
            };
            const reset = () =>
              gsap.to(inners, { rotateX: 0, rotateY: 0, duration: 0.6, overwrite: "auto" });
            stage.addEventListener("pointermove", onMove);
            stage.addEventListener("pointerleave", reset);
            return () => {
              stage.removeEventListener("pointermove", onMove);
              stage.removeEventListener("pointerleave", reset);
              tl.scrollTrigger?.kill();
              tl.kill();
            };
          }

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        },
      );
      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [mounted] },
  );

  return (
    <section
      ref={revealRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] text-navy"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,rgba(217,228,252,0.6)_0%,transparent_60%)]" />
      </div>

      {/* ── Cinematic stage (mounted only) ── */}
      {mounted && (
        <div
          ref={stageRef}
          className="relative z-[1] hidden min-h-[100svh] flex-col justify-center py-[clamp(72px,9vw,120px)] [perspective:1400px] min-[900px]:flex"
        >
          <PageRail>
            <Header />
            <div className="q-cards mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 [transform-style:preserve-3d] min-[700px]:grid-cols-2">
              <article className="q-card is-right [transform-style:preserve-3d]">
                <RightCard />
              </article>
              <article className="q-card is-notyet [transform-style:preserve-3d]">
                <NotYetCard />
              </article>
            </div>
            <div className="mt-6">
              <Banner />
            </div>
            <BridgeLine shape="climb" on="light" className="mt-[clamp(28px,4vw,48px)] h-[48px] w-full" />
          </PageRail>
        </div>
      )}

      {/* ── Readable fallback (mobile + no-JS + reduced motion) ── */}
      <div
        className={`relative z-[1] min-h-[100svh] flex-col justify-center py-[clamp(96px,12vw,150px)] ${
          mounted ? "flex min-[900px]:hidden" : "flex"
        }`}
      >
        <PageRail>
          <Header />
          <div className="mt-[clamp(40px,5vw,64px)] grid grid-cols-1 gap-5 min-[700px]:grid-cols-2">
            <article data-reveal>
              <RightCard />
            </article>
            <article data-reveal>
              <NotYetCard />
            </article>
          </div>
          <div data-reveal className="mt-6">
            <Banner />
          </div>
          <BridgeLine shape="climb" on="light" className="mt-[clamp(28px,4vw,48px)] h-[48px] w-full" />
        </PageRail>
      </div>
    </section>
  );
}
