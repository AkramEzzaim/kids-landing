import type { ComponentType } from "react";

/**
 * Circular gradient icon badge (house style). Royal-blue gradient on dark,
 * soft blue tint on light. Used by bento cards, node diagram, iconed lists.
 */
export function IconBadge({
  icon: Icon,
  size = 44,
  tone = "blue",
}: {
  icon: ComponentType<{ size?: number; color?: string }>;
  size?: number;
  tone?: "blue" | "soft" | "navy";
}) {
  const bg: Record<string, string> = {
    blue: "linear-gradient(150deg, #3b6dff 0%, #1d3fd6 100%)",
    soft: "linear-gradient(150deg, #e3ecff 0%, #cdd9fb 100%)",
    navy: "linear-gradient(150deg, #16205f 0%, #0a0f4c 100%)",
  };
  const fg = tone === "soft" ? "#1d3fd6" : "#ffffff";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: 999,
        background: bg[tone],
        boxShadow:
          tone === "soft"
            ? "0 6px 16px -8px rgba(37,99,235,0.35)"
            : "0 8px 20px -8px rgba(29,63,214,0.6)",
        flexShrink: 0,
      }}
    >
      <Icon size={Math.round(size * 0.46)} color={fg} />
    </span>
  );
}
