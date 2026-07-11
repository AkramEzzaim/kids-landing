"use client";

import { useEffect, useRef, useState } from "react";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import ScrollReveal from "@/components/ui/scroll-reveal";
import {
  MissionBadge,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/kids/kids-space-decor";
import { KSC_BUILDS } from "@/components/kids/_kids-speaking-club-data";
import { registerGsap, gsap, ScrollTrigger, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

function BuildShowcaseCard({
  item,
  index,
  total,
}: {
  item: (typeof KSC_BUILDS)[number];
  index: number;
  total: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  const tot = String(total).padStart(2, "0");

  return (
    <article
      className="ksc-build-card relative h-full w-[min(84vw,620px)] shrink-0 overflow-hidden rounded-[clamp(28px,3.5vw,40px)] border-[3px] border-white/40 shadow-[0_32px_80px_-28px_rgba(15,23,42,0.55)] will-change-transform [transform-style:preserve-3d]"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.accent}`} aria-hidden />
      <div
        className="absolute inset-0 [background:radial-gradient(95%_75%_at_50%_8%,rgba(255,255,255,0.38)_0%,transparent_55%)]"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#020617]/68 via-[#0f172a]/22 to-transparent"
        aria-hidden
      />

      <div className="relative flex h-full min-h-[min(70vh,640px)] flex-col p-[clamp(28px,3.5vw,40px)]">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full border border-white/25 bg-[#0f172a]/75 px-4 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_4px_16px_-4px_rgba(0,0,0,0.35)] backdrop-blur-md">
            {num} / {tot}
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 bg-[#0f172a]/65 text-[#fde047] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.35)] backdrop-blur-md">
            <SparkleDoodle className="size-4" />
          </span>
        </div>

        <div className="relative mx-auto mt-6 flex flex-1 w-full max-w-[min(88%,480px)] items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.illustration}
            alt=""
            className="max-h-[min(48vh,360px)] w-full object-contain drop-shadow-[0_28px_56px_rgba(0,0,0,0.35)]"
          />
        </div>

        <div className="relative z-[1] mt-auto rounded-[24px] border border-white/25 bg-[#0a1628]/78 p-[clamp(22px,3vw,32px)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.4)] backdrop-blur-md ring-1 ring-white/10">
          <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(26px,3vw,38px)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            {item.label}
          </h3>
          <p className="mt-3 m-0 font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,19px)] leading-[1.58] text-[#e2e8f0]">
            {item.detail}
          </p>
        </div>
      </div>
    </article>
  );
}

function BuildFallbackCard({ item, index }: { item: (typeof KSC_BUILDS)[number]; index: number }) {
  return (
    <article
      data-reveal
      className="overflow-hidden rounded-[20px] border border-white/20 bg-[#0a1628]/90 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.4)] backdrop-blur-sm"
    >
      <div className={`relative bg-gradient-to-br ${item.accent} px-6 pt-6 pb-4`}>
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/75 to-transparent" aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.illustration}
          alt=""
          className="relative z-[1] mx-auto max-h-[140px] w-full max-w-[220px] object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
        />
        <span className="absolute right-4 top-4 z-[2] rounded-full border border-white/20 bg-[#0f172a]/80 px-2.5 py-1 font-[family-name:var(--font-inter)] text-[10px] font-bold uppercase tracking-[0.14em] text-white">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="p-5">
        <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-white">
          {item.label}
        </h3>
        <p className="mt-2 m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.58] text-[#e2e8f0]">
          {item.detail}
        </p>
      </div>
    </article>
  );
}

export function KidsSpeakingClubWhy() {
  const ref = useScrollReveal<HTMLElement>();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const afterPinRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".ksc-build-card", track);
        const restRots = cards.map((_, i) => (i % 2 === 0 ? -4 : 4));

        const syncCenterPadding = () => {
          const card = cards[0];
          if (!card) return;
          const pad = Math.max(0, (viewport.clientWidth - card.offsetWidth) / 2);
          track.style.paddingLeft = `${pad}px`;
          track.style.paddingRight = `${pad}px`;
        };

        const getScrollDistance = () => {
          syncCenterPadding();
          const last = cards[cards.length - 1];
          if (!last) return 0;
          const vpCenter = viewport.clientWidth / 2;
          const lastCenter = last.offsetLeft + last.offsetWidth / 2;
          return Math.max(0, lastCenter - vpCenter);
        };

        syncCenterPadding();
        ScrollTrigger.addEventListener("refreshInit", syncCenterPadding);

        const updateCardMotion = () => {
          const vpRect = viewport.getBoundingClientRect();
          const vpCenter = vpRect.left + vpRect.width / 2;
          const halfW = vpRect.width * 0.48;

          cards.forEach((card, i) => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.left + rect.width / 2;
            const dist = gsap.utils.clamp(-1, 1, (cardCenter - vpCenter) / halfW);
            const centered = 1 - Math.abs(dist);
            const rot = dist * 8 + restRots[i]! * (1 - centered) * 0.35;
            const scale = gsap.utils.clamp(0.9, 1, 0.92 + centered * 0.08);
            const rotY = dist * -5;

            gsap.set(card, {
              rotation: rot,
              rotationY: rotY,
              scale,
              transformOrigin: "50% 50%",
              transformPerspective: 1400,
            });
          });
        };

        cards.forEach((card, i) => {
          gsap.set(card, {
            rotation: restRots[i]! * 0.5,
            rotationY: 0,
            scale: 0.94,
            transformOrigin: "50% 50%",
            transformPerspective: 1400,
          });
        });

        if (afterPinRef.current) {
          gsap.set(afterPinRef.current, { autoAlpha: 0, pointerEvents: "none" });
        }

        const tween = gsap.fromTo(
          track,
          { x: 0 },
          {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: viewport,
              start: "top top",
              end: () => {
                const d = getScrollDistance();
                return d > 0 ? `+=${d}` : "+=100";
              },
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: () => updateCardMotion(),
              onLeave: () => {
                cards.forEach((card) => gsap.set(card, { filter: "blur(0px)", clearProps: "filter" }));
                gsap.to(viewport, { autoAlpha: 0, duration: 0.35 });
                if (afterPinRef.current) {
                  gsap.to(afterPinRef.current, {
                    autoAlpha: 1,
                    pointerEvents: "auto",
                    duration: 0.35,
                  });
                }
              },
              onEnterBack: () => {
                gsap.to(viewport, { autoAlpha: 1, duration: 0.25 });
                if (afterPinRef.current) {
                  gsap.set(afterPinRef.current, { autoAlpha: 0, pointerEvents: "none" });
                }
              },
            },
          },
        );

        updateCardMotion();

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", syncCenterPadding);
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>(".ksc-build-card", track).forEach((card) => {
          gsap.set(card, { clearProps: "transform" });
        });
      });
      return () => mm.revert();
    },
    { scope: viewportRef, dependencies: [mounted] },
  );

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#1d4ed8_0%,#2563eb_38%,#3b82f6_62%,#60a5fa_100%)] text-white min-[900px]:isolate min-[900px]:z-[10]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_18%_28%,rgba(253,224,71,0.28)_0%,transparent_42%),radial-gradient(circle_at_82%_68%,rgba(192,132,252,0.22)_0%,transparent_48%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1] pt-[clamp(80px,10vw,120px)] pb-[clamp(28px,4vw,40px)]">
        <div data-reveal className="max-w-[680px]">
          <div className="mb-4">
            <MissionBadge>Why it works</MissionBadge>
          </div>
          <HedCursorEntry
            tone="dark"
            lead="They understand more,"
            accent="than they speak yet."
            size="clamp(28px, 4vw, 46px)"
            onComplete={() => setSubPlay(true)}
          />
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
              Speaking Club closes that gap. Confidence grows through use, not only study.
            </ScrollReveal>
          </div>
        </div>

        <p
          data-reveal
          className="mt-[clamp(36px,4vw,48px)] font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#fde047]"
        >
          What it builds
        </p>
      </PageRail>

      {mounted && (
        <div
          ref={viewportRef}
          className="ksc-build-viewport relative z-[1] hidden h-[min(100dvh,880px)] w-full items-center overflow-hidden bg-[linear-gradient(180deg,#1d4ed8_0%,#2563eb_38%,#3b82f6_62%,#60a5fa_100%)] px-[clamp(24px,4vw,48px)] [perspective:1600px] min-[900px]:flex"
        >
          <SpaceStarfield density={1.1} sparkles palette="blue" shine className="opacity-45" />
          <div
            ref={trackRef}
            className="ksc-build-track relative z-[1] flex h-[min(76vh,720px)] w-full items-center justify-start gap-[clamp(24px,3.5vw,40px)] [transform-style:preserve-3d] will-change-transform"
          >
            {KSC_BUILDS.map((item, i) => (
              <BuildShowcaseCard key={item.label} item={item} index={i} total={KSC_BUILDS.length} />
            ))}
          </div>
        </div>
      )}

      <PageRail
        ref={afterPinRef}
        className="relative z-[1] pb-[clamp(80px,10vw,120px)] opacity-0 max-[899px]:opacity-100 max-[899px]:pointer-events-auto"
      >
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[520px]:grid-cols-2 min-[900px]:hidden">
          {KSC_BUILDS.map((item, i) => (
            <li key={item.label}>
              <BuildFallbackCard item={item} index={i} />
            </li>
          ))}
        </ul>

        <p
          data-reveal
          className="mt-[clamp(36px,5vw,52px)] max-[899px]:mt-[clamp(36px,5vw,52px)] min-[900px]:mt-0 max-w-[54ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] leading-[1.62] text-[#f0f9ff]"
        >
          It&apos;s not about making children perform. It&apos;s about helping them feel at ease using English.
        </p>

        <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap gap-3.5">
          <Button variant="primary">Enroll Now</Button>
          <Button variant="ghost" dark href={LEVEL_TEST_HREF}>
            Take Free Level Test
          </Button>
        </div>
      </PageRail>
    </section>
  );
}
