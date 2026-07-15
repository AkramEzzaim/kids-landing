"use client";

import { useRef, type ComponentType } from "react";
import { LuCheck, LuMinus, LuSmartphone, LuUsers, LuWorkflow, LuChartLine } from "react-icons/lu";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbTagline } from "./wb-shared";
import { useWbScrollFx, pinnedHorizontalScrub } from "./wb-motion";
import { useMotionMedia } from "@/lib/motion";

function IconChip({ icon: Icon }: { icon: ComponentType<{ className?: string }> }) {
  return (
    <span className="grid size-10 place-items-center rounded-[12px] bg-[rgba(0,35,158,0.1)] text-[#00239e]">
      <Icon className="size-5" aria-hidden />
    </span>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-[family-name:var(--font-gotham)] text-[20px] font-bold text-navy">{children}</h3>
  );
}

/** A single verdict line: positive (green check) or negative (muted dash). */
function Verdict({ good, children }: { good: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex items-start gap-3 ${good ? "" : "opacity-55"}`}>
      <span
        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-white ${
          good ? "bg-[#46674a]" : "bg-[#757c7d]"
        }`}
      >
        {good ? <LuCheck className="size-3.5" aria-hidden /> : <LuMinus className="size-3.5" aria-hidden />}
      </span>
      <span className={`font-[family-name:var(--font-inter)] text-[14px] leading-[1.45] ${good ? "text-navy" : "italic text-[#5a6061]"}`}>
        {children}
      </span>
    </div>
  );
}

const CARD = "rounded-[24px] border border-white/60 bg-white/55 p-[clamp(22px,2.4vw,33px)] backdrop-blur-md";

