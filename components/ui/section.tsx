import type { CSSProperties, ReactNode } from "react";

/**
 * Real-site section wrapper. Owns background tone + vertical rhythm.
 *   light → white · tint → soft blue wash · dark → navy gradient
 * Pair with <Container> for the centered, responsive content column.
 */
export function Section({
  tone = "light",
  id,
  children,
  style,
}: {
  tone?: "light" | "tint" | "dark";
  id?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  const bg: Record<string, string> = {
    light: "var(--color-bg)",
    tint: "linear-gradient(180deg, #f3f6ff 0%, #e9eefc 100%)",
    dark: "linear-gradient(180deg, #0a0f4c 0%, #00053e 100%)",
  };
  return (
    <section
      id={id}
      className="relative overflow-hidden rounded-[var(--radius-section)]"
      style={{
        background: bg[tone],
        color: tone === "dark" ? "#eaeefc" : "var(--color-text)",
        padding: "clamp(72px, 10vw, 130px) 0",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

/** Centered, max-width, fluid-padding content column. */
export function Container({
  children,
  max = 1180,
  style,
}: {
  children: ReactNode;
  max?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        maxWidth: max,
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 80px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
