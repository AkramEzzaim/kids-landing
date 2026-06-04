import type { CSSProperties, ReactNode } from "react";

/**
 * Two-tone Gotham headline (house style). `lead` renders in the base tone,
 * `accent` in royal blue (light mode) or light periwinkle (dark mode).
 * Optional `indent` pushes the accent line right for the staggered look.
 */
export function HedTwoTone({
  lead,
  accent,
  dark = false,
  indent = false,
  size = "clamp(30px, 5vw, 56px)",
  as: As = "h2",
  align = "left",
  style,
}: {
  lead: ReactNode;
  accent: ReactNode;
  dark?: boolean;
  indent?: boolean;
  size?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  style?: CSSProperties;
}) {
  const base = dark ? "#f3f6ff" : "var(--color-navy)";
  const acc = dark ? "#8ea6ff" : "var(--color-primary)";
  return (
    <As
      style={{
        fontFamily: "var(--font-gotham), sans-serif",
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: "-0.02em",
        color: base,
        margin: 0,
        textAlign: align,
        ...style,
      }}
    >
      {lead}{" "}
      <span
        style={{
          color: acc,
          display: indent ? "block" : "inline",
          marginLeft: indent ? "clamp(20px, 8vw, 120px)" : 0,
        }}
      >
        {accent}
      </span>
    </As>
  );
}