export function WbComparison() {
  const ref = useWbScrollFx<HTMLElement>();
  const cmpViewport = useRef<HTMLDivElement>(null);
  const cmpTrack = useRef<HTMLDivElement>(null);

  // Desktop: pin the band and scrub the comparison cards sideways, ending with
  // the last card centred (same treatment as System Flow). Mobile / reduced-
  // motion: native swipe carousel.
  useMotionMedia(ref, {
    desktop: () =>
      cmpViewport.current && cmpTrack.current
        ? pinnedHorizontalScrub({
            viewport: cmpViewport.current,
            track: cmpTrack.current,
            cardSelector: ".cmp-card",
          })
        : undefined,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] py-[clamp(80px,10vw,120px)] text-navy [background:radial-gradient(120%_80%_at_50%_100%,#b9c6ff_0%,#e7ecfb_50%,#ffffff_100%)]"
    >
      <PageRail className="flex flex-col gap-[clamp(28px,4vw,56px)]">
        {/* Header */}
        <div data-reveal>
          <WbTagline>A calmer comparison</WbTagline>
        </div>
        <CaretScrub
          lead="Why Bridgeway feels different"
          once
          accent="from generic alternatives"
          size="clamp(38px,6.8vw,84px)"
          style={{ lineHeight: 0.98, letterSpacing: "-0.03em" }}
        />
        <CaretScrub
          as="p"
          lead="If you like to compare, we’ve made it simple."
          once
          size="clamp(24px,3.6vw,48px)"
          color="rgba(10,15,76,0.75)"
          style={{ lineHeight: 1.15, textAlign: "right" }}
          className="ml-auto max-w-[640px]"
        />
      </PageRail>

      {/* Comparison carousel — its own plain block parent (so the pin reserves
         scroll distance). Desktop: the band pins, the legend is held, and the
         cards scrub sideways ending with the last card centred. Mobile: native
         swipe. */}
      <div
        ref={cmpViewport}
        className="relative mt-[clamp(48px,7vw,90px)] overflow-hidden py-[clamp(16px,3vw,40px)] min-[900px]:mt-0 min-[900px]:flex min-[900px]:min-h-screen min-[900px]:flex-col min-[900px]:justify-center min-[900px]:py-0"
      >
        <PageRail>
          {/* Legend header */}
          <div className="flex flex-col gap-4 border-b border-[rgba(173,179,180,0.4)] pb-6 min-[600px]:flex-row min-[600px]:items-end min-[600px]:justify-between">
            <div>
              <p className="font-[family-name:var(--font-gotham)] text-[24px] font-bold tracking-[-0.02em] text-navy">
                The Core System
              </p>
              <p className="mt-1 font-[family-name:var(--font-inter)] text-[16px] text-[#5a6061]">
                Structural differences in learning architecture
              </p>
            </div>
            <div className="flex items-center gap-8">
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-[#00239e]" aria-hidden />
                <span className="font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.06em] text-navy">
                  Bridgeway
                </span>
              </span>
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-[#d4dbdd]" aria-hidden />
                <span className="font-[family-name:var(--font-inter)] text-[12px] uppercase tracking-[0.06em] text-[#757c7d]">
                  Generic Alternatives
                </span>
              </span>
            </div>
          </div>
        </PageRail>

        <div
          ref={cmpTrack}
          className="mt-8 flex snap-x snap-mandatory items-start gap-6 overflow-x-auto px-[clamp(16px,2.5vw,28px)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[900px]:mt-10 min-[900px]:gap-8 min-[900px]:overflow-visible min-[900px]:snap-none min-[900px]:px-7 min-[900px]:pb-0"
        >
          {/* Apps */}
          <div className={`cmp-card ${CARD} flex w-[85%] shrink-0 snap-start flex-col gap-6 min-[900px]:w-[clamp(360px,30vw,460px)]`}>
            <div className="flex flex-col gap-4">
              <IconChip icon={LuSmartphone} />
              <CardTitle>Apps</CardTitle>
            </div>
            <div className="flex flex-col gap-3">
              <div className="rounded-[6px] border border-black/5 bg-white p-4 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                <Verdict good>Live teaching, real correction, clearer progression, better course fit</Verdict>
              </div>
              <div className="rounded-[6px] border border-black/[0.03] bg-[rgba(249,249,249,0.6)] p-4">
                <Verdict good={false}>Too limited for full path</Verdict>
              </div>
            </div>
          </div>

          {/* Tutors — featured */}
          <div className="cmp-card relative w-[92%] shrink-0 snap-start overflow-hidden rounded-[24px] border border-navy bg-white/45 p-[clamp(22px,2.4vw,33px)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md min-[900px]:w-[clamp(560px,52vw,760px)]">
            <div className="grid grid-cols-1 gap-8 min-[560px]:grid-cols-2">
              <div className="flex flex-col gap-4">
                <IconChip icon={LuUsers} />
                <CardTitle>Tutors</CardTitle>
                <p className="font-[family-name:var(--font-inter)] text-[16px] leading-[1.6] text-[#5a6061]">
                  How human guidance is integrated into the structural path.
                </p>
                <div className="mt-2 flex flex-col gap-4">
                  <div className="rounded-[6px] bg-[rgba(199,236,200,0.35)] p-3">
                    <Verdict good>One connected path with guided entry</Verdict>
                  </div>
                  <div className="rounded-[6px] bg-[#f2f4f4] p-3">
                    <Verdict good={false}>Inconsistent lessons across disconnected mentors</Verdict>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[220px] overflow-hidden rounded-[8px]">
                <MediaSlot
                  label="A collaborative learning environment with a mentor and learners"
                  className="!absolute !inset-0 !aspect-auto !h-full !w-full"
                  rounded={8}
                />
              </div>
            </div>
          </div>

          {/* Methods */}
          <div className="cmp-card w-[85%] shrink-0 snap-start rounded-[24px] border border-[#00239e] p-[clamp(22px,2.4vw,33px)] backdrop-blur-md [background:linear-gradient(270deg,rgba(59,130,246,0.23)_0%,rgba(247,246,252,0.75)_100%)] min-[900px]:w-[clamp(460px,42vw,620px)]">
            <div className="flex flex-col gap-4">
              <IconChip icon={LuWorkflow} />
              <CardTitle>Methods</CardTitle>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 min-[560px]:grid-cols-2">
              <div>
                <p className="font-[family-name:var(--font-inter)] text-[10px] font-semibold tracking-[0.1em] text-[#00239e]">
                  BRIDGEWAY
                </p>
                <p className="mt-3 font-[family-name:var(--font-inter)] text-[18px] font-medium leading-[1.35] text-navy">
                  Course inside a system with level logic
                </p>
              </div>
              <div className="min-[560px]:border-l min-[560px]:border-[rgba(173,179,180,0.4)] min-[560px]:pl-6">
                <p className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.1em] text-[#757c7d]">
                  GENERIC
                </p>
                <p className="mt-3 font-[family-name:var(--font-inter)] text-[14px] italic leading-[1.4] text-[#5a6061]">
                  Scattered tools requiring user-led organization
                </p>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className={`cmp-card ${CARD} border-[rgba(0,35,158,0.1)] w-[85%] shrink-0 snap-start min-[900px]:w-[clamp(360px,30vw,460px)]`}>
            <div className="flex flex-col gap-4">
              <IconChip icon={LuChartLine} />
              <CardTitle>Progress</CardTitle>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              <Verdict good>Better placement and visible checkpoints</Verdict>
              <Verdict good={false}>Activity without clarity on actual growth</Verdict>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
