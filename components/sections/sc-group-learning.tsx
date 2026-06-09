"use client";

import {
  memo,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import {
  LuUsers,
  LuVideo,
  LuCalendarRange,
  LuFlag,
  LuMic,
  LuClock,
  LuUserCheck,
  LuRoute,
  LuSparkles,
  LuLayers,
  LuArrowUpRight,
} from "react-icons/lu";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { IconBadge } from "@/components/patterns/icon-badge";
import { Button } from "@/components/ui/button";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

const DESKTOP_MQ = "(min-width: 1280px)";

const SECTION_BG =
  "bg-[linear-gradient(180deg,#0a0f4c_0%,#060d3a_48%,#00053e_100%)]";

const GLASS =
  "rounded-[var(--radius-card)] border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.07)] backdrop-blur-[16px] backdrop-saturate-[1.35] shadow-[0_18px_50px_-24px_rgba(0,0,0,0.35)]";

const FEATURES: { label: string; icon: IconType }[] = [
  { label: "Groups of 5–8 peers", icon: LuUsers },
  { label: "3 Live online classes / week", icon: LuVideo },
  { label: "Focused 8-week cycles", icon: LuCalendarRange },
];

const POINTS: { title: string; body: string; icon: IconType }[] = [
  {
    title: "Protected Momentum",
    body: "An 8-week cycle gives you a clear finish line instead of an endless obligation.",
    icon: LuFlag,
  },
  {
    title: "Active Volume",
    body: "Regular live sessions provide the real-time speaking practice solo study can't match.",
    icon: LuMic,
  },
  {
    title: "Respects Your Time",
    body: "3 classes a week keep your skills sharp without causing scheduling chaos.",
    icon: LuClock,
  },
  {
    title: "Built-In Accountability",
    body: "Small, level-matched groups keep the pace alive when life gets busy.",
    icon: LuUserCheck,
  },
];

const WEEK_BARS = [
  { label: "Mon", h: 72 },
  { label: "Wed", h: 100, peak: true },
  { label: "Fri", h: 68 },
] as const;

function OrbitDiagram() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const ring = root.current?.querySelector(".gl-orbit-ring");
      if (!ring) return;

      gsap.to(ring, {
        rotation: 360,
        duration: 28,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });

      gsap.to(root.current?.querySelectorAll(".gl-orbit-node") ?? [], {
        y: -6,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.35,
      });
    },
    { scope: root },
  );

  /* Precomputed positions — avoids sin/cos float drift between SSR and client */
  const nodes = [
    { icon: LuUsers, label: "5–8", left: "50%", top: "8%" },
    { icon: LuVideo, label: "3×", left: "86.373%", top: "71%" },
    { icon: LuCalendarRange, label: "8w", left: "13.627%", top: "71%" },
  ];

  return (
    <div
      ref={root}
      className="relative mx-auto flex aspect-square w-full max-w-[220px] items-center justify-center"
      aria-hidden
    >
      <div className="absolute inset-[8%] rounded-full border border-[rgba(96,165,250,0.22)] bg-[radial-gradient(circle,rgba(37,99,235,0.18)_0%,transparent_70%)]" />
      <div className="gl-orbit-ring absolute inset-[14%] rounded-full border border-dashed border-[rgba(147,197,253,0.35)]" />
      <div className="relative z-[1] grid size-16 place-items-center rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(37,99,235,0.35)] shadow-[0_0_40px_rgba(37,99,235,0.35)]">
        <LuLayers size={28} className="text-white" />
      </div>
      {nodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            className="gl-orbit-node absolute z-[2] flex flex-col items-center gap-1"
            style={{ left: node.left, top: node.top, transform: "translate(-50%, -50%)" }}
          >
            <span className="grid size-11 place-items-center rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.1)] backdrop-blur-sm">
              <Icon size={18} className="text-[#b4c4ff]" />
            </span>
            <span className="font-[family-name:var(--font-gotham)] text-[10px] font-bold text-[#9aa0d8]">
              {node.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function WeekPulseChart() {
  return (
    <div className="rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] p-4">
      <p className="font-[family-name:var(--font-inter)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9aa0d8]">
        Weekly rhythm
      </p>
      <div className="mt-4 flex h-[88px] items-end justify-between gap-2">
        {WEEK_BARS.map((bar) => (
          <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
            <div
              className={`gl-week-bar w-full rounded-t-[6px] ${"peak" in bar && bar.peak ? "bg-primary shadow-[0_0_18px_rgba(37,99,235,0.45)]" : "bg-[rgba(147,197,253,0.45)]"}`}
              style={{ height: `${bar.h}%` }}
            />
            <span className="font-[family-name:var(--font-inter)] text-[10px] text-[#7b82b8]">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PathIllustration() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        root.current?.querySelectorAll(".gl-path-dot") ?? [],
        { scale: 0.6, opacity: 0.4 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.6)",
          repeat: -1,
          yoyo: true,
          repeatDelay: 1.2,
        },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative flex h-full min-h-[180px] items-center justify-center" aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 120" preserveAspectRatio="none">
        <path
          d="M 10 90 Q 60 20, 110 55 T 190 35"
          fill="none"
          stroke="rgba(147,197,253,0.35)"
          strokeWidth="2"
          strokeDasharray="6 8"
        />
      </svg>
      {[
        { x: "12%", y: "72%", label: "Start" },
        { x: "48%", y: "38%", label: "Practice" },
        { x: "82%", y: "28%", label: "Fluency" },
      ].map((dot) => (
        <div
          key={dot.label}
          className="gl-path-dot absolute flex flex-col items-center gap-1"
          style={{ left: dot.x, top: dot.y, transform: "translate(-50%, -50%)" }}
        >
          <span className="size-3 rounded-full bg-primary shadow-[0_0_12px_rgba(37,99,235,0.7)]" />
          <span className="font-[family-name:var(--font-inter)] text-[9px] uppercase tracking-[0.12em] text-[#7b82b8]">
            {dot.label}
          </span>
        </div>
      ))}
      <span className="absolute right-[6%] top-[18%] grid size-12 place-items-center rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(37,99,235,0.3)]">
        <LuArrowUpRight size={22} className="text-white" />
      </span>
    </div>
  );
}

function useDesktopLayout() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

function Watermark({ children }: { children: string }) {
  return (
    <p
      className="pointer-events-none absolute bottom-6 left-6 z-0 font-[family-name:var(--font-gotham)] text-[clamp(2.5rem,8vw,5.5rem)] font-black uppercase leading-none tracking-[-0.04em] text-white opacity-[0.08] transition-opacity duration-500 group-hover:opacity-[0.22] xl:bottom-12 xl:left-12"
      aria-hidden
    >
      {children}
    </p>
  );
}

const PanelCard = memo(function PanelCard({
  index,
  label,
  watermark,
  accentIcon: AccentIcon,
  children,
}: {
  index: string;
  label: string;
  watermark: string;
  accentIcon?: IconType;
  children: ReactNode;
}) {
  return (
    <article className="group relative w-full shrink-0 xl:mx-6 xl:w-[45vw] xl:aspect-[4/3]">
      <div className="relative flex h-full min-h-[min(72vw,420px)] w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[rgba(197,200,236,0.18)] bg-[linear-gradient(160deg,rgba(13,22,90,0.95)_0%,rgba(0,5,62,0.98)_100%)] shadow-[var(--shadow-card)] transition-colors duration-700 group-hover:border-[rgba(197,200,236,0.32)] xl:min-h-0">
        <div className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(80%_60%_at_20%_0%,rgba(37,99,235,0.24)_0%,transparent_68%)]" aria-hidden />
        <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(180deg,transparent_40%,rgba(0,5,62,0.88)_100%)]" aria-hidden />
        {AccentIcon && (
          <div
            className="pointer-events-none absolute -right-6 -top-6 opacity-[0.07] transition-opacity duration-700 group-hover:opacity-[0.12]"
            aria-hidden
          >
            <AccentIcon size={160} className="text-white" />
          </div>
        )}

        <div className="relative z-[1] flex h-full flex-col justify-between p-6 xl:p-12">
          <div className="flex items-start justify-between gap-4">
            <span className="font-[family-name:var(--font-inter)] text-[11px] font-medium uppercase tracking-[0.2em] text-[#9aa0d8]">
              {index}
            </span>
            <span className="font-[family-name:var(--font-inter)] text-[11px] font-medium uppercase tracking-[0.16em] text-[#7b82b8]">
              {label}
            </span>
          </div>

          <div className="relative z-[2] mt-6 flex flex-1 flex-col justify-center">{children}</div>
        </div>

        <Watermark>{watermark}</Watermark>
      </div>
    </article>
  );
});

function IntroColumn({
  titlePlay,
  titleImmediate = false,
}: {
  titlePlay: boolean;
  titleImmediate?: boolean;
}) {
  return (
    <div className="flex w-[60vw] shrink-0 flex-col justify-center xl:w-[40vw]">
      <div className="flex flex-col gap-5">
        <HedCursorEntry
          lead="Built for"
          accent="adult reality."
          size="clamp(32px, 4.5vw, 52px)"
          align="left"
          tone="dark"
          immediate={titleImmediate}
          play={titleImmediate ? undefined : titlePlay}
        />

        <p className="max-w-[36ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.35vw,16px)] font-normal leading-[1.68] text-[#aab2e0]">
          Group learning isn&apos;t the &quot;cheaper option.&quot; Designed well, it is
          the most practical path to fluency for busy adults.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button variant="primary" dark className="min-w-[148px]">
            Enroll Now
          </Button>
          <Button variant="ghost" dark>
            Take Free Level Test
          </Button>
        </div>
      </div>
    </div>
  );
}

/**
 * Kintaro Projects clone — tall section + sticky viewport + scroll-scrubbed track.
 * @see /var/www/kintarowwwards/components/sections/projects.tsx
 *
 * Critical: section must NOT use overflow-hidden (breaks position:sticky).
 */
function getStackGap(section: HTMLElement) {
  const stack = section.closest(".page-stack");
  if (!stack) return 16;
  const styles = getComputedStyle(stack);
  return parseFloat(styles.gap) || parseFloat(styles.paddingTop) || 16;
}

function getSectionRadius(section: HTMLElement) {
  const probe = document.createElement("div");
  probe.className =
    "pointer-events-none absolute h-0 w-0 overflow-hidden rounded-[var(--radius-section)]";
  section.appendChild(probe);
  const radius = parseFloat(getComputedStyle(probe).borderTopLeftRadius) || 40;
  probe.remove();
  return radius;
}

export function ScGroupLearning() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRangeRef = useRef(0);
  const isDesktop = useDesktopLayout();

  const [measurements, setMeasurements] = useState({
    scrollRange: 0,
    dynamicHeight: "auto" as string,
  });
  const [titlePlay, setTitlePlay] = useState(false);

  /* ── Measure horizontal runway (mirrors kintaro projects.tsx L24–59) ── */
  useLayoutEffect(() => {
    if (!isDesktop) {
      scrollRangeRef.current = 0;
      setMeasurements({ scrollRange: 0, dynamicHeight: "auto" });
      return;
    }

    const updateMeasurements = () => {
      const track = trackRef.current;
      if (!track) return;

      const totalWidth = track.scrollWidth;
      const viewportW = window.innerWidth;
      const range = totalWidth - viewportW;
      const safeRange = range > 0 ? range : 0;

      scrollRangeRef.current = safeRange;
      setMeasurements({
        scrollRange: safeRange,
        dynamicHeight: `${safeRange + window.innerHeight}px`,
      });
    };

    updateMeasurements();

    const timeout = window.setTimeout(updateMeasurements, 100);
    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(updateMeasurements);
    });

    if (trackRef.current) resizeObserver.observe(trackRef.current);
    window.addEventListener("resize", updateMeasurements);

    return () => {
      window.clearTimeout(timeout);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateMeasurements);
    };
  }, [isDesktop]);

  useEffect(() => {
    if (isDesktop && measurements.scrollRange >= 0) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [isDesktop, measurements.scrollRange, measurements.dynamicHeight]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const introSt = ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        once: true,
        onEnter: () => setTitlePlay(true),
      });
      if (introSt.isActive) setTitlePlay(true);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        setTitlePlay(true);
      }

      const expandTriggers: ScrollTrigger[] = [];
      let horizontalSt: ScrollTrigger | null = null;

      if (isDesktop && viewportRef.current && !reduceMotion) {
        const viewport = viewportRef.current;
        const initialRadius = getSectionRadius(section);

        const bleed = () => Math.max(0, (window.innerWidth - section.offsetWidth) * 0.5);

        let enterProgress = 0;
        let exitProgress = 1;

        const applyExpand = (progress: number) => {
          const parentW = section.offsetWidth;
          const vw = window.innerWidth;

          gsap.set(viewport, {
            width: parentW + progress * (vw - parentW),
            marginLeft: -progress * bleed(),
            marginTop: 0,
            borderRadius: (1 - progress) * initialRadius,
          });
        };

        const syncExpand = () => {
          applyExpand(Math.min(enterProgress, exitProgress));
        };

        applyExpand(0);

        /* Expand on enter — top bottom → top top */
        expandTriggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: "top bottom",
            end: "top top",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate(self) {
              enterProgress = self.progress;
              syncExpand();
            },
          }),
        );

        /* Collapse on exit — bottom bottom → bottom top */
        expandTriggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: "bottom bottom",
            end: "bottom top",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate(self) {
              exitProgress = 1 - self.progress;
              syncExpand();
            },
          }),
        );
      }

      if (isDesktop && trackRef.current && !reduceMotion) {
        const track = trackRef.current;

        gsap.set(track, { x: 0, force3D: true });

        const xTo = gsap.quickTo(track, "x", {
          duration: 0.45,
          ease: "power3.out",
        });

        const getRange = () =>
          scrollRangeRef.current > 0
            ? scrollRangeRef.current
            : Math.max(0, track.scrollWidth - window.innerWidth);

        horizontalSt = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate(self) {
            xTo(-self.progress * getRange());
          },
        });
      }

      if (isDesktop && viewportRef.current && reduceMotion) {
        const viewport = viewportRef.current;
        const parentW = section.offsetWidth;
        const vw = window.innerWidth;
        const bleed = Math.max(0, (vw - parentW) * 0.5);
        gsap.set(viewport, {
          width: vw,
          marginLeft: -bleed,
          borderRadius: 0,
        });
      }

      return () => {
        introSt.kill();
        expandTriggers.forEach((st) => st.kill());
        horizontalSt?.kill();
        if (viewportRef.current) {
          gsap.set(viewportRef.current, { clearProps: "width,marginLeft,marginTop,borderRadius" });
        }
      };
    },
    { dependencies: [isDesktop, measurements.scrollRange], scope: sectionRef },
  );

  const panelCards = (
    <>
      <PanelCard
        index="02"
        label="The system"
        watermark="3-PART SYSTEM"
        accentIcon={LuLayers}
      >
        <div className={`${GLASS} grid gap-6 p-6 xl:grid-cols-[1fr_0.85fr] xl:items-center xl:p-8`}>
          <div>
            <div className="mb-5 flex items-center gap-3">
              <IconBadge icon={LuLayers} size={48} tone="navy" />
              <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(22px,2.4vw,30px)] font-bold tracking-[-0.02em] text-white">
                The 3-Part System
              </h3>
            </div>
            <ul className="flex flex-col gap-3">
              {FEATURES.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.08)] px-4 py-2.5 font-[family-name:var(--font-inter)] text-[clamp(13px,1.2vw,15px)] text-[#e8ebff] transition-colors duration-300 group-hover:border-[rgba(147,197,253,0.35)]"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[rgba(37,99,235,0.22)]">
                    <Icon size={15} className="text-[#b4c4ff]" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-5 hidden sm:block">
              <WeekPulseChart />
            </div>
          </div>
          <OrbitDiagram />
        </div>
      </PanelCard>

      <PanelCard
        index="03"
        label="Why it works"
        watermark="WHY IT WORKS"
        accentIcon={LuSparkles}
      >
        <div className={`${GLASS} p-6 xl:p-8`}>
          <div className="mb-5 flex items-center gap-3">
            <IconBadge icon={LuSparkles} size={48} tone="navy" />
            <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(22px,2.4vw,30px)] font-bold tracking-[-0.02em] text-white">
              Why It Works
            </h3>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <li
                  key={point.title}
                  className="group/point rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] p-3.5 transition-colors duration-300 hover:border-[rgba(147,197,253,0.3)] hover:bg-[rgba(255,255,255,0.08)]"
                >
                  <div className="flex items-start gap-3">
                    <IconBadge icon={Icon} size={36} tone="navy" />
                    <div>
                      <p className="font-[family-name:var(--font-gotham)] text-[13px] font-bold text-white">
                        {point.title}
                      </p>
                      <p className="mt-1.5 font-[family-name:var(--font-inter)] text-[12px] leading-[1.55] text-[#aab2e0]">
                        {point.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </PanelCard>

      <PanelCard
        index="04"
        label="Next step"
        watermark="ENROLL"
        accentIcon={LuRoute}
      >
        <div className={`${GLASS} grid gap-6 p-6 xl:grid-cols-[1fr_0.75fr] xl:items-center xl:p-8`}>
          <div>
            <div className="mb-4 flex items-center gap-3">
              <IconBadge icon={LuRoute} size={48} tone="navy" />
            </div>
            <p className="max-w-[34ch] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,18px)] leading-[1.62] text-[#d5daf5]">
              You don&apos;t need more content. You need a better system around the
              effort you are already willing to make.
            </p>
          </div>
          <PathIllustration />
        </div>
      </PanelCard>

      <div className="flex h-[70vh] w-[40vw] shrink-0 flex-col items-center justify-center">
        <span className="font-[family-name:var(--font-gotham)] text-[clamp(3rem,10vw,7rem)] font-black uppercase tracking-[-0.05em] text-[rgba(255,255,255,0.1)]">
          Go
        </span>
      </div>
    </>
  );

  return (
    <section
      id="group-learning"
      ref={sectionRef}
      data-slot="group-learning"
      className={`relative w-full rounded-[var(--radius-section)] py-16 md:py-24 xl:py-0 mb-[clamp(10px,1.5vw,16px)] ${SECTION_BG} text-white`}
      style={{ height: isDesktop ? measurements.dynamicHeight : undefined }}
    >
      <div
        ref={viewportRef}
        className={
          isDesktop
            ? `gl-viewport sticky top-0 z-[2] flex h-screen min-h-screen w-full items-center overflow-hidden ${SECTION_BG}`
            : "relative flex w-full flex-col"
        }
      >
        {!isDesktop ? (
          <>
            <div className="mb-10 flex flex-col gap-4 px-[clamp(20px,4vw,48px)]">
              <IntroColumn titlePlay={titlePlay} titleImmediate={isDesktop} />
            </div>
            <div className="flex w-full flex-col gap-8 px-[clamp(20px,4vw,48px)]">
              {panelCards}
            </div>
          </>
        ) : (
          <div
            ref={trackRef}
            className="gl-track flex w-max items-center px-[clamp(20px,4vw,48px)] will-change-transform"
          >
            <IntroColumn titlePlay={titlePlay} titleImmediate={isDesktop} />
            {panelCards}
          </div>
        )}
      </div>
    </section>
  );
}
