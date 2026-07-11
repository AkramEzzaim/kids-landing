"use client";

import { useEffect, useRef, useState } from "react";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { MissionBadge, SpaceStarfield, SparkleDoodle } from "@/components/kids/kids-space-decor";
import { KEC_SKILLS } from "@/components/kids/_kids-english-course-data";
import { registerGsap, gsap, ScrollTrigger, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

function SkillCard({ item, index, total }: { item: (typeof KEC_SKILLS)[number]; index: number; total: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article className="kec-skill-card relative h-full w-[min(84vw,620px)] shrink-0 overflow-hidden rounded-[clamp(28px,3.5vw,40px)] border-[3px] border-white/40 shadow-[0_32px_80px_-28px_rgba(15,23,42,0.55)] will-change-transform [transform-style:preserve-3d]">
      <div className={`absolute inset-0 bg-gradient-to-br ${item.accent}`} aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#020617]/68 via-[#0f172a]/22 to-transparent" aria-hidden />
      <div className="relative flex h-full min-h-[min(70vh,640px)] flex-col p-[clamp(28px,3.5vw,40px)]">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full border border-white/25 bg-[#0f172a]/75 px-4 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.16em] text-white">
            {num} / {String(total).padStart(2, "0")}
          </span>
          <SparkleDoodle className="size-6 text-[#fde047]" />
        </div>
        <div className="relative mx-auto mt-6 flex flex-1 w-full max-w-[min(88%,480px)] items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.illustration} alt="" className="max-h-[min(48vh,360px)] w-full object-contain drop-shadow-[0_28px_56px_rgba(0,0,0,0.35)]" />
        </div>
        <div className="relative z-[1] mt-auto rounded-[24px] border border-white/25 bg-[#0a1628]/78 p-[clamp(22px,3vw,32px)] backdrop-blur-md">
          <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(26px,3vw,38px)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            {item.label}
          </h3>
          <p className="kec-skill-detail mt-3 m-0 font-[family-name:var(--font-inter)] text-[clamp(16px,1.6vw,19px)] leading-[1.58] text-[#e2e8f0]">
            {item.detail}
          </p>
        </div>
      </div>
    </article>
  );
}

function SkillFallback({ item, index }: { item: (typeof KEC_SKILLS)[number]; index: number }) {
  return (
    <article data-reveal className="overflow-hidden rounded-[20px] border border-white/20 bg-[#0a1628]/90">
      <div className={`relative bg-gradient-to-br ${item.accent} px-6 pt-6 pb-4`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.illustration} alt="" className="relative z-[1] mx-auto max-h-[140px] w-full max-w-[220px] object-contain" />
        <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#0f172a]/80 px-2.5 py-1 font-[family-name:var(--font-inter)] text-[10px] font-bold uppercase tracking-[0.14em] text-white">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="p-5">
        <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[17px] font-bold text-white">{item.label}</h3>
        <p className="mt-2 m-0 font-[family-name:var(--font-inter)] text-[14px] leading-[1.58] text-[#e2e8f0]">{item.detail}</p>
      </div>
    </article>
  );
}

export function KidsEnglishCourseBuild() {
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
        const cards = gsap.utils.toArray<HTMLElement>(".kec-skill-card", track);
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
          return Math.max(0, last.offsetLeft + last.offsetWidth / 2 - viewport.clientWidth / 2);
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
            gsap.set(card, {
              rotation: dist * 8 + restRots[i]! * (1 - centered) * 0.35,
              rotationY: dist * -5,
              scale: gsap.utils.clamp(0.9, 1, 0.92 + centered * 0.08),
              transformOrigin: "50% 50%",
              transformPerspective: 1400,
            });
          });
        };

        if (afterPinRef.current) gsap.set(afterPinRef.current, { autoAlpha: 0, pointerEvents: "none" });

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
              onUpdate: updateCardMotion,
              onLeave: () => {
                gsap.to(viewport, { autoAlpha: 0, duration: 0.35 });
                if (afterPinRef.current) gsap.to(afterPinRef.current, { autoAlpha: 1, pointerEvents: "auto", duration: 0.35 });
              },
              onEnterBack: () => {
                gsap.to(viewport, { autoAlpha: 1, duration: 0.25 });
                if (afterPinRef.current) gsap.set(afterPinRef.current, { autoAlpha: 0, pointerEvents: "none" });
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

      return () => mm.revert();
    },
    { scope: viewportRef, dependencies: [mounted] },
  );

  return (
    <section ref={ref} className="relative overflow-x-clip rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#1d4ed8_0%,#2563eb_38%,#3b82f6_62%,#60a5fa_100%)] text-white min-[900px]:isolate min-[900px]:z-[10]">
      <PageRail className="relative z-[1] pt-[clamp(80px,10vw,120px)] pb-[clamp(28px,4vw,40px)]">
        <div data-reveal className="max-w-[680px]">
          <div className="mb-4">
            <MissionBadge>What they build</MissionBadge>
          </div>
          <HedCursorEntry tone="dark" lead="A stronger base across" accent="the skills that matter early" size="clamp(28px, 4vw, 46px)" onComplete={() => setSubPlay(true)} />
          <div className="mt-5 max-w-[52ch]">
            <ScrollReveal play={subPlay} as="div" enableBlur baseOpacity={0.15} blurStrength={3} size="clamp(16px,1.7vw,19px)" color="#dbeafe" containerClassName="w-full" textClassName="!font-normal !leading-[1.62]">
              Not just exposure or repetition. Real growth where it counts.
            </ScrollReveal>
          </div>
        </div>
        <p data-reveal className="mt-[clamp(36px,4vw,48px)] font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#fde047]">
          Skills
        </p>
      </PageRail>

      {mounted && (
        <div ref={viewportRef} className="relative z-[1] hidden h-[min(100dvh,880px)] w-full items-center overflow-hidden min-[900px]:flex [perspective:1600px]">
          <SpaceStarfield density={1.1} sparkles palette="blue" shine className="opacity-45" />
          <div ref={trackRef} className="relative z-[1] flex h-[min(76vh,720px)] w-full items-center gap-[clamp(24px,3.5vw,40px)] will-change-transform">
            {KEC_SKILLS.map((item, i) => (
              <SkillCard key={item.label} item={item} index={i} total={KEC_SKILLS.length} />
            ))}
          </div>
        </div>
      )}

      <PageRail ref={afterPinRef} className="relative z-[1] pb-[clamp(80px,10vw,120px)] opacity-0 max-[899px]:opacity-100 max-[899px]:pointer-events-auto">
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[520px]:grid-cols-2 min-[900px]:hidden">
          {KEC_SKILLS.map((item, i) => (
            <li key={item.label}>
              <SkillFallback item={item} index={i} />
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-[clamp(36px,5vw,52px)] max-w-[54ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] leading-[1.62] text-[#f0f9ff] min-[900px]:mt-0">
          The goal isn&apos;t early perfection. It&apos;s a better base, built properly.
        </p>
      </PageRail>
    </section>
  );
}
