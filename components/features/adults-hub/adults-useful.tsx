"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { LuLightbulb, LuRocket, LuWaypoints, LuLayers, LuArrowRight } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { IconBadge } from "@/components/core/icon-badge";
import { BorderGlow } from "@/components/core/border-glow";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { SplitText, TITLE_SPLIT, SUB_SPLIT } from "@/components/core/split-text";
import {
  gsap,
  useScrollReveal,
  useMotionMedia,
  registerGsap,
  scrubDrift,
  M,
} from "@/lib/motion";

registerGsap();

// Client-only WebGL backdrop — code-split so ogl + shader stay out of the
// route's initial bundle; the navy radial beneath covers the load gap.
const Lightfall = dynamic(() => import("@/components/decor/lightfall"), { ssr: false });

type Use = {
  icon: React.ComponentType<{ size?: number; color?: string }>;
  title: string;
  body: string;
  /** Desktop-only extra drop for the staggered node layout (literal class). */
  offsetClass?: string;
};

const USES: Use[] = [
  {
    icon: LuLightbulb,
    title: "Work And Professional Growth",
    body: "Speak more clearly, participate more comfortably, and stop avoiding situations where English matters.",
  },
  {
    icon: LuRocket,
    title: "Travel And Everyday Independence",
    body: "Use English more naturally in real situations beyond your usual environment.",
    offsetClass: "min-[900px]:mt-[228px]",
  },
  {
    icon: LuWaypoints,
    title: "Social Confidence",
    body: "Ask, explain, respond, and keep a conversation going with less hesitation.",
  },
];

/** Frosted-glass BorderGlow preset for the node cards — the mock's glass:
   bright blue light pooling at the top edge, falling away to dark. */
const GLOW_FROSTED = {
  tone: "dark" as const,
  glowColor: "217 91 65",
  backgroundColor:
    "linear-gradient(180deg, rgba(125,150,255,0.30) 0%, rgba(64,86,190,0.14) 48%, rgba(18,28,92,0.12) 100%)",
  borderRadius: 24,
  glowRadius: 28,
  glowIntensity: 0.9,
  coneSpread: 28,
  animated: false,
  colors: ["#60a5fa", "#93c5fd", "#2563eb"],
  fillOpacity: 0.4,
};

/* Connector geometry (desktop): the svg layer spans from the hub's centre
   down to the centre card's badge line, stretched to the rail width
   (preserveAspectRatio none + non-scaling strokes). Card badge columns sit
   at 1/6, 3/6 and 5/6 of the grid width → x 200 / 600 / 1000 in the 1200
   viewBox. Vertical px are literal, matched to the mock (1:1 CSS px): side
   badges at hubCenter+167, centre badge at +395 (hub 104px + grid
   mt-[115px]; centre extra mt-[228px]). */
const CONNECTOR_PATHS = [
  "M600 8 L280 8 Q200 8 200 88 L200 167",
  "M600 8 L600 395",
  "M600 8 L920 8 Q1000 8 1000 88 L1000 167",
];

/**
 * "English that becomes more useful" — dark navy band rebuilt to the
 * connected-node design (canonical house pattern 5, mock 2026-07-16): a
 * glowing hub icon at the top, curved connector lines fanning down to three
 * frosted-glass cards, each topped by a circular gradient icon badge, the
 * centre card dropped lower. Header and closing statement keep their
 * scrub-linked in/out reveals; the diagram runs its own scrubbed timeline
 * (hub pops, connectors draw in, cards rise staggered — then everything
 * drifts out as the section leaves). The hub halo breathes on a slow loop
 * and every card carries the BorderGlow hover skin.
 *
 * The diagram timeline runs on every viewport; below 900px the connector
 * svg stays hidden (its geometry is 3-column) while hub + cards still
 * animate. Reduced-motion: static, content fully visible (resting state =
 * final state).
 */
