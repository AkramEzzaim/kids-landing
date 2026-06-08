"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas starfield for the dark hero. Stars sit on 3 parallax depth layers,
 * twinkle smoothly (sine opacity), drift slowly upward, and shift opposite the
 * cursor for depth. Pure canvas + rAF — no deps, trivially portable to
 * WordPress (drop the same loop in a <canvas> + script tag).
 *
 * Reads cursor position from a shared ref the hero updates on mousemove, so the
 * heavy GSAP glow and the starfield read the same pointer without two listeners.
 */
export type Pointer = { x: number; y: number; nx: number; ny: number };

export function Starfield({
  pointer,
  density = 1,
}: {
  pointer: React.RefObject<Pointer>;
  density?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Star = {
      x: number;
      y: number;
      r: number;
      depth: number; // 0.3 far → 1 near (parallax strength + size)
      tw: number; // twinkle phase
      twSpeed: number;
      drift: number; // upward drift speed
    };
    let stars: Star[] = [];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round((w * h) / 6500 * density);
      stars = new Array(count).fill(0).map(() => {
        const depth = 0.3 + Math.random() * 0.7;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: (0.4 + Math.random() * 1.3) * depth,
          depth,
          tw: Math.random() * Math.PI * 2,
          twSpeed: 1.1 + Math.random() * 2.2,
          drift: (9 + Math.random() * 18) * depth,
        };
      });
    };

    let raf = 0;
    let last = performance.now();
    // smoothed pointer offset for parallax (eases toward target)
    let ox = 0;
    let oy = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const p = pointer.current;
      // target parallax offset: stars shift OPPOSITE the cursor
      const tx = p ? -p.nx * 26 : 0;
      const ty = p ? -p.ny * 26 : 0;
      ox += (tx - ox) * 0.05;
      oy += (ty - oy) * 0.05;

      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        if (!reduce) {
          s.tw += s.twSpeed * dt;
          s.y -= s.drift * dt;
          if (s.y < -2) {
            s.y = h + 2;
            s.x = Math.random() * w;
          }
        }
        const twinkle = 0.55 + 0.45 * Math.sin(s.tw);
        const px = s.x + ox * s.depth;
        const py = s.y + oy * s.depth;
        const alpha = (0.25 + 0.75 * s.depth) * twinkle;
        const tint = `${214 + s.depth * 40}, 226, 255`;

        // Soft glow halo — gives each star a luminous core rather than a flat dot.
        const glowR = s.r * 4;
        const glow = ctx.createRadialGradient(px, py, 0, px, py, glowR);
        glow.addColorStop(0, `rgba(${tint}, ${alpha})`);
        glow.addColorStop(0.35, `rgba(${tint}, ${alpha * 0.35})`);
        glow.addColorStop(1, `rgba(${tint}, 0)`);
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Bright pinpoint core.
        ctx.beginPath();
        ctx.arc(px, py, s.r * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();

        // 4-point sparkle (diffraction spikes) for the nearer, brighter stars —
        // this is what reads as "a real star" rather than a circle.
        if (s.depth > 0.65) {
          const spike = s.r * (3 + 2.5 * twinkle);
          const spikeA = alpha * 0.6 * (s.depth - 0.65) / 0.35;
          ctx.save();
          ctx.strokeStyle = `rgba(255, 255, 255, ${spikeA})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(px - spike, py);
          ctx.lineTo(px + spike, py);
          ctx.moveTo(px, py - spike);
          ctx.lineTo(px, py + spike);
          ctx.stroke();
          ctx.restore();
        }
      }

      raf = requestAnimationFrame(tick);
    };

    build();
    raf = requestAnimationFrame(tick);

    const onResize = () => build();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [pointer, density]);

  return <canvas ref={canvasRef} className="hero-stars" aria-hidden />;
}
