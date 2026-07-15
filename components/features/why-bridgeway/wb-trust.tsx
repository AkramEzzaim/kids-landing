"use client";

import { useRef, type ComponentType } from "react";
import { LuWorkflow, LuSun, LuBookOpen, LuBrainCircuit } from "react-icons/lu";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbSectionHead, WbCtaRow, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import { useWbScrollFx, convergeReveal } from "./wb-motion";
import { useMotionMedia } from "@/lib/motion";

type Tone = "lavender" | "outline" | "blue" | "navy";

const TONE: Record<Tone, string> = {
  lavender: "bg-[#f7f6fc] text-navy",
  outline: "bg-[#f7f6fc] border-2 border-[#1723b2] text-navy",
  blue: "text-white [background:linear-gradient(150deg,#2563eb_0%,#1e43cf_50%,#1723b2_100%)]",
  navy: "text-white [background:radial-gradient(140%_120%_at_15%_0%,#00239e_0%,#111982_100%)]",
};

function TrustCard({
  title,
  body,
  icon: Icon,
  tone,
  titleSize = "text-[clamp(22px,2.2vw,32px)]",
  className = "",
}: {
  title: React.ReactNode;
  body?: string;
  icon?: ComponentType<{ className?: string }>;
  tone: Tone;
  titleSize?: string;
  className?: string;
}) {
  const dark = tone === "blue" || tone === "navy";
  return (
    <div
      className={`wb-trust-card flex flex-col justify-between gap-5 overflow-hidden rounded-[10px] p-[clamp(24px,2.6vw,48px)] ${TONE[tone]} ${className}`}
    >
      <div className="flex flex-col gap-4">
        <p
          className={`font-[family-name:var(--font-gotham)] ${titleSize} font-semibold leading-[1.15] ${
            dark ? "text-white/90" : "bg-[linear-gradient(90deg,#0a0f4c_0%,#1723b2_100%)] bg-clip-text text-transparent"
          }`}
        >
          {title}
        </p>
        {body ? (
          <p
            className={`font-[family-name:var(--font-inter)] text-[15px] leading-[1.35] font-medium ${
              dark ? "text-white/80" : "text-[#111982]"
            }`}
          >
            {body}
          </p>
        ) : null}
      </div>
      {Icon ? (
        <div className="flex justify-end">
          <Icon className={`size-[clamp(40px,4vw,64px)] ${dark ? "text-white/85" : "text-[#1723b2]"}`} aria-hidden />
        </div>
      ) : null}
    </div>
  );
}

export function WbTrust() {
  const ref = useWbScrollFx<HTMLElement>();
  const grid = useRef<HTMLDivElement>(null);

  // Cards converge in from the bottom-left / bottom-right as the grid scrolls
  // into view (same signature motion as the System bento). Mobile / reduced:
  // static, readable grid.
  useMotionMedia(ref, {
    desktop: () => (grid.current ? convergeReveal(grid.current, ".wb-trust-card") : undefined),
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] py-[clamp(80px,10vw,120px)] text-navy [background:radial-gradient(120%_90%_at_80%_100%,#c7d0ff_0%,#eef1fb_45%,#ffffff_100%)]"
    >
      <PageRail className="flex flex-col gap-[clamp(64px,9vw,120px)]">
        <WbSectionHead
          tagline="The system behind the learning"
          title={
            <CaretScrub
              lead="Trust should come from structure,"
              once
              accent="Not borrowed praise"
              size="clamp(36px,6.6vw,80px)"
              style={{ lineHeight: 0.98, letterSpacing: "-0.03em" }}
            />
          }
          body={
            <CaretScrub
              as="p"
              lead="Bridgeway does not depend on flashy claims or testimonial-heavy marketing to feel credible. The proof is built into the way the experience is designed."
              once
              size={WB_SUBTITLE_SIZE}
              color="var(--color-navy)"
              style={WB_SUBTITLE_STYLE}
            />
          }
          cta={<WbCtaRow secondary="test-level" />}
        />

        <div
          ref={grid}
          className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-3 min-[900px]:auto-rows-[minmax(220px,auto)]"
        >
          <TrustCard
            tone="lavender"
            title="CEFR-based structure"
            body="Levels are organised around a recognised progression framework, so the route makes more sense."
            className="min-[900px]:col-start-1 min-[900px]:row-start-1"
          />
          <TrustCard
            tone="outline"
            title="Guided flow"
            titleSize="text-[clamp(28px,3.4vw,48px)]"
            body="Learners are not left alone to guess the right course or level before paying."
            icon={LuWorkflow}
            className="min-[900px]:col-start-2 min-[900px]:row-start-1"
          />
          <TrustCard
            tone="blue"
            title="Platform continuity"
            titleSize="text-[clamp(24px,2.6vw,36px)]"
            icon={LuSun}
            className="min-[900px]:col-start-3 min-[900px]:row-start-1"
          />
          <TrustCard
            tone="navy"
            title="Support that feels organised"
            titleSize="text-[clamp(24px,2.6vw,36px)]"
            icon={LuBookOpen}
            className="min-[900px]:col-start-1 min-[900px]:row-start-2"
          />

          {/* Clear product design — wide image card */}
          <div className="wb-trust-card relative flex flex-col justify-end overflow-hidden rounded-[10px] p-[clamp(24px,2.6vw,48px)] min-[900px]:col-span-2 min-[900px]:col-start-2 min-[900px]:row-start-2">
            <MediaSlot
              label="A robotic hand and a human hand meeting over a clear product design"
              className="!absolute !inset-0"
              rounded={10}
            />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_100px_100px_250px_rgba(10,15,76,0.5)]" aria-hidden />
            <div className="relative">
              <p className="font-[family-name:var(--font-gotham)] text-[clamp(26px,3vw,40px)] font-bold leading-[1.1]">
                <span className="bg-[linear-gradient(180deg,#060a3a_0%,#2563eb_100%)] bg-clip-text text-transparent">
                  Clear product design
                </span>
              </p>
              <p className="mt-3 max-w-[520px] font-[family-name:var(--font-inter)] text-[15px] font-medium leading-[1.35] text-[#0a0f4c]">
                Course formats, durations, group sizes, and progression logic are defined clearly.
              </p>
            </div>
          </div>

          {/* Policies — full width */}
          <div className="wb-trust-card flex flex-col justify-between gap-6 rounded-[10px] border-2 border-[#1723b2] bg-[#f7f6fc] p-[clamp(24px,2.6vw,48px)] min-[900px]:col-span-3 min-[900px]:row-start-3 min-[900px]:flex-row min-[900px]:items-center">
            <p className="font-[family-name:var(--font-gotham)] text-[clamp(24px,2.6vw,36px)] font-semibold leading-[1.2] min-[900px]:w-[40%]">
              <span className="bg-[linear-gradient(90deg,#0a0f4c_0%,#1723b2_100%)] bg-clip-text text-transparent">
                Policies that reduce friction
              </span>
            </p>
            <div className="flex items-center gap-6 min-[900px]:w-[60%]">
              <p className="font-[family-name:var(--font-inter)] text-[15px] font-semibold leading-[1.35] text-[#111982]">
                A 14-day refund policy, clear enrollment flow, and transparent course structure
                create more confidence before commitment.
              </p>
              <LuBrainCircuit className="hidden size-16 shrink-0 text-[#1723b2] min-[600px]:block" aria-hidden />
            </div>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
