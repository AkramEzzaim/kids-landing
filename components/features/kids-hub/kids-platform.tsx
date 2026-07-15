"use client";

import Image from "next/image";
import { useRef, type ComponentType } from "react";
import {
  LuEye,
  LuLink2,
  LuSparkles,
} from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { KidsPlatformBackdrop } from "@/components/features/kids-shared/kids-platform-backdrop";
import {
  MissionBadge,
  KidsStarShineStyles,
  OrbitRing,
  SpaceStarfield,
  SparkleDoodle,
} from "@/components/features/kids-shared/kids-space-decor";
import {
  registerGsap,
  gsap,
  ScrollTrigger,
  useGSAP,
  useMotionMedia,
  scrubDrift,
  M,
  MQ,
} from "@/lib/motion";

registerGsap();

const FLIGHT_PATH_ENABLED = true;
const ASTRONAUT_SRC = "/small-astronaut.png";
const PLANET_SRC = "/kids/illustrations/planet.png";
const PLANET_W = 800;
const PLANET_H = 532;

const CARD_REST_ROT = [-2.5, 2, -1.5] as const;
const CARD_START_ROT = [-11, 9, -9] as const;

const GAINS: {
  label: string;
  detail: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  accent: string;
  iconAccent: string;
}[] = [
  {
    label: "Visibility",
    detail: "See the structure and where it's heading. Every unit, every milestone, mapped out.",
    icon: LuEye,
    accent: "border-[#93c5fd]/40",
    iconAccent: "text-[#bfdbfe]",
  },
  {
    label: "Continuity",
    detail: "Connected lesson to lesson, not fragmented. Progress that builds instead of resets.",
    icon: LuLink2,
    accent: "border-[#60a5fa]/40",
    iconAccent: "text-[#93c5fd]",
  },
  {
    label: "Less friction",
    detail: "Materials, access, and next steps easy to follow. No hunting, no guesswork.",
    icon: LuSparkles,
    accent: "border-[#3b82f6]/45",
    iconAccent: "text-[#dbeafe]",
  },
];

/** Snap SVG coords so SSR and client hydration match (trig differs slightly across runtimes). */
function snapCoord(n: number) {
  return Number(n.toFixed(2));
}

const HUD_TICKS = Array.from({ length: 36 }, (_, i) => {
  const deg = i * 10;
  const rad = (deg * Math.PI) / 180;
  const major = deg % 90 === 0;
  const r0 = major ? 188 : 192;
  const r1 = 198;
  return {
    deg,
    major,
    x0: snapCoord(220 + r0 * Math.cos(rad)),
    y0: snapCoord(220 + r0 * Math.sin(rad)),
    x1: snapCoord(220 + r1 * Math.cos(rad)),
    y1: snapCoord(220 + r1 * Math.sin(rad)),
  };
});

function ViewportHud() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      viewBox="0 0 440 440"
      fill="none"
      aria-hidden
    >
      <circle
        cx="220"
        cy="220"
        r="198"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1"
        strokeDasharray="3 7"
      />
      <circle cx="220" cy="220" r="168" stroke="rgba(147,197,253,0.22)" strokeWidth="1.5" />
      {HUD_TICKS.map(({ deg, major, x0, y0, x1, y1 }) => (
        <line
          key={deg}
          x1={x0}
          y1={y0}
          x2={x1}
          y2={y1}
          stroke={major ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.28)"}
          strokeWidth={major ? 2 : 1}
        />
      ))}
      <line x1="220" y1="48" x2="220" y2="88" stroke="rgba(147,197,253,0.5)" strokeWidth="1.5" />
      <line x1="220" y1="352" x2="220" y2="392" stroke="rgba(147,197,253,0.5)" strokeWidth="1.5" />
      <line x1="48" y1="220" x2="88" y2="220" stroke="rgba(147,197,253,0.5)" strokeWidth="1.5" />
      <line x1="352" y1="220" x2="392" y2="220" stroke="rgba(147,197,253,0.5)" strokeWidth="1.5" />
      <circle cx="220" cy="220" r="4" fill="rgba(147,197,253,0.85)" />
      <circle cx="220" cy="220" r="10" stroke="rgba(147,197,253,0.35)" strokeWidth="1" />
    </svg>
  );
}

