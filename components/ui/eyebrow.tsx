/**
 * Section eyebrow — small uppercase label above a heading. Optional leading
 * tick mark for the "blueprint" technical feel; `dark` for navy bands.
 */
export function Eyebrow({
  children,
  dark = false,
  tick = true,
}: {
  children: React.ReactNode;
  dark?: boolean;
  tick?: boolean;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: 13,
        fontWeight: 500,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: dark ? "#9aa0d8" : "var(--color-primary)",
      }}
    >
      {tick && (
        <span
          style={{
            width: 24,
            height: 1,
            background: dark ? "#9aa0d8" : "var(--color-primary)",
            display: "inline-block",
          }}
        />
      )}
      {children}
    </span>
  );
}
