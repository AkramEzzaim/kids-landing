"use client";

import { gsap, ScrollTrigger, useScrollReveal, useMotionMedia, scrubDrift } from "@/lib/motion";

/**
 * Scroll FX for the Why Bridgeway page. Elements opt in with `data-fx`:
 *
 *   data-fx="drift"   parallax rise + tiny alternating tilt (default)
 *   data-fx="float"   larger rise + stronger tilt (cards, devices)
 *   data-fx="rotate"  pure rotation scrub (decorative glows, big numerals)
 *
 * Amount overridable via `data-fx-amt`. Rotation resolves to ~0 while the
 * element is centered in the viewport, so resting layout stays straight and
 * readable; the tilt only appears at the edges of the scroll transit. Desktop
 * + motion-ok only; content is fully visible without it.
 */
export function buildWbScrollFx(root: HTMLElement) {
  const els = gsap.utils.toArray<HTMLElement>("[data-fx]", root);
  const cleanups = els.map((el, i) => {
    const kind = el.dataset.fx || "drift";
    const raw = parseFloat(el.dataset.fxAmt ?? "");
    const dir = i % 2 === 0 ? 1 : -1;

    if (kind === "rotate") {
      const r = Number.isNaN(raw) ? 12 : raw;
      return scrubDrift(el, {
        from: { rotation: -r },
        to: { rotation: r },
        trigger: root,
        scrub: 1,
      });
    }

    if (kind === "float") {
      const a = Number.isNaN(raw) ? 9 : raw;
      return scrubDrift(el, {
        from: { yPercent: a, rotation: -a * 0.6 * dir },
        to: { yPercent: -a, rotation: a * 0.6 * dir },
        trigger: root,
        scrub: 0.9,
      });
    }

    const a = Number.isNaN(raw) ? 6 : raw;
    return scrubDrift(el, {
      from: { yPercent: a, rotation: -a * 0.28 * dir },
      to: { yPercent: -a, rotation: a * 0.28 * dir },
      trigger: root,
      scrub: 0.8,
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

/** useScrollReveal (entrance) + scroll FX (parallax/rotate) on one ref. */
export function useWbScrollFx<T extends HTMLElement = HTMLElement>() {
  const ref = useScrollReveal<T>();
  useMotionMedia(ref, {
    desktop: () => (ref.current ? buildWbScrollFx(ref.current) : undefined),
  });
  return ref;
}

/**
 * Floating device zoom: the laptop rests slightly enlarged (`base`) and swells
 * to `peak` as the section reaches the middle of its scroll transit, easing
 * back to `base` as it leaves — so it "un-scales" on the way out in either
 * direction. Scrubbed + reversible. Composes with the wrapper's `data-fx`
 * float (different transform sub-props). Desktop + motion-ok only.
 */
export function deviceScaleScrub(
  el: HTMLElement,
  {
    base = 1.1,
    peak = 1.25,
    trigger,
  }: { base?: number; peak?: number; trigger?: Element | string | null } = {},
) {
  gsap.set(el, { scale: base, transformOrigin: "50% 50%" });
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: (trigger ?? el) as Element | string,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  });
  tl.to(el, { scale: peak, ease: "sine.inOut", duration: 1 }).to(el, {
    scale: base,
    ease: "sine.inOut",
    duration: 1,
  });
  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}

/**
 * Hover burst for the labeled device chips (blueprint framing): the badges rest
 * tucked and hidden at the device centre, then fly OUT to their laid-out
 * positions when the pointer enters `container`, and retract back into the
 * device on leave. Deltas are measured from each badge's natural centre to the
 * container centre, recomputed on resize / ScrollTrigger refresh. Content stays
 * visible without this (only pre-hidden inside the desktop motion branch).
 */
export function badgeHoverBurst(
  container: HTMLElement,
  { itemSelector = "[data-badge]" }: { itemSelector?: string } = {},
) {
  const items = gsap.utils.toArray<HTMLElement>(itemSelector, container);
  if (!items.length) return () => {};

  let tl: gsap.core.Timeline | null = null;
  let open = false;

  const build = () => {
    const prog = tl ? tl.progress() : 0;
    tl?.kill();
    // Measure natural (untransformed) centres, then set the tucked start state.
    gsap.set(items, { x: 0, y: 0, scale: 1, autoAlpha: 1 });
    const c = container.getBoundingClientRect();
    const cx = c.left + c.width / 2;
    const cy = c.top + c.height / 2;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      gsap.set(el, {
        x: cx - (r.left + r.width / 2),
        y: cy - (r.top + r.height / 2),
        scale: 0.35,
        autoAlpha: 0,
      });
    });
    tl = gsap.timeline({ paused: true });
    tl.to(items, {
      x: 0,
      y: 0,
      scale: 1,
      autoAlpha: 1,
      ease: "power3.out",
      duration: 0.55,
      stagger: { each: 0.06, from: "center" },
    });
    tl.progress(open ? prog : 0);
  };

  build();

  const enter = () => {
    open = true;
    tl?.play();
  };
  const leave = () => {
    open = false;
    tl?.reverse();
  };
  container.addEventListener("pointerenter", enter);
  container.addEventListener("pointerleave", leave);
  ScrollTrigger.addEventListener("refresh", build);
  window.addEventListener("resize", build);

  return () => {
    container.removeEventListener("pointerenter", enter);
    container.removeEventListener("pointerleave", leave);
    ScrollTrigger.removeEventListener("refresh", build);
    window.removeEventListener("resize", build);
    tl?.kill();
    gsap.set(items, { clearProps: "all" });
  };
}

/**
 * Converge-in entrance (the "Why Bridgeway" card signature): as `gridEl` scrolls
 * into view, its cards sweep in from the bottom-left / bottom-right — based on
 * which side of the grid centre each card rests on — and meet in their resting
 * positions. Scrubbed + reversible, NOT pinned (so it works for grids taller
 * than the viewport). Call inside a desktop motion branch; returns a cleanup.
 * Content is visible by default; this only hides just-in-time on desktop.
 */
export function convergeReveal(
  gridEl: HTMLElement,
  cardSelector: string,
  opts: { start?: string; end?: string; scrub?: number; distance?: number } = {},
) {
  const cards = gsap.utils.toArray<HTMLElement>(cardSelector, gridEl);
  if (!cards.length) return () => {};
  const spread = opts.distance ?? 70;

  const tween = gsap.from(cards, {
    yPercent: 65,
    xPercent: (_i: number, el: Element) => {
      const g = gridEl.getBoundingClientRect();
      const c = (el as HTMLElement).getBoundingClientRect();
      const d = c.left + c.width / 2 - (g.left + g.width / 2);
      if (Math.abs(d) < g.width * 0.1) return 0; // near centre → straight up
      return d < 0 ? -spread : spread; // left → bottom-left, right → bottom-right
    },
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

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

/**
 * Pinned horizontal scrub: pin `viewport`, translate `track` left as the user
 * scrolls until the LAST card sits centred in the viewport (not flush to the
 * right edge). Upright, no tilt. `viewport` must be a plain block child (not a
 * flex item) so ScrollTrigger's pin-spacer reserves real scroll distance. Call
 * inside a desktop motion branch; returns a cleanup.
 */
export function pinnedHorizontalScrub({
  viewport,
  track,
  cardSelector,
  scrub = 0.6,
  centerCards = false,
  centerViewport,
}: {
  viewport: HTMLElement;
  track: HTMLElement;
  cardSelector: string;
  scrub?: number;
  /** Pad the track so first/last cards can rest centred (linear scrub). */
  centerCards?: boolean;
  /** Width reference for centring (defaults to `viewport`). */
  centerViewport?: HTMLElement;
}) {
  const stage = centerViewport ?? viewport;

  const syncCenterPadding = () => {
    if (!centerCards) return;
    const cards = gsap.utils.toArray<HTMLElement>(cardSelector, track);
    const card = cards[0];
    if (!card) return;
    const pad = Math.max(0, (stage.clientWidth - card.offsetWidth) / 2);
    track.style.paddingLeft = `${pad}px`;
    track.style.paddingRight = `${pad}px`;
  };

  const distance = () => {
    syncCenterPadding();
    const cards = gsap.utils.toArray<HTMLElement>(cardSelector, track);
    const last = cards[cards.length - 1];
    if (!last) return 0;
    return Math.max(0, last.offsetLeft + last.offsetWidth / 2 - stage.clientWidth / 2);
  };

  if (centerCards) {
    syncCenterPadding();
    ScrollTrigger.addEventListener("refreshInit", syncCenterPadding);
  }

  const tween = gsap.fromTo(
    track,
    { x: 0 },
    {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: viewport,
        start: "top top",
        end: () => "+=" + (distance() || 1),
        scrub,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    },
  );

  return () => {
    if (centerCards) {
      ScrollTrigger.removeEventListener("refreshInit", syncCenterPadding);
      track.style.paddingLeft = "";
      track.style.paddingRight = "";
      gsap.set(track, { clearProps: "x" });
    }
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

/**
 * Pillar carousel cards: 3D tilt + illustration parallax on pointer move, with a
 * colourful blurred ::after glow on the shell that follows the cursor and spins
 * slowly while hovered. Desktop + motion-ok only; cards stay fully usable without it.
 */
export function bindPillarCardMotion(shell: HTMLElement) {
  const card =
    shell.querySelector<HTMLElement>("[data-pillar-card]") ??
    shell.querySelector<HTMLElement>("[data-mail-card]");
  const art =
    shell.querySelector<HTMLElement>("[data-pillar-art]") ??
    shell.querySelector<HTMLElement>("[data-mail-art]");
  if (!card) return () => {};

  gsap.set(card, { transformPerspective: 920, transformOrigin: "50% 50%" });
  shell.style.setProperty("--pillar-glow-x", "0px");
  shell.style.setProperty("--pillar-glow-y", "0px");
  shell.style.setProperty("--pillar-glow-opacity", "0");
  shell.style.setProperty("--pillar-glow-rotate", "0deg");

  const ease = "power3.out";
  const rx = gsap.quickTo(card, "rotationX", { duration: 0.55, ease });
  const ry = gsap.quickTo(card, "rotationY", { duration: 0.55, ease });
  const lift = gsap.quickTo(card, "y", { duration: 0.55, ease });
  const artX = art ? gsap.quickTo(art, "x", { duration: 0.7, ease }) : null;
  const artY = art ? gsap.quickTo(art, "y", { duration: 0.7, ease }) : null;

  let spinTween: gsap.core.Tween | null = null;
  const spinState = { rotate: 0 };

  const onMove = (e: PointerEvent) => {
    const r = shell.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    rx(-ny * 7);
    ry(nx * 7);
    lift(-8);
    artX?.(nx * 18);
    artY?.(ny * 14);
    shell.style.setProperty("--pillar-glow-x", `${nx * 32}px`);
    shell.style.setProperty("--pillar-glow-y", `${ny * 26}px`);
  };

  const onEnter = () => {
    gsap.to(shell, {
      "--pillar-glow-opacity": 1,
      duration: 0.35,
      ease: "power2.out",
    });
    spinTween?.kill();
    spinState.rotate = 0;
    spinTween = gsap.to(spinState, {
      rotate: 360,
      duration: 9,
      repeat: -1,
      ease: "none",
      onUpdate: () => {
        shell.style.setProperty("--pillar-glow-rotate", `${spinState.rotate % 360}deg`);
      },
    });
  };

  const onLeave = () => {
    spinTween?.kill();
    spinTween = null;
    rx(0);
    ry(0);
    lift(0);
    artX?.(0);
    artY?.(0);
    gsap.to(shell, {
      "--pillar-glow-opacity": 0,
      "--pillar-glow-x": "0px",
      "--pillar-glow-y": "0px",
      "--pillar-glow-rotate": "0deg",
      duration: 0.45,
      ease: "power2.out",
    });
  };

  shell.addEventListener("pointerenter", onEnter);
  shell.addEventListener("pointermove", onMove);
  shell.addEventListener("pointerleave", onLeave);

  return () => {
    spinTween?.kill();
    shell.removeEventListener("pointerenter", onEnter);
    shell.removeEventListener("pointermove", onMove);
    shell.removeEventListener("pointerleave", onLeave);
    gsap.set(card, { clearProps: "transform" });
    if (art) gsap.set(art, { clearProps: "transform" });
    shell.style.removeProperty("--pillar-glow-x");
    shell.style.removeProperty("--pillar-glow-y");
    shell.style.removeProperty("--pillar-glow-opacity");
    shell.style.removeProperty("--pillar-glow-rotate");
  };
}
