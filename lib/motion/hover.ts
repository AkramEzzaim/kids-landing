"use client";

import gsap from "gsap";

export type HoverTiltOpts = {
  /** "tilt" = 3D card tilt + lift; "drift" = magnetic x/y follow. */
  mode?: "tilt" | "drift";
  maxRotate?: number;
  liftY?: number;
  scale?: number;
  /** drift mode: fraction of element size the drift covers. */
  strength?: number;
  duration?: number;
};

/** Pointer hover motion for cards/buttons. Returns a cleanup. */
export function hoverTilt(
  el: HTMLElement,
  {
    mode = "tilt",
    maxRotate = 7,
    liftY = -6,
    scale = 1.015,
    strength = 0.35,
    duration = 0.55,
  }: HoverTiltOpts = {},
) {
  const ease = "power3.out";
  const rx = gsap.quickTo(el, "rotationX", { duration, ease });
  const ry = gsap.quickTo(el, "rotationY", { duration, ease });
  const x = gsap.quickTo(el, "x", { duration, ease });
  const y = gsap.quickTo(el, "y", { duration, ease });
  const s = gsap.quickTo(el, "scale", { duration, ease });

  if (mode === "tilt") gsap.set(el, { transformPerspective: 800 });

  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (mode === "tilt") {
      rx(-ny * maxRotate);
      ry(nx * maxRotate);
    } else {
      x(nx * r.width * strength * 0.5);
      y(ny * r.height * strength * 0.5);
    }
  };
  const onEnter = () => {
    if (mode === "tilt") {
      y(liftY);
      s(scale);
    }
  };
  const onLeave = () => {
    rx(0);
    ry(0);
    x(0);
    y(0);
    s(1);
  };

  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerenter", onEnter);
  el.addEventListener("pointerleave", onLeave);
  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerenter", onEnter);
    el.removeEventListener("pointerleave", onLeave);
  };
}
