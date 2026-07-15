"use client";

import type { IconType } from "react-icons";
import { PlayfulStar, SparkleDoodle, KidsStarShineStyles, SpaceStarfield } from "@/components/features/kids-shared/kids-space-decor";

/** Shared space section shell for the kids individual page. */
export const KIP_SPACE_SECTION =
  "relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#070f24_0%,#0c1f4a_22%,#1e3a8a_52%,#2563eb_78%,#3b82f6_100%)] py-[clamp(80px,10vw,120px)] text-white";

export function KidsIndividualSpaceBg({ density = 1.15 }: { density?: number }) {
  return (
    <>
      <KidsStarShineStyles />
      <SpaceStarfield density={density} sparkles palette="blue" shine className="opacity-55" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_70%_at_50%_0%,rgba(219,234,254,0.14)_0%,transparent_55%)]"
        aria-hidden
      />
    </>
  );
}

/** Soft floating panel — no borders, blob shadow only. */
export function SoftPanel({
  children,
  className = "",
  tint = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tint?: "default" | "sunny" | "split-left" | "split-right";
}) {
  const tints = {
    default: "bg-white/[0.09] shadow-[0_24px_64px_-28px_rgba(8,24,68,0.55)]",
    sunny: "bg-[linear-gradient(135deg,rgba(253,224,71,0.2)_0%,rgba(96,165,250,0.16)_55%,rgba(59,130,246,0.12)_100%)] shadow-[0_24px_64px_-24px_rgba(37,99,235,0.45)]",
    "split-left": "bg-[linear-gradient(145deg,rgba(59,130,246,0.28)_0%,rgba(37,99,235,0.14)_100%)] shadow-[0_20px_56px_-24px_rgba(29,78,216,0.5)]",
    "split-right": "bg-[linear-gradient(145deg,rgba(147,197,253,0.14)_0%,rgba(255,255,255,0.08)_100%)] shadow-[0_20px_56px_-24px_rgba(8,24,68,0.4)]",
  };

  return (
    <div
      className={`overflow-hidden rounded-[clamp(28px,3.5vw,40px)] backdrop-blur-md ${tints[tint]} ${className}`}
    >
      {children}
    </div>
  );
}

export type GlassListItem = {
  label: string;
  detail?: string;
  icon?: IconType;
};

/** Stacked soft bubbles — each row is its own card, zero borders. */
const BUBBLE_TINTS = [
  "bg-[linear-gradient(135deg,rgba(56,189,248,0.22)_0%,rgba(37,99,235,0.14)_100%)]",
  "bg-[linear-gradient(135deg,rgba(253,224,71,0.2)_0%,rgba(251,146,60,0.14)_100%)]",
  "bg-[linear-gradient(135deg,rgba(192,132,252,0.2)_0%,rgba(124,58,237,0.12)_100%)]",
  "bg-[linear-gradient(135deg,rgba(74,222,128,0.18)_0%,rgba(6,182,212,0.12)_100%)]",
  "bg-[linear-gradient(135deg,rgba(244,114,182,0.18)_0%,rgba(236,72,153,0.12)_100%)]",
  "bg-[linear-gradient(135deg,rgba(129,140,248,0.2)_0%,rgba(59,130,246,0.14)_100%)]",
] as const;

export function SoftBubbleList({ items }: { items: readonly GlassListItem[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
      {items.map((item, i) => {
        const Icon = item.icon;
        const num = String(i + 1).padStart(2, "0");
        const tint = BUBBLE_TINTS[i % BUBBLE_TINTS.length];
        const wobble = i % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.8deg]";

        return (
          <li
            key={item.label}
            className={`flex gap-4 rounded-[clamp(24px,3vw,32px)] ${tint} px-[clamp(18px,2.6vw,28px)] py-[clamp(16px,2.2vw,22px)] shadow-[0_14px_44px_-18px_rgba(8,24,68,0.55)] backdrop-blur-sm transition-transform duration-300 hover:scale-[1.02] hover:rotate-0 ${wobble}`}
          >
            <div className="flex shrink-0 flex-col items-center gap-1.5">
              {Icon ? (
                <span className="grid size-[clamp(44px,5vw,52px)] place-items-center rounded-full bg-white/28 text-white shadow-[0_6px_22px_rgba(37,99,235,0.35)]">
                  <Icon className="size-5" strokeWidth={2.2} aria-hidden />
                </span>
              ) : (
                <span className="grid size-[clamp(44px,5vw,52px)] place-items-center rounded-full bg-white/25 font-[family-name:var(--font-inter)] text-[12px] font-bold text-white shadow-[0_6px_22px_rgba(37,99,235,0.3)]">
                  {num}
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1 pt-1">
              <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(16px,1.65vw,19px)] font-bold capitalize leading-snug tracking-[-0.02em] text-white drop-shadow-[0_1px_4px_rgba(15,23,42,0.2)]">
                {item.label}
              </h3>
              {item.detail ? (
                <p className="mt-1.5 m-0 font-[family-name:var(--font-inter)] text-[clamp(14px,1.4vw,16px)] leading-[1.62] text-[#e0f2fe]/92">
                  {item.detail}
                </p>
              ) : null}
            </div>
            <SparkleDoodle className="size-4 shrink-0 self-start text-[#fde047]/80" aria-hidden />
          </li>
        );
      })}
    </ul>
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="m-0 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#bfdbfe]">
      {children}
    </p>
  );
}

/** Playful quote strip — sunny, borderless. */
export function SunnyQuote({ children }: { children: React.ReactNode }) {
  return (
    <SoftPanel tint="sunny" className="relative p-[clamp(22px,3vw,32px)]">
      <PlayfulStar className="pointer-events-none absolute right-5 top-4 size-5 text-[#fde047]/80" aria-hidden />
      <SparkleDoodle className="pointer-events-none absolute bottom-4 left-5 size-4 text-white/50" aria-hidden />
      <p className="relative m-0 max-w-[52ch] font-[family-name:var(--font-gotham)] text-[clamp(17px,1.8vw,21px)] font-bold leading-[1.38] tracking-[-0.02em] text-white">
        {children}
      </p>
    </SoftPanel>
  );
}
