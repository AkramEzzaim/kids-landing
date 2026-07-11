import Link from "next/link";

/**
 * Brand CTA pill — circular filler reveal on hover with sliding label.
 * Hover classes are toggled globally by ButtonHoverInit.
 * Pass `href` to render as a Next.js Link with the same skin.
 */
export function Button({
  children,
  variant = "primary",
  dark = false,
  className = "",
  href,
  ...props
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  /** Ghost on dark bands (hero). */
  dark?: boolean;
  className?: string;
  href?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  const classes = [
    "rounded-full",
    variant === "ghost" && "b",
    variant === "ghost" && dark && "button--dark",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="button__text">{children}</span>
      <div className="button__filler" aria-hidden />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {inner}
    </button>
  );
}
