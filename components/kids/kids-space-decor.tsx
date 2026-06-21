"use client";

import type { CSSProperties } from "react";

/** Playful space doodles — stars, planets, sparkles for the kids page. */

const BASE_STARS = [
  { t: "8%", l: "12%", s: 3, o: 0.9 },
  { t: "14%", l: "78%", s: 4, o: 0.7 },
  { t: "22%", l: "45%", s: 2, o: 0.5 },
  { t: "35%", l: "88%", s: 3, o: 0.85 },
  { t: "48%", l: "6%", s: 4, o: 0.6 },
  { t: "55%", l: "62%", s: 2, o: 0.45 },
  { t: "68%", l: "28%", s: 3, o: 0.75 },
  { t: "72%", l: "92%", s: 2, o: 0.55 },
  { t: "82%", l: "52%", s: 4, o: 0.8 },
  { t: "90%", l: "18%", s: 3, o: 0.65 },
  { t: "18%", l: "32%", s: 2, o: 0.4 },
  { t: "62%", l: "74%", s: 3, o: 0.7 },
] as const;

const DENSE_STARS = [
  { t: "5%", l: "56%", s: 2, o: 0.55 },
  { t: "11%", l: "94%", s: 3, o: 0.65 },
  { t: "26%", l: "8%", s: 3, o: 0.5 },
  { t: "31%", l: "68%", s: 2, o: 0.42 },
  { t: "42%", l: "38%", s: 2, o: 0.38 },
  { t: "44%", l: "96%", s: 4, o: 0.72 },
  { t: "58%", l: "18%", s: 2, o: 0.48 },
  { t: "64%", l: "84%", s: 3, o: 0.58 },
  { t: "76%", l: "42%", s: 2, o: 0.44 },
  { t: "78%", l: "6%", s: 3, o: 0.62 },
  { t: "86%", l: "72%", s: 2, o: 0.5 },
  { t: "94%", l: "44%", s: 3, o: 0.55 },
  { t: "16%", l: "62%", s: 2, o: 0.35 },
  { t: "38%", l: "22%", s: 3, o: 0.52 },
  { t: "52%", l: "48%", s: 2, o: 0.4 },
] as const;

const SPARKLE_STARS = [
  { t: "10%", l: "90%", s: 26, c: "#fde047", o: 0.55, r: 12 },
  { t: "24%", l: "3%", s: 20, c: "#c4b5fd", o: 0.48, r: -18 },
  { t: "40%", l: "72%", s: 18, c: "#ffffff", o: 0.4, r: 8 },
  { t: "58%", l: "14%", s: 22, c: "#bfdbfe", o: 0.45, r: -10 },
  { t: "70%", l: "88%", s: 24, c: "#fde047", o: 0.42, r: 22 },
  { t: "84%", l: "34%", s: 16, c: "#ffffff", o: 0.38, r: -14 },
  { t: "6%", l: "38%", s: 14, c: "#93c5fd", o: 0.35, r: 6 },
  { t: "46%", l: "52%", s: 12, c: "#ffffff", o: 0.28, r: -6 },
] as const;

const BLUE_SPARKLE_STARS = [
  { t: "10%", l: "90%", s: 26, c: "#bfdbfe", o: 0.58, r: 12 },
  { t: "24%", l: "3%", s: 20, c: "#93c5fd", o: 0.52, r: -18 },
  { t: "40%", l: "72%", s: 18, c: "#dbeafe", o: 0.44, r: 8 },
  { t: "58%", l: "14%", s: 22, c: "#60a5fa", o: 0.48, r: -10 },
  { t: "70%", l: "88%", s: 24, c: "#bfdbfe", o: 0.46, r: 22 },
  { t: "84%", l: "34%", s: 16, c: "#93c5fd", o: 0.42, r: -14 },
  { t: "6%", l: "38%", s: 14, c: "#dbeafe", o: 0.38, r: 6 },
  { t: "46%", l: "52%", s: 12, c: "#60a5fa", o: 0.32, r: -6 },
] as const;

