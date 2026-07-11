"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { IconType } from "react-icons";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { MissionBadge, SpaceStarfield } from "@/components/kids/kids-space-decor";
import { KidsCourseBackdrop } from "@/components/kids/kids-course-backdrop";
import { KEC_SPEC_CARDS } from "@/components/kids/_kids-english-course-data";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

const CARD_COUNT = KEC_SPEC_CARDS.length;
const SCROLL_PER_CARD = 300;
const SCROLL_HOLD = 240;
const PIN_SCROLL = CARD_COUNT * SCROLL_PER_CARD + SCROLL_HOLD;
const MISSION_TILTS = ["-rotate-[2deg]", "rotate-[2deg]", "-rotate-[1.5deg]", "rotate-[2.5deg]", "-rotate-[2deg]", "rotate-[1.5deg]", "rotate-[2deg]"];

function MissionCard({
  label,
  hint,
  icon: Icon,
  accent,
  index,
}: {
  label: string;
  hint: string;
  icon: IconType;
  accent: string;
  index: number;
}) {
  return (
    <article
      className={`kec-spec-card relative bg-gradient-to-br p-[1px] ${accent} rounded-[22px] shadow-lg transition-transform duration-300 hover:scale-[1.03] hover:rotate-0 ${MISSION_TILTS[index % MISSION_TILTS.length]}`}
    >
      <div className="flex h-full flex-col items-center rounded-[21px] bg-white/95 px-4 py-5 text-center backdrop-blur-sm sm:px-5 sm:py-6">
        <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-[#2563eb] font-[family-name:var(--font-inter)] text-[11px] font-bold text-white shadow-md">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="mx-auto grid size-11 place-items-center rounded-2xl bg-[#eff6ff] text-[#2563eb]">
          <Icon className="size-5" strokeWidth={2.2} />
        </span>
        <p className="mt-3.5 m-0 font-[family-name:var(--font-gotham)] text-[clamp(13px,1.25vw,15px)] font-bold leading-snug tracking-[-0.01em] text-[#1e3a8a]">
          {label}
        </p>
        <p className="mt-1 m-0 font-[family-name:var(--font-inter)] text-[11px] leading-snug text-[#64748b]">
          {hint}
        </p>
      </div>
    </article>
  );
}

export function KidsEnglishCourseStructure() {
  const revealRef = useScrollReveal<HTMLElement>();
  const specStageRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const stage = specStageRef.current;
      if (!stage) return;

      const mm = gsap.matchMedia();

      mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
        gsap.set(stage.querySelectorAll(".kec-spec-card"), { autoAlpha: 1, y: 0, scale: 1, rotate: 0 });
        const rocket = stage.querySelector<HTMLElement>(".kec-pin-rocket");
        if (rocket) gsap.set(rocket, { autoAlpha: 0 });
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".kec-spec-card", stage);
        const rocket = stage.querySelector<HTMLElement>(".kec-pin-rocket");
        if (!cards.length) return;

        const hidden = { autoAlpha: 0, y: 50, scale: 0.85, rotate: -6 };
        const shown = { autoAlpha: 1, y: 0, scale: 1, rotate: 0 };
        gsap.set(cards, hidden);

        if (rocket) {
          gsap.set(rocket, { xPercent: -52, yPercent: 78, rotation: 52, scale: 0.88, opacity: 0, transformOrigin: "50% 88%" });
        }

        const revealEnd = 0.86;
        const seg = revealEnd / CARD_COUNT;
        const throwAt = revealEnd + 0.04;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: `+=${PIN_SCROLL}`,
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (rocket) {
          tl.fromTo(
            rocket,
            { xPercent: -52, yPercent: 78, rotation: 52, scale: 0.88, opacity: 0 },
            { xPercent: 108, yPercent: 14, rotation: 34, scale: 1, opacity: 0.95, ease: "power1.inOut", duration: revealEnd * 0.96 },
            0,
          );
          tl.to(rocket, { xPercent: 135, yPercent: -6, rotation: 28, scale: 1.04, opacity: 0, ease: "power3.in", duration: 0.1 }, throwAt);
        }

        cards.forEach((card, i) => {
          tl.fromTo(card, hidden, { ...shown, ease: "back.out(1.6)", duration: seg * 0.92 }, i * seg);
        });

        tl.to({}, { duration: revealEnd * 0.14 }, revealEnd);
        tl.to(cards, { autoAlpha: 0, y: -160, scale: 0.9, rotate: -8, ease: "power4.in", duration: 0.1, stagger: { each: 0.012, from: "start" } }, throwAt);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: specStageRef },
  );

  return (
    <section
      ref={revealRef}
      id="the-course"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#1e40af_0%,#2563eb_38%,#60a5fa_72%,#bfdbfe_100%)] py-[clamp(72px,10vw,120px)] text-white"
    >
      <KidsCourseBackdrop sectionRef={revealRef} />
      <SpaceStarfield density={1.4} sparkles />

      <PageRail className="relative z-[1]">
        <div className="max-w-[640px]">
          <div data-reveal className="mb-5">
            <MissionBadge>The course</MissionBadge>
          </div>
          <HedCursorEntry
            lead="A clear weekly rhythm,"
            accent="properly structured"
            tone="dark"
            size="clamp(30px, 4.5vw, 52px)"
            onComplete={() => setSubPlay(true)}
          />
          <div className="mt-5 max-w-[480px]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.1}
              baseRotation={2}
              blurStrength={4}
              size="clamp(16px, 1.7vw, 19px)"
              color="#dbeafe"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62]"
            >
              Connected to English every week, without losing the structure around it.
            </ScrollReveal>
          </div>
        </div>

        <div
          ref={specStageRef}
          className="kec-spec-stage relative mt-[clamp(48px,6vw,72px)] flex h-[100svh] min-h-[100svh] items-center justify-center overflow-hidden rounded-[clamp(28px,4vw,40px)] border-[3px] border-white/25 bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.04)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-sm"
        >
          <div className="kec-pin-rocket pointer-events-none absolute z-[4] w-[clamp(160px,26vw,320px)] will-change-transform max-[899px]:hidden" aria-hidden>
            <Image src="/rocket_no-bg.png" alt="" width={659} height={812} sizes="320px" className="h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(10,15,76,0.45)]" />
          </div>
          <SpaceStarfield className="opacity-70" density={1.35} sparkles />
          <p className="pointer-events-none absolute top-[clamp(20px,4vh,36px)] left-1/2 z-[2] -translate-x-1/2 m-0 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
            Mission briefing
          </p>
          <div className="relative z-[1] mx-auto grid w-full max-w-[760px] grid-cols-1 gap-3 px-[clamp(20px,5vw,80px)] min-[520px]:grid-cols-2 min-[900px]:gap-4">
            {KEC_SPEC_CARDS.map((card, i) => (
              <MissionCard key={card.label} {...card} index={i} />
            ))}
          </div>
        </div>

        <div
          data-reveal
          className="mt-[clamp(40px,5vw,56px)] flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[20px] border border-white/25 bg-white/10 px-[clamp(20px,3vw,32px)] py-[clamp(18px,2.4vw,24px)] backdrop-blur-sm"
        >
          <p className="m-0 font-[family-name:var(--font-inter)] text-[clamp(14px,1.4vw,16px)] leading-[1.55] text-[#eff6ff]">
            <span className="font-bold text-white">2990 MDL</span>
            <span className="mx-2 text-white/40">·</span>
            two instalments available
            <span className="mx-2 text-white/40">·</span>
            14-day refund policy
          </p>
        </div>
      </PageRail>
    </section>
  );
}
