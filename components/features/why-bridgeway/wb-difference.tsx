"use client";

import { useRef, useState, type ComponentType } from "react";
import { LuTarget, LuRoute, LuLaptop, LuTrendingUp, LuCheck, LuChevronDown } from "react-icons/lu";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbSectionHead, WbCtaRow, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import {
  gsap,
  ScrollTrigger,
  registerGsap,
  useScrollReveal,
  useMotionMedia,
  pinnedTimeline,
} from "@/lib/motion";

registerGsap();

type Slide = {
  no: string;
  title: React.ReactNode;
  /** One-line default view; the full blurb + points live behind "Learn more". */
  summary: string;
  blurb: string;
  points: string[];
  /** Background image description (asset handoff). Set `src` when it exists. */
  slotLabel: string;
  /** Drop the real background image here (public/ path); placeholder until then. */
  src?: string;
  icon: ComponentType<{ className?: string }>;
  /** Literal Tailwind class: this slide's tint OVERLAY (alpha, sits on the image). */
  overlayClass: string;
};

const SLIDES: Slide[] = [
  {
    no: "01",
    title: (
      <>
        Better fit{" "}
        <span className="bg-[linear-gradient(90deg,#8db1ff_0%,#d9e4fc_100%)] bg-clip-text text-transparent">
          from day one
        </span>
      </>
    ),
    summary: "Start in the right level and format, without losing time before day one.",
    blurb:
      "Most learners lose time before the course even starts. The level is wrong, the format is wrong, or the expectations are unclear. Bridgeway uses guided enrollment and level-based logic so learners start in a course that makes more sense.",
    points: ["Guided enrollment", "Level-based placement logic", "Start in a course that makes sense"],
    slotLabel: "Isometric staircase resolving to a single correct route",
    src: "/why-bridgeway/slider/better-fit.png",
    icon: LuTarget,
    overlayClass:
      "[background:linear-gradient(150deg,rgba(37,99,235,0.5)_0%,rgba(30,67,207,0.55)_55%,rgba(23,35,178,0.62)_100%)]",
  },
  {
    no: "02",
    title: (
      <>
        One connected{" "}
        <span className="bg-[linear-gradient(90deg,#8db1ff_0%,#d9e4fc_100%)] bg-clip-text text-transparent">
          system
        </span>
      </>
    ),
    summary: "Class, level, support, and platform work as one connected path.",
    blurb:
      "Bridgeway is designed as a connected path. The class, the level, the support, the platform, and the next step all work together instead of feeling separate.",
    points: ["Class, level, and support connected", "The platform built into the path", "A clear next step"],
    slotLabel: "Isometric connected learning path with linked nodes",
    src: "/why-bridgeway/slider/learning-system.png",
    icon: LuRoute,
    overlayClass:
      "[background:radial-gradient(130%_120%_at_18%_0%,rgba(0,35,158,0.5)_0%,rgba(17,25,130,0.6)_100%)]",
  },
  {
    no: "03",
    title: (
      <>
        Cleaner{" "}
        <span className="bg-[linear-gradient(90deg,#8db1ff_0%,#d9e4fc_100%)] bg-clip-text text-transparent">
          between lessons
        </span>
      </>
    ),
    summary: "Access, materials, and structure stay organised between lessons.",
    blurb:
      "The lesson matters. What happens between lessons matters too. Bridgeway keeps access, materials, structure, and continuity more organised so learners and parents do not lose momentum.",
    points: ["Access and materials organised", "Structure between lessons", "Momentum that holds"],
    slotLabel: "Isometric platform screens bridging two lessons",
    src: "/why-bridgeway/slider/pilar3.png",
    icon: LuLaptop,
    overlayClass:
      "[background:linear-gradient(150deg,rgba(30,67,207,0.55)_0%,rgba(17,25,130,0.6)_55%,rgba(10,15,76,0.65)_100%)]",
  },
  {
    no: "04",
    title: (
      <>
        Progress you can{" "}
        <span className="bg-[linear-gradient(90deg,#8db1ff_0%,#d9e4fc_100%)] bg-clip-text text-transparent">
          trust
        </span>
      </>
    ),
    summary: "Better placement, clearer progression, structured checkpoints.",
    blurb:
      "No inflated claims. No vague promises. Just better placement, clearer progression, structured checkpoints, and a stronger sense of where the learner is and what comes next.",
    points: ["Better placement", "Clearer progression", "Structured checkpoints"],
    slotLabel: "Isometric ascending checkpoints with clear markers",
    src: "/why-bridgeway/slider/pilar4.png",
    icon: LuTrendingUp,
    overlayClass:
      "[background:radial-gradient(130%_130%_at_80%_10%,rgba(17,25,130,0.6)_0%,rgba(0,5,62,0.68)_100%)]",
  },
];