/** Shared twinkle / shine keyframes for kids space stars */
export const KIDS_STAR_SHINE_CSS = `
  @keyframes kids-star-shine {
    0%, 100% {
      opacity: 0.42;
      transform: scale(0.86);
      filter: drop-shadow(0 0 2px currentColor);
    }
    45% {
      opacity: 1;
      transform: scale(1.2);
      filter:
        drop-shadow(0 0 6px currentColor)
        drop-shadow(0 0 14px rgba(191, 219, 254, 0.95))
        drop-shadow(0 0 22px rgba(96, 165, 250, 0.55));
    }
    55% {
      opacity: 0.92;
      transform: scale(1.1);
    }
  }

  @keyframes ss-pinpoint-shine {
    0%, 100% {
      opacity: calc(var(--ss-o-base) * 0.4);
      transform: scale(0.82);
      box-shadow: 0 0 4px 1px rgba(147, 197, 253, 0.35);
    }
    50% {
      opacity: min(1, calc(var(--ss-o-base) * 1.45));
      transform: scale(1.45);
      box-shadow:
        0 0 8px 2px rgba(219, 234, 254, 1),
        0 0 16px 4px rgba(147, 197, 253, 0.75),
        0 0 28px 6px rgba(96, 165, 250, 0.35);
    }
  }

  @keyframes ss-burst-shine {
    0%, 100% {
      opacity: calc(var(--ss-o-base) * 0.48);
      filter: drop-shadow(0 0 2px currentColor);
      transform: rotate(var(--ss-r, 0deg)) scale(0.9);
    }
    45% {
      opacity: min(1, calc(var(--ss-o-base) * 1.25));
      filter:
        drop-shadow(0 0 5px currentColor)
        drop-shadow(0 0 12px rgba(191, 219, 254, 0.9))
        drop-shadow(0 0 20px rgba(96, 165, 250, 0.5));
      transform: rotate(var(--ss-r, 0deg)) scale(1.14);
    }
    55% {
      opacity: min(1, calc(var(--ss-o-base) * 1.1));
      transform: rotate(var(--ss-r, 0deg)) scale(1.06);
    }
  }

  .kids-star-shine {
    animation: kids-star-shine 2.4s ease-in-out infinite;
    transform-origin: 50% 50%;
    will-change: transform, opacity, filter;
  }

  .ss-pinpoint-shine {
    animation: ss-pinpoint-shine var(--ss-dur, 2.6s) ease-in-out infinite;
    animation-delay: var(--ss-delay, 0s);
    transform-origin: 50% 50%;
    will-change: transform, opacity, box-shadow;
  }

  .ss-burst-shine {
    animation: ss-burst-shine var(--ss-dur, 2.8s) ease-in-out infinite;
    animation-delay: var(--ss-delay, 0s);
    transform-origin: 50% 50%;
    will-change: transform, opacity, filter;
  }

  @media (prefers-reduced-motion: reduce) {
    .kids-star-shine,
    .ss-pinpoint-shine,
    .ss-burst-shine {
      animation: none !important;
    }
  }
`;

export function KidsStarShineStyles() {
  return <style>{KIDS_STAR_SHINE_CSS}</style>;
}

export function PlayfulStar({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path
        d="M32 4L38 24L58 30L38 36L32 56L26 36L6 30L26 24L32 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SpaceStarfield({
  className = "",
  density = 1,
  sparkles = false,
  palette = "default",
  shine = false,
}: {
  className?: string;
  /** 1 = base field, 1.35+ adds a second layer of pinpoints */
  density?: number;
  /** Four-point sparkle shapes mixed with dot stars */
  sparkles?: boolean;
  /** `blue` tints pinpoints and sparkle shapes for navy/sky sections */
  palette?: "default" | "blue";
  /** Pulse pinpoints and bursts with a soft glow */
  shine?: boolean;
}) {
  const stars = density >= 1.25 ? [...BASE_STARS, ...DENSE_STARS] : [...BASE_STARS];
  const opacityScale = Math.min(density, 1.5);
  const sparkleSet = palette === "blue" ? BLUE_SPARKLE_STARS : SPARKLE_STARS;
  const dotFill = palette === "blue" ? "#bfdbfe" : "#ffffff";
  const dotGlow =
    palette === "blue"
      ? "0 0 6px 1px rgba(147,197,253,0.75)"
      : "0 0 6px 1px rgba(255,255,255,0.6)";

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {stars.map((star, i) => {
        const baseOpacity = Math.min(1, star.o * opacityScale);

        return (
          <span
            key={`dot-${i}`}
            className={`absolute rounded-full ${shine ? "ss-pinpoint-shine" : ""}`}
            style={{
              top: star.t,
              left: star.l,
              width: star.s,
              height: star.s,
              backgroundColor: dotFill,
              opacity: shine ? undefined : baseOpacity,
              boxShadow: dotGlow,
              ...(shine
                ? ({
                    ["--ss-o-base" as string]: baseOpacity,
                    ["--ss-dur" as string]: `${2.1 + (i % 6) * 0.32}s`,
                    ["--ss-delay" as string]: `${(i * 0.37) % 3.4}s`,
                  } as CSSProperties)
                : {}),
            }}
          />
        );
      })}
      {sparkles
        ? sparkleSet.map((star, i) => {
            const baseOpacity = star.o * opacityScale;

            return (
              <span
                key={`sparkle-${i}`}
                className={`absolute ${shine ? "ss-burst-shine" : ""}`}
                style={{
                  top: star.t,
                  left: star.l,
                  width: star.s,
                  height: star.s,
                  opacity: shine ? undefined : baseOpacity,
                  color: star.c,
                  transform: shine ? undefined : `rotate(${star.r}deg)`,
                  ...(shine
                    ? ({
                        ["--ss-o-base" as string]: baseOpacity,
                        ["--ss-r" as string]: `${star.r}deg`,
                        ["--ss-dur" as string]: `${2.4 + (i % 5) * 0.38}s`,
                        ["--ss-delay" as string]: `${(i * 0.51) % 3.1}s`,
                      } as CSSProperties)
                    : {}),
                }}
              >
                <KidStarBurst className="h-full w-full" />
              </span>
            );
          })
        : null}
    </div>
  );
}

