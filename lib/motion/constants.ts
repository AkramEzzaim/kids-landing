"use client";

/** Tuning constants — durations 0.8–1.4s, staggers 0.06–0.12s, small distances. */
export const M = {
  // durations
  durFast: 0.6,
  dur: 1.0,
  durSlow: 1.3,
  // eases
  ease: "lux", // signature CustomEase (registered in register.ts)
  easeOut: "power3.out",
  easeExpo: "expo.out",
  easeInOut: "power2.inOut",
  // staggers
  stagger: 0.09,
  staggerTight: 0.06,
  staggerLoose: 0.12,
  // distances (px)
  dist: 28,
  distSm: 18,
  distLg: 40,
  // scrubs
  scrub: 0.65,
  scrubSlow: 1.1,
} as const;

/**
 * House media queries for motion code. 900px is the canonical desktop line.
 * Always import these — never write query strings inline in sections.
 */
export const MQ = {
  desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
  /** ≥1200px when motion is allowed — wide-stage compositions (fanned decks). */
  wide: "(min-width: 1200px) and (prefers-reduced-motion: no-preference)",
  /** <1200px when motion is allowed — the mobile/tablet counterpart of `wide`. */
  compact: "(max-width: 1199px) and (prefers-reduced-motion: no-preference)",
  desktopReduced: "(min-width: 900px) and (prefers-reduced-motion: reduce)",
  mobile: "(max-width: 899px)",
  staticFallback: "(max-width: 899px), (prefers-reduced-motion: reduce)",
  /** Any viewport when motion is allowed. Use for sections that keep pin/scrub on mobile. */
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;
