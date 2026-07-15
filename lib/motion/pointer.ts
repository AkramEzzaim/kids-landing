"use client";

import gsap from "gsap";

export type PointerParallaxOpts = {
  itemSelector?: string;
  depthAttr?: string;
  strengthX?: number;
  strengthY?: number;
  rotate?: boolean;
};

/**
 * Depth-layered pointer parallax for floating decor. Items opt in via
 * `[data-parallax]` and set `data-depth` (0..1). Generalizes
 * floating-stat-chips' bindFloatingChipMotion. Returns a cleanup.
 */
export function pointerParallax(
  root: HTMLElement,
  {
    itemSelector = "[data-parallax]",
    depthAttr = "data-depth",
    strengthX = 44,
    strengthY = 34,
    rotate = false,
  }: PointerParallaxOpts = {},
) {
  const items = Array.from(root.querySelectorAll<HTMLElement>(itemSelector)).map((el) => {
    const depth = parseFloat(el.getAttribute(depthAttr) ?? "0.5");
    const lag = 0.45 + depth * 0.4;
    const ease = "power3.out";
    return {
      depth,
      x: gsap.quickTo(el, "x", { duration: lag, ease }),
      y: gsap.quickTo(el, "y", { duration: lag, ease }),
      r: rotate ? gsap.quickTo(el, "rotation", { duration: lag * 1.15, ease }) : null,
    };
  });

  const onMove = (e: PointerEvent) => {
    const rect = root.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    for (const it of items) {
      it.x(nx * strengthX * it.depth);
      it.y(ny * strengthY * it.depth);
      it.r?.(nx * 6 * it.depth);
    }
  };
  const onLeave = () => {
    for (const it of items) {
      it.x(0);
      it.y(0);
      it.r?.(0);
    }
  };

  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerleave", onLeave);
  return () => {
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerleave", onLeave);
  };
}
