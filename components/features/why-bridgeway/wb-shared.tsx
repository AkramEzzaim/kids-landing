import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";

/**
 * Shared building blocks for the Why Bridgeway page.
 *
 * WbTagline — small navy uppercase section label (the Figma "tagline").
 * WbCtaRow  — the inline CTA pair, using the same shared <Button> component
 *             as the hero: a solid "primary" pill and a "ghost" pill. Pass
 *             `dark` on dark-toned sections so the ghost matches the hero.
 */

export function WbTagline({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-[family-name:var(--font-inter)] text-[13px] font-semibold uppercase tracking-[0.16em] text-navy">
      {children}
    </span>
  );
}

/**
 * Standard light-section header: tagline + large two-tone title on the left,
 * then the body paragraph + CTA row always set to the right (the design's
 * off-axis sub-block — title left, subtitle right).
 */
export function WbSectionHead({
  tagline,
  title,
  body,
  cta,
}: {
  tagline: React.ReactNode;
  /** The title — a caret headline (<CaretScrub>), left-aligned. */
  title: React.ReactNode;
  /** The subtitle — a caret body line (<CaretScrub as="p">), set to the right. */
  body: React.ReactNode;
  cta?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[clamp(28px,4vw,48px)]">
      <div data-reveal>
        <WbTagline>{tagline}</WbTagline>
      </div>
      {/* Title left; body + CTA always pushed to the right half. */}
      <div>{title}</div>
      <div className="min-[900px]:pl-[45%]">
        {body}
        {cta ? (
          <div data-reveal className="mt-7">
            {cta}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Shared body-copy styling for the caret subtitle under a section head. */
export const WB_SUBTITLE_STYLE = {
  fontFamily: "var(--font-inter), sans-serif",
  fontWeight: 400,
  letterSpacing: "normal",
  lineHeight: 1.4,
} as const;
export const WB_SUBTITLE_SIZE = "clamp(17px, 1.6vw, 22px)";

type Secondary = "see-how" | "test-level";

const SECONDARY: Record<Secondary, { label: string; href: string }> = {
  "see-how": { label: "See how it works", href: "#system-flow" },
  "test-level": { label: "Test your level", href: LEVEL_TEST_HREF },
};

export function WbCtaRow({
  secondary = "see-how",
  className = "",
  dark = false,
}: {
  secondary?: Secondary;
  className?: string;
  /** Ghost pill styled for dark-toned sections (matches the hero). */
  dark?: boolean;
}) {
  const sec = SECONDARY[secondary];
  return (
    <div className={`flex flex-wrap items-center gap-3.5 ${className}`}>
      <Button variant="primary" href="#final-cta">
        Get Started
      </Button>
      <Button variant="ghost" dark={dark} href={sec.href}>
        {sec.label}
      </Button>
    </div>
  );
}
