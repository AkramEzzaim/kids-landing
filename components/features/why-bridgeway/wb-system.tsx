"use client";

import Image from "next/image";
import { useRef, type ComponentType } from "react";
import {
  LuSun,
  LuRoute,
  LuArrowLeft,
  LuArrowRight,
  LuClipboardCheck,
  LuTarget,
  LuLayers,
  LuLink2,
} from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbSectionHead, WbCtaRow, WbTagline, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import { useWbScrollFx, pinnedHorizontalScrub, bindPillarCardMotion } from "./wb-motion";
import { gsap, useMotionMedia, registerGsap } from "@/lib/motion";

registerGsap();

type SystemCard = {
  title: string;
  body: string;
  icon: ComponentType<{ className?: string }>;
  image?: string;
  imageAlt: string;
};

const SYSTEM_CARDS: SystemCard[] = [
  {
    title: "Starting in the right level",
    body: "Guided enrollment and level-based logic so learners begin in a course that makes sense, not one chosen blindly.",
    icon: LuTarget,
    image: "/why-bridgeway/slider/better-fit.png",
    imageAlt: "Isometric illustration of a learner stepping onto the correct route",
  },
  {
    title: "Joining the right format",
    body: "The course is matched to the learner's age, stage, level, and format needs before the first class.",
    icon: LuSun,
    image: "/why-bridgeway/slider/learning-system.png",
    imageAlt: "Isometric illustration of connected learning paths and formats",
  },
  {
    title: "Learning inside a clear structure",
    body: "Live classes follow a clearer academic path instead of disconnected sessions that do not build on each other.",
    icon: LuLayers,
    image: "/why-bridgeway/slider/pilar3.png",
    imageAlt: "Isometric illustration of structured learning between lessons",
  },
  {
    title: "Staying aligned between lessons",
    body: "The platform supports access, materials, organisation, and follow-through so momentum holds between classes.",
    icon: LuLink2,
    image: "/why-bridgeway/slider/pilar4.png",
    imageAlt: "Isometric illustration of clear progress checkpoints",
  },
  {
    title: "Following a logical path",
    body: "Learners move through a more visible route instead of drifting between levels without a clear next step.",
    icon: LuRoute,
    imageAlt: "Isometric illustration of a clear learning route forward",
  },
];

function SystemPillarCard({ title, body, icon: Icon, image, imageAlt }: SystemCard) {
  return (
    <div className="wb-pillar-shell w-[clamp(420px,44vw,540px)] shrink-0 cursor-default snap-center overflow-visible">
      <article
        data-pillar-card
        className="wb-bento-card relative z-[1] flex min-h-[clamp(480px,48vw,600px)] w-full cursor-default flex-col overflow-hidden rounded-[32px] bg-white p-[clamp(56px,6vw,80px)] shadow-[0_24px_60px_-32px_rgba(10,15,76,0.16)] will-change-transform"
      >
        <h3 className="relative z-[1] max-w-[92%] text-left font-[family-name:var(--font-gotham)] text-[clamp(24px,2.2vw,32px)] font-bold leading-[1.12] text-navy">
          {title}
        </h3>
        <p className="relative z-[1] mt-4 max-w-[88%] text-left font-[family-name:var(--font-inter)] text-[clamp(15px,1.25vw,18px)] leading-[1.45] text-[var(--color-text-muted)]">
          {body}
        </p>
        <div
          data-pillar-art
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] will-change-transform"
        >
          {image ? (
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 900px) 88vw, 540px"
              className="object-contain object-bottom-right"
            />
          ) : (
            <Icon
              className="absolute bottom-[clamp(40px,6vw,64px)] right-[clamp(40px,6vw,64px)] size-[clamp(88px,8vw,128px)] text-[#c5cce8]/90"
              aria-hidden
            />
          )}
        </div>
      </article>
    </div>
  );
}

type Step = {
  no: string;
  title: string;
  blurb: string;
  icon: ComponentType<{ className?: string }>;
};

const STEPS: Step[] = [
  {
    no: "01",
    title: "Clear entry",
    blurb: "Start with the free level test or guided enrollment, so the learner does not begin blindly.",
    icon: LuClipboardCheck,
  },
  {
    no: "02",
    title: "Better placement",
    blurb: "The course is matched to the learner’s age, stage, level, and format needs.",
    icon: LuTarget,
  },
  {
    no: "03",
    title: "Structured delivery",
    blurb: "Live classes follow a clearer academic path instead of disconnected sessions.",
    icon: LuLayers,
  },
  {
    no: "04",
    title: "Continuity between lessons",
    blurb: "The platform supports access, materials, organisation, and follow-through.",
    icon: LuLink2,
  },
];

