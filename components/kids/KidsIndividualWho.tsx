"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { LuArrowUpRight, LuCircleCheck, LuUsers } from "react-icons/lu";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import ScrollReveal from "@/components/ui/scroll-reveal";
import {
  KidCloud,
  KidComet,
  KidSatellite,
  MissionBadge,
  OrbitRing,
  SpacePlanet,
  SparkleDoodle,
} from "@/components/kids/kids-space-decor";
import {
  KidsIndividualSpaceBg,
  KIP_SPACE_SECTION,
  SectionEyebrow,
  SoftBubbleList,
  SoftPanel,
} from "@/components/kids/kids-individual-ui";
import { KIP_WHY_REASONS } from "@/components/kids/_kids-individual-data";
import { registerGsap, gsap, useGSAP, useScrollReveal } from "@/lib/motion";

registerGsap();

const FIT_TAGS = ["1:1 lessons", "Personal pace", "Flexible schedule"] as const;

function FitTag({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.12em] shadow-[0_8px_24px_-12px_rgba(8,24,68,0.45)] ${
        active
          ? "bg-[#2563eb] text-white"
          : "bg-white/12 text-[#dbeafe]/90 backdrop-blur-sm"
      }`}
    >
      {label}
    </span>
  );
}

function FitComparisonPanel() {
  return (
    <div data-reveal className="grid grid-cols-1 gap-4 min-[768px]:grid-cols-2">
      <SoftPanel tint="split-left" className="p-[clamp(24px,3vw,32px)]">
        <div className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-full bg-white/25 text-white shadow-[0_4px_16px_rgba(37,99,235,0.4)]">
            <LuCircleCheck className="size-4" strokeWidth={2.25} aria-hidden />
          </span>
          <SectionEyebrow>Best fit for 1:1</SectionEyebrow>
        </div>
        <p className="mt-4 m-0 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-white/92">
          Your child needs individual attention or a specific pace, isn&apos;t ready for the group yet, or needs schedule flexibility.
        </p>
        <ul className="mt-5 flex flex-col gap-2.5 p-0 m-0 list-none">
          {["Personal attention throughout", "Pace matched to the child", "Schedule agreed around your family"].map((point) => (
            <li key={point} className="flex items-start gap-2.5 font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[#dbeafe]/90">
              <LuCircleCheck className="mt-0.5 size-4 shrink-0 text-[#fde047]" strokeWidth={2.25} aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </SoftPanel>

      <SoftPanel tint="split-right" className="p-[clamp(24px,3vw,32px)]">
        <div className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-full bg-white/15 text-[#bfdbfe] shadow-[0_4px_16px_rgba(8,24,68,0.3)]">
            <LuUsers className="size-4" strokeWidth={2.25} aria-hidden />
          </span>
          <SectionEyebrow>Group may fit better</SectionEyebrow>
        </div>
        <p className="mt-4 m-0 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[#dbeafe]/85">
          You want the main structured path with small-group rhythm and social learning.
        </p>
        <Link
          href="/kids"
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2.5 font-[family-name:var(--font-inter)] text-[14px] font-semibold text-white shadow-[0_8px_24px_-12px_rgba(8,24,68,0.4)] transition-transform hover:scale-[1.02] hover:bg-white/22"
        >
          The Kids English Course is usually the better first option
          <LuArrowUpRight className="size-4" aria-hidden />
        </Link>
      </SoftPanel>
    </div>
  );
}

function WhoSpaceArt() {
  const artRef = useRef<HTMLDivElement>(null);
  const pipRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const art = artRef.current;
      const pip = pipRef.current;
      if (!art) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(art, { rotation: 360, duration: 90, repeat: -1, ease: "none" });
        if (pip) gsap.to(pip, { y: -12, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      return () => mm.revert();
    },
    { scope: artRef },
  );

  return (
    <div ref={artRef} className="pointer-events-none relative mx-auto hidden aspect-square w-full max-w-[280px] min-[900px]:block" aria-hidden>
      <OrbitRing className="absolute inset-0 text-white/20" />
      <SpacePlanet tone="blue" size={72} className="absolute left-[8%] top-[18%] opacity-80" />
      <KidSatellite className="absolute right-[6%] top-[8%] w-10 text-[#93c5fd]/70" />
      <div ref={pipRef} className="absolute inset-0 flex items-center justify-center">
        <Image src="/small-astronaut.png" alt="" width={200} height={260} className="h-[min(42vh,280px)] w-auto max-w-[200px] object-contain drop-shadow-[0_24px_48px_rgba(8,24,68,0.45)]" style={{ width: "auto" }} />
      </div>
      <SparkleDoodle className="absolute bottom-[12%] right-[10%] size-5 text-[#bfdbfe]/80" />
    </div>
  );
}

export function KidsIndividualWho() {
  const revealRef = useScrollReveal<HTMLElement>();
  const moonRef = useRef<HTMLDivElement>(null);
  const [subPlay, setSubPlay] = useState(false);

  useGSAP(
    () => {
      const moon = moonRef.current;
      if (!moon) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(moon, { y: "+=14", rotation: "+=3", duration: 6.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      return () => mm.revert();
    },
    { scope: moonRef },
  );

  return (
    <section ref={revealRef} className={KIP_SPACE_SECTION}>
      <KidsIndividualSpaceBg />
      <KidCloud className="pointer-events-none absolute left-[2%] top-[8%] w-[min(22vw,130px)] text-white/55" />
      <KidComet className="pointer-events-none absolute right-[4%] top-[12%] w-[min(16vw,96px)] text-[#93c5fd]/45" />
      <div ref={moonRef} className="pointer-events-none absolute bottom-[8%] right-[5%] hidden opacity-70 min-[1100px]:block" aria-hidden>
        <Image src="/kids/illustrations/moon_white.png" alt="" width={120} height={120} className="h-auto w-[min(10vw,100px)] drop-shadow-[0_12px_32px_rgba(37,99,235,0.35)]" style={{ height: "auto" }} />
      </div>

      <PageRail className="relative z-[1]">
        <div className="mb-[clamp(36px,5vw,52px)] grid grid-cols-1 items-center gap-[clamp(32px,5vw,48px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(200px,280px)]">
          <div className="max-w-[720px]">
            <div data-reveal className="mb-4"><MissionBadge>Who it&apos;s for</MissionBadge></div>
            <div data-reveal className="mb-5 flex flex-wrap gap-2">
              {FIT_TAGS.map((tag, i) => <FitTag key={tag} label={tag} active={i === 0} />)}
            </div>
            <div data-reveal>
              <HedCursorEntry tone="dark" lead='One-to-one isn&apos;t "better",' accent="it's better when the child needs it" size="clamp(28px, 4vw, 46px)" onComplete={() => setSubPlay(true)} />
            </div>
            <div className="mt-5 max-w-[54ch]">
              <ScrollReveal play={subPlay} as="div" enableBlur baseOpacity={0.15} blurStrength={3} size="clamp(16px,1.7vw,19px)" color="#dbeafe" containerClassName="w-full" textClassName="!font-normal !leading-[1.62]">
                For children who need more direct support and a rhythm built closely around them.
              </ScrollReveal>
            </div>
          </div>
          <div data-reveal><WhoSpaceArt /></div>
        </div>

        <div data-reveal className="mb-4 flex items-center gap-3">
          <SectionEyebrow>Why 1:1 works</SectionEyebrow>
          <SparkleDoodle className="size-4 text-[#bfdbfe]" />
        </div>
        <div data-reveal className="mb-[clamp(36px,5vw,52px)]">
          <SoftBubbleList items={KIP_WHY_REASONS} />
        </div>

        <div data-reveal className="mb-4 flex items-center gap-3">
          <SectionEyebrow>Fit</SectionEyebrow>
          <SparkleDoodle className="size-3.5 text-[#bfdbfe]" />
        </div>
        <FitComparisonPanel />

        <p data-reveal className="mt-[clamp(36px,5vw,52px)] max-w-[54ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] leading-[1.62] text-[#dbeafe]/85">
          The strength isn&apos;t that it&apos;s one-to-one. It&apos;s that it can fit the child more precisely.
        </p>
        <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap gap-3.5">
          <Button variant="primary">Enroll Now</Button>
          <Button variant="ghost" className="!border-0 !text-white hover:!bg-white/10" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
        </div>
        <p data-reveal className="mt-4 font-[family-name:var(--font-inter)] text-[13px] text-[#93c5fd]">
          <Link href="#" className="font-medium text-[#bfdbfe] underline-offset-2 hover:text-white hover:underline">Not sure? Get Started</Link>
        </p>
      </PageRail>
    </section>
  );
}
