"use client";

import { useRef } from "react";
import type { IconType } from "react-icons";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";

registerGsap();

/** Animated chip row for mobile landing — bounce + stagger on enter. */
export function LtMobileChipRow({
  chips,
}: {
  chips: { icon: IconType; text: string }[];
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const row = rowRef.current;
      if (!row) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const pills = gsap.utils.toArray<HTMLElement>(row.children);
      gsap.fromTo(
        pills,
        { autoAlpha: 0, y: 16, scale: 0.92 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: M.durFast,
          stagger: 0.08,
          ease: "back.out(1.35)",
          delay: 0.45,
        },
      );

      pills.forEach((pill, i) => {
        gsap.to(pill, {
          y: -6,
          duration: 2.2 + i * 0.25,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 0.9 + i * 0.15,
        });
      });
    },
    { scope: rowRef },
  );

  return (
    <div ref={rowRef} className="mt-5 flex flex-wrap justify-center gap-2 min-[900px]:hidden">
      {chips.map((chip) => {
        const Icon = chip.icon;
        return (
          <span
            key={chip.text}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(160,178,255,0.28)] bg-[rgba(217,228,252,0.12)] px-3 py-1.5 font-[family-name:var(--font-inter)] text-[11px] font-semibold text-[#dfe6ff] will-change-transform"
          >
            <Icon className="size-3.5 shrink-0" aria-hidden />
            {chip.text}
          </span>
        );
      })}
    </div>
  );
}
