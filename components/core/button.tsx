import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";

/**
 * Brand CTA pill — circular filler reveal on hover with sliding label.
 * Hover classes are toggled globally by ButtonHoverInit.
 * Pass `href` to render as a Next.js Link with the same skin.
 *
 * Icon: primary buttons show a trailing 45° arrow by default. Pass a custom
 * `icon` to override the glyph, or `icon={null}` to remove it. The icon lives
 * inside `.button__text`, so it slides and recolors with the label on hover.
 */
export function Button({
  children,
  variant = "primary",
  dark = false,
  className = "",
  href,
  icon,
  ...props
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  /** Ghost on dark bands (hero). */
  dark?: boolean;
  className?: string;
  href?: string;
  /** Trailing icon. Omit → default arrow on primary; `null` → no icon. */
  icon?: React.ReactNode | null;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  const classes = [
    "rounded-full",
    variant === "ghost" && "b",
    variant === "ghost" && dark && "button--dark",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const resolvedIcon =
    icon !== undefined
      ? icon
      : variant === "primary"
        ? <LuArrowUpRight className="size-[1.1em] shrink-0" aria-hidden />
        : null;

  const inner = (
    <>
      <span className="button__text">
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          {children}
          {resolvedIcon}
        </span>
      </span>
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