export function WbSystem() {
  const ref = useWbScrollFx<HTMLElement>();
  const track = useRef<HTMLDivElement>(null);
  const bentoTrack = useRef<HTMLDivElement>(null);
  const pillarViewport = useRef<HTMLDivElement>(null);
  const pillarStage = useRef<HTMLDivElement>(null);
  const sfViewport = useRef<HTMLDivElement>(null);

  // Desktop: pin the pillar band; vertical scroll scrubs cards sideways (centred).
  useMotionMedia(ref, {
    desktop: () => {
      const vp = pillarViewport.current;
      const stage = pillarStage.current ?? vp;
      const tr = bentoTrack.current;
      if (!vp || !tr) return;
      return pinnedHorizontalScrub({
        viewport: vp,
        centerViewport: stage ?? vp,
        track: tr,
        cardSelector: ".wb-pillar-shell",
        centerCards: true,
      });
    },
  });

  // Desktop: pin the System Flow band and scrub the track sideways so the steps
  // pass through 3-per-viewport. No rotation/tilt: the cards stay upright.
  // Mobile / reduced-motion: the track is a native swipe carousel (buttons).
  useMotionMedia(ref, {
    desktop: () => {
      const vp = sfViewport.current;
      const tr = track.current;
      if (!vp || !tr) return;
      return pinnedHorizontalScrub({ viewport: vp, track: tr, cardSelector: ".sf-step" });
    },
  });

  // Pillar cards: 3D parallax tilt + moving colourful ::after glow on hover.
  useMotionMedia(ref, {
    desktop: () => {
      const root = ref.current;
      if (!root) return;
      const shells = gsap.utils.toArray<HTMLElement>(".wb-pillar-shell", root);
      const cleanups = shells.map((shell) => bindPillarCardMotion(shell));
      return () => cleanups.forEach((fn) => fn());
    },
  });

  const scrollTrack = (el: HTMLDivElement | null, dir: 1 | -1, fraction = 0.6) => {
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * fraction), behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      id="system-flow"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#ededf2] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail>
        <WbSectionHead
            tagline="The system behind the learning"
            title={
              <CaretScrub
                lead="Bridgeway is built as a learning system first,"
                once
                accent="Not just a course."
                size="clamp(36px,6.6vw,80px)"
                style={{ lineHeight: 0.98, letterSpacing: "-0.03em" }}
              />
            }
            body={
              <CaretScrub
                as="p"
                lead="That matters, because most English learning breaks down when the structure behind it is weak."
                once
                size={WB_SUBTITLE_SIZE}
                color="var(--color-navy)"
                style={WB_SUBTITLE_STYLE}
              />
            }
            cta={<WbCtaRow secondary="test-level" />}
          />
      </PageRail>

      {/* Pillar carousel — pinned on desktop (scroll scrubs sideways). Closing
         line sits outside the pin viewport so System Flow stays isolated. */}
      <div className="mt-[clamp(56px,8vw,110px)]">
        <div
          ref={pillarViewport}
          className="relative z-[1] cursor-default overflow-visible py-[clamp(24px,6vw,48px)] min-[900px]:flex min-[900px]:h-screen min-[900px]:flex-col min-[900px]:justify-center min-[900px]:py-0"
        >
          <div
            data-reveal
            className="mx-auto flex w-full max-w-[1600px] items-end justify-between gap-6 px-[clamp(16px,2.5vw,28px)]"
          >
            <WbTagline>The pillars of the system</WbTagline>
            <div className="flex shrink-0 gap-3 min-[900px]:hidden">
              <button
                type="button"
                aria-label="Previous pillars"
                onClick={() => scrollTrack(bentoTrack.current, -1)}
                className="grid size-[52px] place-items-center rounded-full border border-navy/15 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <LuArrowLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next pillars"
                onClick={() => scrollTrack(bentoTrack.current, 1)}
                className="grid size-[52px] place-items-center rounded-full border border-navy/15 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <LuArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>

          <div ref={pillarStage} className="relative w-full overflow-visible py-[clamp(28px,4vw,44px)]">
            <div
              ref={bentoTrack}
              data-reveal
              className="mt-8 flex cursor-default snap-x snap-mandatory gap-12 overflow-x-auto overflow-y-visible px-[clamp(16px,2.5vw,28px)] py-[clamp(24px,4vw,40px)] [scroll-padding-inline:calc(50%-min(44vw,540px)/2)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[899px]:pl-[calc(50%-min(44vw,540px)/2)] max-[899px]:pr-[calc(50%-min(44vw,540px)/2)] min-[900px]:mt-[clamp(32px,4vw,56px)] min-[900px]:gap-16 min-[900px]:overflow-visible min-[900px]:px-0 min-[900px]:py-[clamp(28px,4vw,44px)] min-[900px]:snap-none"
            >
              {SYSTEM_CARDS.map((card) => (
                <SystemPillarCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </div>

        <style>{`
          .wb-pillar-shell {
            position: relative;
            overflow: visible;
            --pillar-glow-x: 0px;
            --pillar-glow-y: 0px;
            --pillar-glow-opacity: 0;
            --pillar-glow-rotate: 0deg;
          }
          .wb-pillar-shell::after {
            content: "";
            position: absolute;
            inset: -48px;
            z-index: 0;
            pointer-events: none;
            border-radius: 48px;
            opacity: var(--pillar-glow-opacity);
            background: conic-gradient(
              from 200deg at 50% 50%,
              rgba(168, 85, 247, 0.62) 0deg,
              rgba(236, 72, 153, 0.56) 72deg,
              rgba(251, 146, 60, 0.5) 148deg,
              rgba(59, 130, 246, 0.54) 228deg,
              rgba(129, 140, 248, 0.58) 300deg,
              rgba(168, 85, 247, 0.62) 360deg
            );
            filter: blur(64px);
            transform: translate(var(--pillar-glow-x), var(--pillar-glow-y))
              rotate(var(--pillar-glow-rotate))
              scale(1.08);
            will-change: transform, opacity;
          }
          @media (prefers-reduced-motion: reduce) {
            .wb-pillar-shell::after {
              display: none;
            }
          }
        `}</style>

        <p
          data-reveal
          className="mx-auto mt-[clamp(40px,6vw,72px)] max-w-[760px] px-[clamp(16px,2.5vw,28px)] text-center font-[family-name:var(--font-gotham)] text-[clamp(22px,2.6vw,36px)] font-bold leading-[1.15] text-navy"
        >
          <span className="bg-[linear-gradient(90deg,#111982_0%,#2563eb_100%)] bg-clip-text text-transparent">
            Bridgeway is built around that logic from the first step.
          </span>
        </p>
      </div>

      {/* System Flow carousel — its own plain block parent (so the pin reserves
         scroll distance). Desktop: the whole band pins and the track scrubs
         sideways showing 3 steps per viewport, upright (no tilt), with the
         heading held above. Mobile: native swipe + buttons. */}
      <div
        ref={sfViewport}
        className="relative z-[2] mt-[clamp(72px,11vw,180px)] overflow-hidden py-[clamp(24px,6vw,48px)] min-[900px]:flex min-[900px]:h-screen min-[900px]:flex-col min-[900px]:justify-center min-[900px]:py-0"
      >
        <h2
          data-reveal
          className="text-center font-[family-name:var(--font-gotham)] text-[clamp(48px,10vw,128px)] font-bold leading-none"
        >
          <span className="bg-[linear-gradient(90deg,#111982_0%,#2563eb_100%)] bg-clip-text text-transparent">
            System Flow
          </span>
        </h2>

        <div
          ref={track}
          className="mt-[clamp(40px,6vw,90px)] flex snap-x snap-mandatory gap-8 overflow-x-auto px-[clamp(16px,2.5vw,28px)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[900px]:gap-10 min-[900px]:overflow-visible min-[900px]:px-7 min-[900px]:pb-0"
        >
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.no}
                className="sf-step flex w-[80%] shrink-0 snap-start flex-col gap-8 min-[900px]:w-[calc((100%-80px)/3)]"
              >
                <div className="grid h-[clamp(120px,9vw,152px)] w-[clamp(128px,10vw,164px)] place-items-center rounded-full bg-navy/10">
                  <div className="flex flex-col items-center gap-2.5">
                    <Icon
                      className="size-[clamp(36px,3.2vw,48px)] text-[#1723b2]"
                      aria-hidden
                    />
                    <span className="font-[family-name:var(--font-gotham)] text-[clamp(16px,1.35vw,20px)] font-bold leading-none tracking-[0.06em]">
                      <span className="bg-[linear-gradient(90deg,#111982_0%,#00239e_100%)] bg-clip-text text-transparent">
                        {s.no}
                      </span>
                    </span>
                  </div>
                </div>
                <p className="font-[family-name:var(--font-gotham)] text-[clamp(24px,2.1vw,34px)] font-bold leading-[1.05]">
                  <span className="bg-[linear-gradient(90deg,#111982_0%,#00239e_100%)] bg-clip-text text-transparent">
                    {s.title}
                  </span>
                </p>
                <p className="font-[family-name:var(--font-inter)] text-[clamp(17px,1.4vw,21px)] leading-[1.4] text-navy">
                  {s.blurb}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <PageRail>
        <div className="mt-10 flex gap-3 min-[900px]:hidden">
          <button
            type="button"
            aria-label="Previous steps"
            onClick={() => scrollTrack(track.current, -1)}
            className="grid size-[52px] place-items-center rounded-full border border-navy/20 text-navy transition-colors hover:bg-navy hover:text-white"
          >
            <LuArrowLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next steps"
            onClick={() => scrollTrack(track.current, 1)}
            className="grid size-[52px] place-items-center rounded-full border border-navy/20 text-navy transition-colors hover:bg-navy hover:text-white"
          >
            <LuArrowRight className="size-5" aria-hidden />
          </button>
        </div>
      </PageRail>
    </section>
  );
}