function PlayfulGainCard({
  label,
  detail,
  index,
  icon: Icon,
  accent,
  iconAccent,
}: {
  label: string;
  detail: string;
  index: number;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  accent: string;
  iconAccent: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const num = String(index + 1).padStart(2, "0");

  useGSAP(
    () => {
      const root = rootRef.current;
      const tilt = tiltRef.current;
      if (!root || !tilt) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {});

      // Kept bespoke (not hoverTilt): asymmetric per-axis rotation (Y 10 vs
      // X 8), pointer listeners on the card root while tweens target the
      // inner tilt layer (hoverTilt binds both to one element),
      // transformPerspective 700 (hoverTilt hardcodes 800), and lift driven
      // on move with no scale. Width-independent motion-only query, so the
      // raw matchMedia scaffold stays (useMotionMedia's desktop branch is
      // width-gated).
      mm.add(MQ.motionOk, () => {
        const rotYTo = gsap.quickTo(tilt, "rotationY", { duration: 0.55, ease: M.easeOut });
        const rotXTo = gsap.quickTo(tilt, "rotationX", { duration: 0.55, ease: M.easeOut });
        const liftTo = gsap.quickTo(tilt, "y", { duration: 0.55, ease: M.easeOut });

        gsap.set(tilt, { transformPerspective: 700, transformStyle: "preserve-3d" });

        const onMove = (e: PointerEvent) => {
          const r = root.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
          rotYTo(nx * 10);
          rotXTo(-ny * 8);
          liftTo(-6);
        };

        const onLeave = () => {
          rotXTo(0);
          rotYTo(0);
          liftTo(0);
        };

        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerleave", onLeave);

        return () => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <li data-kp-gain className="list-none transition-transform duration-300 hover:scale-[1.03]">
      <article
        ref={rootRef}
        tabIndex={0}
        className={`kp-gain-card group relative overflow-hidden rounded-[clamp(20px,2.4vw,26px)] border bg-[rgba(255,255,255,0.07)] shadow-[0_16px_48px_-20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.14)] outline-none backdrop-blur-xl transition-[border-color,box-shadow,background] duration-300 hover:border-white/30 hover:bg-[rgba(255,255,255,0.11)] hover:shadow-[0_20px_56px_-18px_rgba(8,24,68,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] focus-visible:ring-2 focus-visible:ring-[#93c5fd]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f2d6e] ${accent}`}
      >
        <div
          ref={tiltRef}
          data-kp-gain-card
          className="relative flex h-full min-h-[clamp(168px,22vw,200px)] flex-col px-[clamp(18px,2.2vw,24px)] py-[clamp(20px,2.4vw,26px)] will-change-transform [transform-style:preserve-3d]"
        >
          <span
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.22)_0%,transparent_68%)] blur-2xl transition-transform duration-500 group-hover:scale-110"
            aria-hidden
          />

          <span className="absolute right-3 top-3 grid size-7 place-items-center rounded-full border border-white/25 bg-white/10 font-[family-name:var(--font-inter)] text-[11px] font-bold text-white/90 shadow-[0_4px_12px_rgba(8,24,68,0.35)] backdrop-blur-sm">
            {num}
          </span>

          <span
            className={`relative z-[1] grid size-[clamp(44px,5vw,52px)] place-items-center rounded-[clamp(14px,1.6vw,18px)] border border-white/20 bg-white/10 ${iconAccent} shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-sm`}
            aria-hidden
          >
            <Icon className="size-[clamp(20px,2.2vw,24px)]" strokeWidth={2.2} />
          </span>

          <h3 className="relative z-[1] mt-[clamp(14px,1.6vw,18px)] m-0 bg-transparent font-[family-name:var(--font-gotham)] text-[clamp(15px,1.5vw,17px)] font-bold leading-snug tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgba(8,24,68,0.45)]">
            {label}
          </h3>

          <p className="relative z-[1] mt-2 m-0 flex-1 font-[family-name:var(--font-inter)] text-[clamp(12px,1.25vw,14px)] leading-[1.6] text-[#dbeafe]/85">
            {detail}
          </p>

          <SparkleDoodle className="pointer-events-none absolute bottom-3 right-3 z-[1] size-5 text-white/25 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
        </div>
      </article>
    </li>
  );
}

