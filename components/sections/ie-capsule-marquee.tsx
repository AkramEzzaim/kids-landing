"use client";

import { CapsuleMarquee } from "@/components/patterns/capsule-marquee";

/* ============================================================
   Marquee interstitial — Capsule MarqueeSticky band between
   intensive sections. Giant ghost type on navy.
   ============================================================ */

export function IeCapsuleMarquee({
  text = "Five weeks. Five classes.",
}: {
  text?: string;
}) {
  return (
    <div className="relative overflow-hidden bg-[#0a0f4c]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_50%,rgba(37,99,235,0.12)_0%,transparent_70%)]"
        aria-hidden
      />
      <div className="relative z-[1] px-[clamp(20px,4vw,48px)] pt-[clamp(24px,3vw,36px)]">
        <p className="m-0 font-[family-name:var(--font-inter)] text-[11px] font-semibold tracking-[0.2em] text-[#8ea6ff] uppercase">
          The intensive rhythm
        </p>
      </div>
      <CapsuleMarquee text={text} />
    </div>
  );
}
