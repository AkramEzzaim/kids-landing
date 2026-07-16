"use client";

import gsap from "gsap";

/**
 * Converge-in entrance (the house card signature): as `gridEl` scrolls into
 * view, its cards sweep in from the bottom-left / bottom-right — based on
 * which side of the grid centre each card rests on — and meet in their resting
 * positions. Scrubbed + reversible, NOT pinned (so it works for grids taller
 * than the viewport). Call inside a desktop motion branch; returns a cleanup.
 * Content is visible by default; this only hides just-in-time on desktop.
 */
export function convergeReveal(
  gridEl: HTMLElement,
  cardSelector: string,
  opts: {
    start?: string;
    end?: string;
    scrub?: number;
    distance?: number;
    /** Scrubbed leave: cards drift up + apart, fading, as the grid exits. Default on. */
    exit?: boolean;
    exitStart?: string;
    exitEnd?: string;
  } = {},
) {
  const cards = gsap.utils.toArray<HTMLElement>(cardSelector, gridEl);
  if (!cards.length) return () => {};
  const spread = opts.distance ?? 70;

  const side = (el: Element) => {
    const g = gridEl.getBoundingClientRect();
    const c = (el as HTMLElement).getBoundingClientRect();
    const d = c.left + c.width / 2 - (g.left + g.width / 2);
    if (Math.abs(d) < g.width * 0.1) return 0;
    return d < 0 ? -1 : 1;
  };

  // Enter: converge from bottom-left / bottom-right into resting positions.
  const enter = gsap.from(cards, {
    yPercent: 65,
    xPercent: (_i: number, el: Element) => side(el) * spread,
    autoAlpha: 0,
    ease: "power2.out",
    stagger: { each: 0.08, from: "edges" },
    scrollTrigger: {
      trigger: gridEl,
      start: opts.start ?? "top 85%",
      end: opts.end ?? "top 32%",
      scrub: opts.scrub ?? 0.8,
      invalidateOnRefresh: true,
    },
  });

  // Leave: once the grid heads out the top, cards rise and diverge back
  // toward their entry sides, opacity lowering slowly. Scrubbed + reversible;
  // its range sits after the enter range so the two never fight.
  let exit: gsap.core.Tween | null = null;
  if (opts.exit !== false) {
    exit = gsap.to(cards, {
      yPercent: -45,
      xPercent: (_i: number, el: Element) => side(el) * spread * 0.35,
      autoAlpha: 0,
      ease: "none",
      stagger: { each: 0.06, from: "edges" },
      immediateRender: false,
      scrollTrigger: {
        trigger: gridEl,
        start: opts.exitStart ?? "bottom 42%",
        end: opts.exitEnd ?? "bottom 5%",
        scrub: opts.scrub ?? 0.8,
        invalidateOnRefresh: true,
      },
    });
  }

  return () => {
    enter.scrollTrigger?.kill();
    enter.kill();
    exit?.scrollTrigger?.kill();
    exit?.kill();
  };
}
