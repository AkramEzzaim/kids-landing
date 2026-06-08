/**
 * Brand CTA pill — circular filler reveal on hover with sliding label.
 * Hover classes are toggled globally by ButtonHoverInit.
 */
export function Button({
  children,
  variant = "primary",
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  /** Ghost on dark bands (hero). */
  dark?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={[
        "rounded-full",
        variant === "ghost" && "b",
        variant === "ghost" && dark && "button--dark",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="button__text">{children}</span>
      <div className="button__filler" aria-hidden />
    </button>
  );
}
