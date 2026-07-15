"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type PinnedHorizontalCarouselOpts = {
  /** Pinned scroll viewport — the ScrollTrigger trigger + pin target. */
  viewport: HTMLElement;
  /** Horizontal track translated via `x` while the viewport is pinned. */
  track: HTMLElement;
  /** Resolved card elements inside the track (drives center-padding + per-card tilt/scale). */
  cards: HTMLElement[];
  /**
   * Content revealed once the pin ends (KidsEnglishCourseBuild only —
   * KidsSpeakingClubWhy has no after-pin swap and passes nothing). When
   * provided: hidden up front, faded out/in with the viewport on
   * `onLeave`/`onEnterBack`.
   */
  afterPin?: HTMLElement | null;
  /**
   * KidsSpeakingClubWhy pre-seeds each card's rest transform (rotation
   * `restRots[i] * 0.5`, rotationY 0, scale 0.94) before the tween is built.
   * KidsEnglishCourseBuild has no such step. The very next `updateCardMotion()`
   * call (run synchronously right after the tween is built, before paint)
   * overwrites these same properties from live geometry either way, so this
   * is inert in practice — kept as an option so both files' code paths stay
   * verbatim rather than silently dropping one of them.
   */
  presetRestState?: boolean;
};

/**
 * Pinned horizontal card carousel: a track of cards scrubs left as the
 * viewport pins, cards tilt/scale toward the center as they pass it. Shared
 * by KidsEnglishCourseBuild and KidsSpeakingClubWhy (Kids "what they
 * build"/"what it builds" showcases). Call inside a desktop motion branch;
 * returns a cleanup.
 */
export function pinnedHorizontalCarousel({
  viewport,
  track,
  cards,
  afterPin = null,
  presetRestState = false,
}: PinnedHorizontalCarouselOpts) {
  const restRots = cards.map((_, i) => (i % 2 === 0 ? -4 : 4));

  const syncCenterPadding = () => {
    const card = cards[0];
    if (!card) return;
    const pad = Math.max(0, (viewport.clientWidth - card.offsetWidth) / 2);
    track.style.paddingLeft = `${pad}px`;
    track.style.paddingRight = `${pad}px`;
  };

  const getScrollDistance = () => {
    syncCenterPadding();
    const last = cards[cards.length - 1];
    if (!last) return 0;
    return Math.max(0, last.offsetLeft + last.offsetWidth / 2 - viewport.clientWidth / 2);
  };

  syncCenterPadding();
  ScrollTrigger.addEventListener("refreshInit", syncCenterPadding);

  const updateCardMotion = () => {
    const vpRect = viewport.getBoundingClientRect();
    const vpCenter = vpRect.left + vpRect.width / 2;
    const halfW = vpRect.width * 0.48;
    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const dist = gsap.utils.clamp(-1, 1, (cardCenter - vpCenter) / halfW);
      const centered = 1 - Math.abs(dist);
      gsap.set(card, {
        rotation: dist * 8 + restRots[i]! * (1 - centered) * 0.35,
        rotationY: dist * -5,
        scale: gsap.utils.clamp(0.9, 1, 0.92 + centered * 0.08),
        transformOrigin: "50% 50%",
        transformPerspective: 1400,
      });
    });
  };

  if (presetRestState) {
    cards.forEach((card, i) => {
      gsap.set(card, {
        rotation: restRots[i]! * 0.5,
        rotationY: 0,
        scale: 0.94,
        transformOrigin: "50% 50%",
        transformPerspective: 1400,
      });
    });
  }

  if (afterPin) gsap.set(afterPin, { autoAlpha: 0, pointerEvents: "none" });

  const tween = gsap.fromTo(
    track,
    { x: 0 },
    {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: viewport,
        start: "top top",
        end: () => {
          const d = getScrollDistance();
          return d > 0 ? `+=${d}` : "+=100";
        },
        scrub: true,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: updateCardMotion,
        ...(afterPin
          ? {
              onLeave: () => {
                gsap.to(viewport, { autoAlpha: 0, duration: 0.35 });
                gsap.to(afterPin, { autoAlpha: 1, pointerEvents: "auto", duration: 0.35 });
              },
              onEnterBack: () => {
                gsap.to(viewport, { autoAlpha: 1, duration: 0.25 });
                gsap.set(afterPin, { autoAlpha: 0, pointerEvents: "none" });
              },
            }
          : {}),
      },
    },
  );

  updateCardMotion();

  return () => {
    ScrollTrigger.removeEventListener("refreshInit", syncCenterPadding);
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