export function SpacePlanet({
  className = "",
  size = 120,
  tone = "purple",
}: {
  className?: string;
  size?: number;
  tone?: "purple" | "blue" | "coral";
}) {
  const fills = {
    purple: "radial-gradient(circle at 35% 30%, #c4b5fd 0%, #7c3aed 55%, #4c1d95 100%)",
    blue: "radial-gradient(circle at 35% 30%, #93c5fd 0%, #2563eb 55%, #1e3a8a 100%)",
    coral: "radial-gradient(circle at 35% 30%, #fdba74 0%, #f97316 55%, #c2410c 100%)",
  };

  return (
    <div
      className={`pointer-events-none rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: fills[tone],
        boxShadow: `inset -${size * 0.08}px -${size * 0.12}px ${size * 0.2}px rgba(0,0,0,0.25), 0 ${size * 0.15}px ${size * 0.4}px rgba(37,99,235,0.35)`,
      }}
      aria-hidden
    />
  );
}

export function SparkleDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden
    >
      <path
        d="M14 2L16 11L25 14L16 17L14 26L12 17L3 14L12 11L14 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WavyBlob({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 80"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M0 40C30 70 50 10 80 40C110 70 130 10 160 40C180 55 190 45 200 50V80H0V40Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MissionBadge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 border-white/40 bg-white/15 px-4 py-2 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.5)] backdrop-blur-sm ${className}`}
    >
      <span
        className="size-2 shrink-0 rounded-full bg-[#93c5fd] shadow-[0_0_8px_2px_rgba(147,197,253,0.8)]"
        aria-hidden
      />
      {children}
    </span>
  );
}

export function OrbitRing({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden
    >
      <ellipse
        cx="100"
        cy="100"
        rx="90"
        ry="32"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="6 8"
        opacity="0.35"
        transform="rotate(-18 100 100)"
      />
    </svg>
  );
}

export function KidCloud({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 72" fill="none" aria-hidden>
      <ellipse cx="60" cy="48" rx="52" ry="22" fill="currentColor" opacity="0.9" />
      <circle cx="38" cy="38" r="22" fill="currentColor" />
      <circle cx="68" cy="32" r="26" fill="currentColor" />
      <circle cx="88" cy="42" r="18" fill="currentColor" />
    </svg>
  );
}

export function KidComet({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 48" fill="none" aria-hidden>
      <path
        d="M8 24C28 8 52 4 72 16C82 22 90 30 94 38"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="78" cy="20" r="10" fill="currentColor" />
      <circle cx="78" cy="20" r="5" fill="white" opacity="0.55" />
    </svg>
  );
}

export function KidSatellite({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 64" fill="none" aria-hidden>
      <rect x="28" y="26" width="24" height="12" rx="3" fill="currentColor" />
      <rect x="8" y="28" width="18" height="8" rx="2" fill="currentColor" opacity="0.75" />
      <rect x="54" y="28" width="18" height="8" rx="2" fill="currentColor" opacity="0.75" />
      <path d="M40 26V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="40" cy="12" r="4" fill="currentColor" />
    </svg>
  );
}

export function KidStarBurst({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M24 4L27.5 18.5L42 22L27.5 25.5L24 40L20.5 25.5L6 22L20.5 18.5L24 4Z"
        fill="currentColor"
      />
    </svg>
  );
}
