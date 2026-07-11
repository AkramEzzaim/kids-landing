"use client";

import { useRef } from "react";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import type { LtTheme } from "./_lt-theme";

registerGsap();

export function LtDuoProgress({
  value,
  max,
  theme,
  label,
}: {
  value: number;
  max: number;
  theme: LtTheme;
  label?: string;
}) {
  const fillRef = useRef<HTMLDivElement>(null);
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  useGSAP(
    () => {
      if (!fillRef.current) return;
      gsap.to(fillRef.current, {
        width: `${pct}%`,
        duration: 0.55,
        ease: "power2.out",
      });
    },
    { dependencies: [pct] },
  );

  return (
    <div className="w-full">
      {label ? (
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="font-[family-name:var(--font-inter)] text-[13px] font-semibold text-navy">
            {label}
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[13px] font-medium tabular-nums text-[var(--color-text-muted)]">
            {value}/{max}
          </span>
        </div>
      ) : null}
      <div
        className={`h-[14px] w-full overflow-hidden rounded-full ${theme.progressTrack}`}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          ref={fillRef}
          className={`lt-duo-progress-fill h-full rounded-full ${theme.progressFill}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