export function AdultsUseful() {
  const section = useRef<HTMLElement>(null);
  const head = useScrollReveal<HTMLDivElement>({ mode: "inOut" });
  const diagram = useRef<HTMLDivElement>(null);
  const statement = useScrollReveal<HTMLDivElement>({ mode: "inOut" });

  useMotionMedia(section, {
    motion: () => {
      const wrap = diagram.current;
      if (!wrap) return;

      const hub = wrap.querySelector<HTMLElement>(".au-hub");
      const paths = gsap.utils.toArray<SVGPathElement>(".au-connectors path", wrap);
      const nodes = gsap.utils.toArray<HTMLElement>(".au-node", wrap);
      if (!hub || !nodes.length) return;

      // One scrubbed timeline, reveal.ts ranges: in 0–0.38, hold, out 0.62–1.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top 82%",
          end: "bottom 12%",
          scrub: M.scrub,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        hub,
        { autoAlpha: 0, scale: 0.55 },
        { autoAlpha: 1, scale: 1, ease: "none", duration: 0.1 },
        0,
      );
      if (paths.length) {
        tl.fromTo(
          paths,
          { drawSVG: "0% 0%" },
          { drawSVG: "0% 100%", ease: "none", duration: 0.18, stagger: 0.02 },
          0.08,
        );
      }
      tl.fromTo(
        nodes,
        { autoAlpha: 0, y: 56 },
        { autoAlpha: 1, y: 0, ease: "none", duration: 0.14, stagger: 0.05 },
        0.14,
      );

      // Leave: the whole diagram drifts up and fades as the section exits.
      tl.to(
        [hub, ...nodes],
        { autoAlpha: 0, y: -M.distSm, ease: "none", duration: 0.3, stagger: 0.02 },
        0.66,
      );
      if (paths.length) {
        tl.to(paths, { autoAlpha: 0, ease: "none", duration: 0.25 }, 0.68);
      }

      // Hub halo breathes on its own slow loop.
      const halo = wrap.querySelector<HTMLElement>(".au-hub-halo");
      const pulse = halo
        ? gsap.to(halo, {
            scale: 1.28,
            autoAlpha: 0.5,
            duration: 2.8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          })
        : null;

      // Card parallax — each face drifts at its own rate through the transit.
      // Targets .au-par so it never fights the timeline's .au-node transforms.
      const PAR_DRIFT = [30, -22, 26];
      const pars = gsap.utils
        .toArray<HTMLElement>(".au-par", wrap)
        .map((el, i) =>
          scrubDrift(el, {
            from: { y: PAR_DRIFT[i] ?? 0 },
            to: { y: -(PAR_DRIFT[i] ?? 0) },
            trigger: wrap,
          }),
        );

      return () => {
        pars.forEach((fn) => fn());
        pulse?.kill();
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
  });

  return (
    <section
      ref={section}
      className="relative overflow-hidden rounded-[var(--radius-section)] py-[clamp(80px,10vw,140px)] text-white [background:radial-gradient(90%_55%_at_50%_36%,#0d1656_0%,#070d3d_48%,#04082c_100%)]"
    >
      {/* Lightfall backdrop under a blue overlay — the falling streaks read
         as the mock's banded light field; the overlay keeps the diagram
         legible. Center beam glows behind the hub column. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 motion-reduce:hidden">
          <Lightfall
            colors={["#a6c8ff", "#3b82f6", "#d9e4fc"]}
            backgroundColor="#1e43cf"
            speed={0.3}
            streakCount={1}
            streakWidth={1}
            streakLength={1.1}
            glow={0.7}
            density={0.45}
            twinkle={0.5}
            zoom={3}
            backgroundGlow={0.35}
            mouseInteraction={false}
            mixBlendMode="screen"
          />
        </div>
        <div className="absolute inset-0 [background:linear-gradient(180deg,rgba(10,18,64,0.45)_0%,rgba(7,13,61,0.55)_55%,rgba(4,8,44,0.7)_100%)]" />
        <div className="absolute left-1/2 top-[42%] aspect-square w-[min(52vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full [background:radial-gradient(closest-side,rgba(125,160,255,0.18)_0%,transparent_70%)]" />
      </div>

      <PageRail>
        {/* Header — scrub-linked reveal in/out */}
        <div ref={head} className="relative mx-auto flex max-w-[920px] flex-col items-center text-center">
          <h2 className="font-[family-name:var(--font-gotham)] text-[clamp(32px,4.8vw,60px)] font-bold leading-[1.12] tracking-[-0.02em]">
            <SplitText
              {...TITLE_SPLIT}
              tag="span"
              text="English that becomes more"
              className="block bg-[linear-gradient(180deg,#ffffff_0%,#e6e9f8_100%)] bg-clip-text text-transparent"
            />
            <span className="flex flex-wrap justify-center gap-x-[0.26em]">
              <SplitText {...TITLE_SPLIT} tag="span" text="useful" className="text-[#3b82f6]" />
              <SplitText
                {...TITLE_SPLIT}
                tag="span"
                text="in work, travel, and"
                className="bg-[linear-gradient(180deg,#e6e9f8_0%,#c9cfeb_100%)] bg-clip-text text-transparent"
              />
            </span>
            <SplitText
              {...TITLE_SPLIT}
              tag="span"
              text="everyday life"
              className="block bg-[linear-gradient(180deg,#c9cfeb_0%,#99a1cb_100%)] bg-clip-text text-transparent"
            />
          </h2>

          <SplitText
            {...SUB_SPLIT}
            tag="p"
            text="Adults rarely study English for abstract reasons. They want it to do something real."
            className="mt-[clamp(18px,2.2vw,26px)] max-w-[460px] font-[family-name:var(--font-inter)] text-[clamp(14px,1.25vw,16px)] leading-[1.6] text-[#b7bfe2]"
          />

          <div data-reveal className="mt-[clamp(24px,3vw,34px)] flex flex-wrap justify-center gap-3.5">
            <Button variant="primary" icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}>
              Get started
            </Button>
            <Button
              variant="ghost"
              dark
              href={LEVEL_TEST_HREF}
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Test your level
            </Button>
          </div>
        </div>

        {/* Connected-node diagram — glowing hub + connectors + frosted cards */}
        <div ref={diagram} className="relative mt-[clamp(56px,8vw,110px)]">
          {/* Hub */}
          <div className="au-hub relative z-[2] mx-auto grid h-[104px] w-[104px] place-items-center">
            <span
              aria-hidden
              className="au-hub-halo absolute inset-[-30px] rounded-full [background:radial-gradient(closest-side,rgba(59,130,246,0.35)_0%,rgba(59,130,246,0.12)_55%,transparent_75%)]"
            />
            <span
              aria-hidden
              className="absolute inset-[-16px] rounded-full border border-white/10"
            />
            <IconBadge icon={LuLayers} size={104} tone="blue" />
          </div>

          {/* Connectors — desktop only; stretch to the rail, strokes stay 1.5px */}
          <svg
            aria-hidden
            viewBox="0 0 1200 395"
            preserveAspectRatio="none"
            fill="none"
            className="au-connectors pointer-events-none absolute inset-x-0 top-[52px] hidden h-[395px] w-full min-[900px]:block"
          >
            {CONNECTOR_PATHS.map((d) => (
              <path
                key={d}
                d={d}
                stroke="rgba(125,160,255,0.5)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* Node cards */}
          {/* items-start: cards hug their content (mock heights vary per card) */}
          <div className="relative z-[1] mt-12 grid grid-cols-1 items-start gap-14 min-[900px]:mt-[115px] min-[900px]:grid-cols-3 min-[900px]:gap-11">
            {USES.map((u) => (
              <div key={u.title} className={`au-node relative ${u.offsetClass ?? ""}`}>
                {/* Parallax face — scrubDrift owns this wrapper's y so it never
                   fights the diagram timeline's transforms on .au-node. The
                   glow shadow lives here too (BorderGlow's dark tone owns its
                   own inline boxShadow, so a class on it would be overridden). */}
                <div className="au-par relative rounded-[24px] shadow-[0_36px_90px_-42px_rgba(59,130,246,0.5)] min-[900px]:will-change-transform">
                  {/* Blurred light pool behind the card — painted before
                     BorderGlow so the glass's backdrop-filter samples it too */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[115%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(125,160,255,0.4)_0%,rgba(37,99,235,0.14)_55%,transparent_78%)] blur-2xl"
                  />
                  {/* Badge rides the card's top edge (outside BorderGlow so its
                     overflow never clips it) */}
                  <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
                    <IconBadge icon={u.icon} size={72} tone="blue" />
                  </span>
                  {/* backdrop-blur must sit on BorderGlow's ROOT: its `isolate`
                     forms a backdrop root, so a blur on any inner element can
                     only sample BorderGlow's own layers — never the canvas. */}
                  <BorderGlow {...GLOW_FROSTED} className="backdrop-blur-lg">
                    <div className="flex flex-col items-center justify-center gap-4 rounded-[23px] px-[clamp(22px,2vw,32px)] py-[clamp(32px,3vw,44px)] text-center min-[900px]:min-h-[300px]">
                      <h3 className="font-[family-name:var(--font-gotham)] text-[clamp(20px,1.8vw,26px)] font-semibold leading-[1.2] text-white">
                        {u.title}
                      </h3>
                      <p className="max-w-[340px] font-[family-name:var(--font-inter)] text-[clamp(13.5px,1.15vw,15px)] leading-[1.6] text-[#b7bfe2]">
                        {u.body}
                      </p>
                    </div>
                  </BorderGlow>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing statement — lines scrub in/out */}
        <div
          ref={statement}
          className="relative z-10 mx-auto flex max-w-[880px] flex-col items-center pt-[clamp(130px,18vw,260px)] pb-[clamp(40px,6vw,90px)] text-center"
        >
          {[
            { text: "Adults do not need more theory", colorClass: "text-[#f0f3ff]" },
            { text: "around English. They need more", colorClass: "text-[#c3c9e8]" },
            { text: "capability inside it.", colorClass: "text-[#8b93bb]" },
          ].map((line) => (
            <SplitText
              {...TITLE_SPLIT}
              key={line.text}
              tag="p"
              text={line.text}
              className={`font-[family-name:var(--font-gotham)] text-[clamp(28px,4.2vw,52px)] font-bold leading-[1.3] tracking-[-0.02em] ${line.colorClass}`}
            />
          ))}
        </div>
      </PageRail>
    </section>
  );
}