const N = SLIDES.length;

/** Staggered blur-in for slide content: base + per-element delay classes. */
const IN_BASE =
  "transition-[opacity,filter,transform] duration-700 ease-out motion-reduce:transition-none";
const inState = (isActive: boolean, delay: string) =>
  isActive
    ? `${IN_BASE} ${delay} translate-y-0 opacity-100 blur-0`
    : `${IN_BASE} delay-0 translate-y-6 opacity-0 blur-md`;

export function WbDifference() {
  const ref = useScrollReveal<HTMLElement>();
  const card = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [openFor, setOpenFor] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  // Pin the card; scrolling slides the WHOLE track one full slide at a time
  // (with dwell pauses), so every slide occupies the full carousel. Motion-ok
  // on any viewport. Reduced-motion: dots + swipe gestures, CSS transitions.
  useMotionMedia(ref, {
    motion: () => {
      const el = card.current;
      const track = trackRef.current;
      if (!el || !track) return;

      return pinnedTimeline({
        trigger: el,
        start: "center center",
        end: `+=${N * 460}`,
        scrub: 0.4,
        vars: {
          onUpdate: (self) => {
            const idx = gsap.utils.clamp(0, N - 1, Math.round(self.progress * (N - 1)));
            setActive((prev) => (prev === idx ? prev : idx));
          },
          onRefresh: (self) => {
            st.current = self;
          },
        },
        build: (tl) => {
          gsap.set(track, { filter: "blur(0px)" });
          // Dwell 0.5 between one-unit transitions. During each transition the
          // whole track motion-blurs up then resolves, so the hard seam between
          // slides reads as a soft sweep instead of two raw panels.
          for (let i = 1; i < N; i++) {
            const at = (i - 1) * 1.5 + 0.5;
            tl.to(track, { xPercent: -(100 / N) * i, ease: "none", duration: 1 }, at);
            tl.to(track, { filter: "blur(18px)", ease: "power1.in", duration: 0.5 }, at);
            tl.to(track, { filter: "blur(0px)", ease: "power1.out", duration: 0.5 }, at + 0.5);
          }
          tl.to({}, { duration: 0.5 });
        },
      });
    },
  });

  const goTo = (i: number) => {
    const clamped = gsap.utils.clamp(0, N - 1, i);
    const trigger = st.current;
    if (trigger) {
      const p = clamped / (N - 1);
      gsap.to(window, {
        scrollTo: trigger.start + p * (trigger.end - trigger.start),
        duration: 0.6,
        ease: "power2.inOut",
      });
    } else {
      setActive(clamped);
    }
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-white py-[clamp(80px,10vw,120px)] text-navy"
    >
      <PageRail>
        <WbSectionHead
          tagline="What makes the difference"
          title={
            <CaretScrub
              lead="Four things Bridgeway"
              once
              accent="gets right from the start."
              size="clamp(38px,7vw,84px)"
              style={{ lineHeight: 0.98, letterSpacing: "-0.03em" }}
            />
          }
          body={
            <CaretScrub
              as="p"
              lead="The strongest learning experience is not built on one feature. It is built on the way the whole system works together."
              once
              size={WB_SUBTITLE_SIZE}
              color="var(--color-navy)"
              style={WB_SUBTITLE_STYLE}
            />
          }
          cta={<WbCtaRow secondary="see-how" />}
        />
      </PageRail>

      {/* Showcase carousel — pinned when motion is ok; scroll slides the
         full-width track. This wrapper must stay transform-free (no
         data-reveal): a transformed ancestor becomes the containing block for
         ScrollTrigger's pinned fixed positioning and drags the card off-rail. */}
      <div className="mt-[clamp(56px,8vw,120px)]">
        <div
          ref={card}
          role="region"
          aria-roledescription="carousel"
          aria-label="Four things Bridgeway gets right"
          className="relative mx-auto h-[90svh] min-h-[560px] w-[90vw] overflow-hidden rounded-[16px] shadow-[2px_4px_16px_rgba(10,15,76,0.25)]"
          onPointerDown={(e) => {
            touchX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (touchX.current === null) return;
            const dx = e.clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 48) goTo(active + (dx < 0 ? 1 : -1));
          }}
        >
          {/* The track: N slides side by side, each exactly one card wide.
             GSAP owns its transform when motion is ok; reduced-motion uses a
             class-driven crossfade instead. */}
          <div
            ref={trackRef}
            className="flex h-full w-[400%] motion-reduce:relative motion-reduce:w-full"
          >
            {SLIDES.map((s, i) => {
              const Icon = s.icon;
              const isOpen = openFor === i;
              const isActive = i === active;
              const reducedState = isActive
                ? "motion-reduce:opacity-100"
                : "motion-reduce:pointer-events-none motion-reduce:opacity-0";
              return (
                <div
                  key={s.no}
                  aria-hidden={!isActive}
                  className={`wbd-slide relative h-full w-1/4 shrink-0 overflow-hidden motion-reduce:absolute motion-reduce:inset-0 motion-reduce:w-auto motion-reduce:transition-opacity motion-reduce:duration-500 ${reducedState}`}
                >
                  {/* Layer 1 — background image (placeholder until src lands).
                     Fill the slide: neutralise MediaSlot's default aspect-ratio
                     so the image covers the real card box, centered. */}
                  <MediaSlot
                    label={s.slotLabel}
                    src={s.src}
                    rounded={0}
                    className="!absolute !inset-0 !aspect-auto !h-full !w-full [&_img]:!object-center"
                  />

                  {/* Layer 2 — per-slide tint overlay (alpha: the image shows through). */}
                  <div className={`absolute inset-0 ${s.overlayClass}`} aria-hidden />

                  {/* Layer 3 — legibility scrim behind the copy. */}
                  <div
                    className="absolute inset-0 [background:radial-gradient(95%_95%_at_18%_85%,rgba(0,5,62,0.6)_0%,transparent_65%)]"
                    aria-hidden
                  />

                  {/* Watermark art only while the real image is missing. */}
                  {!s.src && (
                    <Icon
                      aria-hidden
                      className={`pointer-events-none absolute right-[4%] top-1/2 size-[clamp(180px,20vw,340px)] -translate-y-1/2 rotate-[-8deg] text-white/[0.14] ${inState(isActive, "delay-100")}`}
                    />
                  )}

                  {/* Content — staggered blur-in when the slide arrives. */}
                  <div className="relative flex h-full flex-col justify-between gap-6 p-[clamp(24px,4vw,64px)] pb-[clamp(72px,7vw,104px)]">
                    <span
                      className={`font-[family-name:var(--font-gotham)] text-[clamp(56px,9vw,120px)] font-bold leading-none text-white/35 ${inState(isActive, "delay-0")}`}
                    >
                      {s.no}
                    </span>

                    <div className="max-w-[640px]">
                      <h3
                        className={`font-[family-name:var(--font-gotham)] text-[clamp(32px,5vw,68px)] font-bold leading-[1.04] text-white [text-wrap:balance] ${inState(isActive, "delay-100")}`}
                      >
                        {s.title}
                      </h3>
                      <p
                        className={`mt-4 max-w-[52ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,18px)] leading-[1.55] text-white/85 ${inState(isActive, "delay-200")}`}
                      >
                        {s.summary}
                      </p>

                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`wbd-details-${s.no}`}
                        onClick={() => setOpenFor(isOpen ? null : i)}
                        className={`group mt-[clamp(16px,2vw,24px)] inline-flex items-center gap-2 font-[family-name:var(--font-inter)] text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 ease-out hover:text-white/65 ${inState(isActive, "delay-300")}`}
                      >
                        {isOpen ? "Show less" : "Learn more"}
                        <LuChevronDown
                          className={`size-4 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>

                      {/* Details on demand */}
                      <div
                        id={`wbd-details-${s.no}`}
                        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="mt-5 max-w-[56ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.35vw,16px)] leading-[1.55] text-white/75">
                            {s.blurb}
                          </p>
                          <ul className="mt-4 flex flex-col gap-2.5">
                            {s.points.map((p) => (
                              <li
                                key={p}
                                className="flex items-center gap-3 font-[family-name:var(--font-inter)] text-[clamp(13px,1.25vw,16px)] font-medium text-white/90"
                              >
                                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/15">
                                  <LuCheck className="size-3" aria-hidden />
                                </span>
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="absolute inset-x-0 bottom-[clamp(20px,3vw,36px)] flex justify-center gap-2.5"
            role="tablist"
            aria-label="Slides"
          >
            {SLIDES.map((s, i) => (
              <button
                key={s.no}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Slide ${s.no}`}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-7 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