function PlatformViewport({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useMotionMedia(
    parallaxRef,
    {
      desktop: () => {
        const section = sectionRef.current;
        const root = parallaxRef.current;
        const tilt = tiltRef.current;
        if (!section || !root || !tilt) return;

        // Kept bespoke (not hoverTilt): tracks the pointer across the whole
        // SECTION while tweening two separate targets — the tilt layer
        // (rotation, asymmetric Y 7 vs X 5, perspective 900, duration 0.9)
        // and the parallax root (x/y drift, duration 1.1).
        const rotYTo = gsap.quickTo(tilt, "rotationY", { duration: 0.9, ease: M.easeOut });
        const rotXTo = gsap.quickTo(tilt, "rotationX", { duration: 0.9, ease: M.easeOut });
        const xTo = gsap.quickTo(root, "x", { duration: 1.1, ease: M.easeOut });
        const yTo = gsap.quickTo(root, "y", { duration: 1.1, ease: M.easeOut });

        gsap.set(tilt, { transformPerspective: 900, transformStyle: "preserve-3d" });

        const onMove = (e: PointerEvent) => {
          const r = section.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
          rotYTo(nx * 7);
          rotXTo(-ny * 5);
          xTo(nx * 14);
          yTo(ny * 10);
        };

        const onLeave = () => {
          rotXTo(0);
          rotYTo(0);
          xTo(0);
          yTo(0);
        };

        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);

        return () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      },
    },
    [sectionRef],
  );

  return (
    <div
      ref={parallaxRef}
      data-kp-viewport-parallax
      className="relative flex items-center justify-center max-[899px]:mx-auto max-[899px]:max-w-[min(100%,400px)]"
    >
      <div
        data-kp-astronaut
        className="pointer-events-none absolute -right-[2%] top-[4%] z-[6] w-[clamp(56px,8vw,88px)] will-change-transform max-[899px]:right-[4%] max-[899px]:top-[2%] max-[899px]:w-[clamp(48px,14vw,72px)]"
      >
        <Image
          src={ASTRONAUT_SRC}
          alt=""
          width={176}
          height={176}
          className="h-auto w-full drop-shadow-[0_12px_28px_rgba(8,24,68,0.45)]"
          aria-hidden
        />
      </div>

      <div
        data-kp-sparkle
        className="pointer-events-none absolute -left-[6%] top-[6%] z-[4] h-[clamp(28px,4vw,44px)] w-[clamp(28px,4vw,44px)] text-[#93c5fd]"
      >
        <div className="kids-star-shine h-full w-full" style={{ animationDelay: "0.2s" }}>
          <SparkleDoodle className="h-full w-full" />
        </div>
      </div>
      <div
        data-kp-sparkle
        className="pointer-events-none absolute -right-[4%] bottom-[8%] z-[4] h-[clamp(22px,3vw,36px)] w-[clamp(22px,3vw,36px)] rotate-[18deg] text-[#bfdbfe]"
      >
        <div
          className="kids-star-shine h-full w-full"
          style={{ animationDuration: "2.7s", animationDelay: "1.3s" }}
        >
          <SparkleDoodle className="h-full w-full" />
        </div>
      </div>

      <div
        ref={tiltRef}
        data-kp-viewport
        className="relative aspect-square w-[clamp(280px,44vw,480px)] will-change-transform [transform-style:preserve-3d]"
      >
        <div
          data-kp-glow
          className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.55)_0%,rgba(147,197,253,0.38)_28%,rgba(59,130,246,0.18)_52%,rgba(15,40,120,0)_72%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-[-8%] rounded-full border border-[#93c5fd]/20 shadow-[0_0_80px_20px_rgba(59,130,246,0.15)]"
          aria-hidden
        />

        <OrbitRing
          data-kp-orbit
          className="pointer-events-none absolute -right-[10%] -top-[8%] z-[1] h-[min(36vw,160px)] w-[min(36vw,160px)] text-white/50"
        />
        <OrbitRing
          data-kp-orbit
          className="pointer-events-none absolute -left-[12%] bottom-[2%] z-[1] h-[min(30vw,130px)] w-[min(30vw,130px)] rotate-[24deg] text-[#93c5fd]/55 max-[899px]:hidden"
        />

        <SpaceStarfield
          density={1.35}
          sparkles
          palette="blue"
          shine
          className="pointer-events-none absolute inset-[2%] overflow-hidden rounded-full opacity-60"
        />

        {FLIGHT_PATH_ENABLED ? (
          <svg
            data-kp-flight-path
            className="pointer-events-none absolute inset-[-14%] z-[3] h-[128%] w-[128%] -translate-x-[14%] -translate-y-[14%] text-[#bfdbfe]"
            viewBox="0 0 440 440"
            fill="none"
            aria-hidden
          >
            <path
              id="kp-flight-path"
              d="M 48 320 C 80 120, 200 40, 320 88 S 420 240, 392 360"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 9"
              strokeLinecap="round"
              opacity="0.65"
            />
            <g data-kp-path-dot className="opacity-0">
              <circle r="6" fill="#93c5fd" />
              <circle r="3" fill="#ffffff" />
            </g>
          </svg>
        ) : null}

        <div className="kp-viewport-lens relative z-[2] rounded-full p-[5px] shadow-[0_0_0_1px_rgba(255,255,255,0.35),0_0_0_4px_rgba(147,197,253,0.12),0_32px_80px_-20px_rgba(8,24,68,0.65),0_0_120px_-10px_rgba(96,165,250,0.45)] [background:linear-gradient(145deg,rgba(255,255,255,0.85)_0%,rgba(191,219,254,0.6)_38%,rgba(96,165,250,0.45)_100%)]">
          <div className="overflow-hidden rounded-full shadow-[inset_0_0_64px_rgba(15,40,120,0.45),inset_0_2px_0_rgba(255,255,255,0.4)]">
            <div
              data-kp-earth-drift
              className="relative aspect-square w-full will-change-transform"
            >
              <Image
                src={PLANET_SRC}
                alt="Earth seen through a mission viewport. The learning platform keeps parents connected to the course journey"
                width={PLANET_W}
                height={PLANET_H}
                sizes="(max-width: 899px) 72vw, 44vw"
                className="h-full w-full scale-[1.08] object-cover object-center select-none"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_42%,rgba(8,24,68,0.55)_100%)]"
                aria-hidden
              />
            </div>
          </div>
          <div className="kp-viewport-scan pointer-events-none absolute inset-[5px] overflow-hidden rounded-full" aria-hidden />
        </div>

        <ViewportHud />
      </div>
    </div>
  );
}

export function KidsPlatform() {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;

      const eyebrow = root.querySelector<HTMLElement>("[data-kp-eyebrow]");
      const headline = root.querySelector<HTMLElement>("[data-kp-headline]");
      const subhead = root.querySelector<HTMLElement>("[data-kp-subhead]");
      const gains = gsap.utils.toArray<HTMLElement>("[data-kp-gain]", root);
      const viewport = root.querySelector<HTMLElement>("[data-kp-viewport]");
      const viewportParallax = root.querySelector<HTMLElement>("[data-kp-viewport-parallax]");
      const astronaut = root.querySelector<HTMLElement>("[data-kp-astronaut]");
      const earthDrift = root.querySelector<HTMLElement>("[data-kp-earth-drift]");
      const glow = root.querySelector<HTMLElement>("[data-kp-glow]");
      const pathDot = root.querySelector<SVGGElement>("[data-kp-path-dot]");
      const flightPath = root.querySelector<SVGPathElement>("#kp-flight-path");
      const orbitRings = gsap.utils.toArray<HTMLElement>("[data-kp-orbit]", root);
      const bgDrift = root.querySelector<HTMLElement>("[data-kp-bg-drift]");

      const mm = gsap.matchMedia();

      // Both branches are width-independent (a reduced-motion restore that
      // must also run on mobile, and a motion-only choreography) — neither is
      // useMotionMedia's width-gated desktop/staticFallback pair, so the raw
      // matchMedia scaffold stays. Plain "(prefers-reduced-motion: reduce)"
      // has no MQ constant (MQ.desktopReduced adds a width clause).
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([eyebrow, headline, subhead, viewport, viewportParallax, astronaut, ...gains], {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          filter: "none",
        });
        gains.forEach((gain, i) => gsap.set(gain, { rotation: CARD_REST_ROT[i] ?? 0 }));
        if (pathDot) gsap.set(pathDot, { opacity: 0.9 });
      });

      mm.add(MQ.motionOk, () => {
        gsap.set(eyebrow, { autoAlpha: 0, y: 28 });
        gsap.set(headline, { autoAlpha: 0, y: 36 });
        gsap.set(subhead, { autoAlpha: 0, y: 32, filter: "blur(10px)" });
        gsap.set(viewport, { autoAlpha: 0, scale: 0.86, y: 48 });
        gsap.set(astronaut, { autoAlpha: 0, y: 36, rotation: -10 });
        gains.forEach((gain, i) => {
          gsap.set(gain, {
            autoAlpha: 0,
            y: 72,
            scale: 0.84,
            rotation: CARD_START_ROT[i] ?? 0,
          });
        });
        if (pathDot) gsap.set(pathDot, { opacity: 0 });

        const entry = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 88%",
            end: "top 18%",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
          defaults: { ease: "none" },
        });

        if (eyebrow) {
          entry.fromTo(eyebrow, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0);
        }
        if (headline) {
          entry.fromTo(headline, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.04);
        }
        if (subhead) {
          entry.fromTo(
            subhead,
            { autoAlpha: 0, y: 32, filter: "blur(10px)" },
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.14 },
            0.1,
          );
        }
        if (viewport) {
          entry.fromTo(
            viewport,
            { autoAlpha: 0, scale: 0.86, y: 48 },
            { autoAlpha: 1, scale: 1, y: 0, duration: 0.22 },
            0.06,
          );
        }
        if (astronaut) {
          entry.fromTo(
            astronaut,
            { autoAlpha: 0, y: 36, rotation: -10 },
            { autoAlpha: 1, y: 0, rotation: 0, duration: 0.16 },
            0.14,
          );
        }
        gains.forEach((gain, i) => {
          entry.fromTo(
            gain,
            {
              autoAlpha: 0,
              y: 72,
              scale: 0.84,
              rotation: CARD_START_ROT[i] ?? 0,
            },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotation: CARD_REST_ROT[i] ?? 0,
              duration: 0.18,
            },
            0.26 + i * 0.09,
          );
        });

        let driftTween: gsap.core.Tween | undefined;
        let glowTween: gsap.core.Tween | undefined;
        let pathTween: gsap.core.Tween | undefined;
        let pathDashTween: gsap.core.Tween | undefined;
        let parallaxCleanup: (() => void) | undefined;
        let orbitTweens: gsap.core.Tween[] = [];
        let bgDriftTween: gsap.core.Tween | undefined;
        let astronautTween: gsap.core.Tween | undefined;
        let pathStartTrigger: ScrollTrigger | undefined;

        if (earthDrift) {
          driftTween = gsap.to(earthDrift, {
            rotation: 6,
            y: 4,
            duration: 7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "50% 50%",
          });
        }

        if (glow) {
          glowTween = gsap.to(glow, {
            scale: 1.1,
            autoAlpha: 1,
            duration: 5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        if (astronaut) {
          astronautTween = gsap.to(astronaut, {
            y: -10,
            rotation: 4,
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        if (viewportParallax) {
          parallaxCleanup = scrubDrift(viewportParallax, {
            from: { y: 24 },
            to: { y: -36 },
            trigger: root,
            scrub: 0.9,
          });
        }

        orbitRings.forEach((ring, i) => {
          orbitTweens.push(
            gsap.to(ring, {
              rotation: i % 2 === 0 ? 360 : -360,
              duration: 48 + i * 6,
              repeat: -1,
              ease: "none",
              transformOrigin: "50% 50%",
            }),
          );
        });

        if (bgDrift) {
          bgDriftTween = gsap.to(bgDrift, {
            x: "5%",
            y: "3%",
            duration: 11,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        if (flightPath) {
          pathDashTween = gsap.to(flightPath, {
            strokeDashoffset: -28,
            duration: 2.2,
            repeat: -1,
            ease: "none",
          });
        }

        if (pathDot && flightPath && FLIGHT_PATH_ENABLED) {
          pathStartTrigger = ScrollTrigger.create({
            trigger: root,
            start: "top 55%",
            once: true,
            onEnter: () => {
              gsap.set(pathDot, { opacity: 1 });
              pathTween = gsap.to(pathDot, {
                motionPath: {
                  path: flightPath,
                  align: flightPath,
                  alignOrigin: [0.5, 0.5],
                  autoRotate: true,
                },
                duration: 10,
                repeat: -1,
                ease: "none",
              });
            },
          });
        }

        return () => {
          driftTween?.kill();
          glowTween?.kill();
          pathTween?.kill();
          pathDashTween?.kill();
          parallaxCleanup?.();
          bgDriftTween?.kill();
          astronautTween?.kill();
          pathStartTrigger?.kill();
          orbitTweens.forEach((t) => t.kill());
        };
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <section
      ref={scopeRef}
      id="the-platform"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#070f24_0%,#0c1f4a_18%,#1e3a8a_48%,#2563eb_72%,#3b82f6_88%,#60a5fa_100%)] py-[clamp(80px,11vw,128px)] text-white"
    >
      <KidsPlatformBackdrop sectionRef={scopeRef} />
      <KidsStarShineStyles />

      {/* Nebula depth layers */}
      <div
        className="pointer-events-none absolute -left-[25%] top-[5%] h-[60%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.32)_0%,transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-[20%] top-[30%] h-[50%] w-[55%] rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.22)_0%,transparent_65%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_130%_80%_at_50%_-5%,rgba(219,234,254,0.28)_0%,rgba(147,197,253,0.12)_35%,transparent_58%)]"
        aria-hidden
      />
      <div
        data-kp-bg-drift
        className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(ellipse_70%_55%_at_22%_18%,rgba(96,165,250,0.2)_0%,transparent_55%),radial-gradient(ellipse_60%_50%_at_78%_75%,rgba(59,130,246,0.18)_0%,transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,${encodeURIComponent('<svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')}")`,
        }}
        aria-hidden
      />

      <SpaceStarfield density={1.6} sparkles palette="blue" shine className="opacity-65" />

      <PageRail className="relative z-[1] flex flex-col gap-[clamp(40px,6vw,56px)]">
        <div className="grid grid-cols-1 items-center gap-[clamp(40px,6vw,64px)] min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] min-[900px]:gap-14">
          <div data-kp-brief className="relative min-w-0">
            <div data-kp-eyebrow className="mb-[clamp(20px,2.8vw,28px)]">
              <MissionBadge>The platform</MissionBadge>
            </div>

            <div data-kp-headline className="max-w-[min(100%,32ch)]">
              <HedCursorEntry
                lead="You're never left guessing"
                accent="between lessons."
                tone="dark"
                size="clamp(28px, 4.2vw, 48px)"
              />
            </div>

            <p
              data-kp-subhead
              className="mt-[clamp(18px,2.4vw,26px)] max-w-[42ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] font-medium leading-[1.65] text-[#dbeafe] [text-shadow:0_1px_12px_rgba(8,24,68,0.5)]"
            >
              The course shouldn&apos;t disappear the moment class ends.
            </p>
          </div>

          <PlatformViewport sectionRef={scopeRef} />
        </div>

        <ul className="grid grid-cols-1 gap-[clamp(14px,2vw,20px)] p-0 min-[640px]:grid-cols-3 min-[640px]:gap-[clamp(12px,1.8vw,18px)]">
          {GAINS.map((gain, i) => (
            <PlayfulGainCard
              key={gain.label}
              label={gain.label}
              detail={gain.detail}
              index={i}
              icon={gain.icon}
              accent={gain.accent}
              iconAccent={gain.iconAccent}
            />
          ))}
        </ul>
      </PageRail>

      <style>{`
        .kp-viewport-scan::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          height: 40%;
          background: linear-gradient(
            180deg,
            transparent 0%,
            rgba(147, 197, 253, 0.06) 45%,
            rgba(219, 234, 254, 0.12) 50%,
            rgba(147, 197, 253, 0.06) 55%,
            transparent 100%
          );
          animation: kp-scan 5s linear infinite;
        }
        @keyframes kp-scan {
          0% { transform: translateY(-120%); }
          100% { transform: translateY(320%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .kp-viewport-scan::after { animation: none; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
