"use client";

import { LuArrowUpRight } from "react-icons/lu";

/**
 * Brand CTA pill — primary fill, white circle + diagonal arrow on the right.
 * Ghost keeps the same anatomy on light/dark bands.
 *
 * Optional `dark` for ghost on navy hero. `noLift` disables hover lift.
 */
export function Button({
  children,
  variant = "primary",
  arrow = true,
  dark = false,
  noLift = false,
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  arrow?: boolean;
  dark?: boolean;
  /** Disable hover translate. */
  noLift?: boolean;
}) {
  const isPrimary = variant === "primary";

  return (
    <button
      type="button"
      className={[
        "group relative isolate inline-flex cursor-pointer items-center gap-3 overflow-hidden whitespace-nowrap rounded-full border py-2 pl-6 pr-2 font-inter text-[15px] font-medium leading-none transition-[transform,box-shadow,background-color,border-color,color] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        isPrimary
          ? "border-transparent bg-primary text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.5)] hover:bg-[#2f6df0]"
          : dark
            ? "border-[rgba(197,200,236,0.45)] bg-transparent text-[#e8ecff] hover:border-blue-soft hover:text-white"
            : "border-blue-muted bg-white text-navy hover:border-primary hover:bg-blue-soft",
        !noLift &&
          "hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(37,99,235,0.45)]",
      ].join(" ")}
    >
      <span className="relative z-[1]">{children}</span>
      {arrow && (
        <span
          className={[
            "relative z-[1] grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-primary transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
            !noLift && "group-hover:scale-[1.06]",
          ].join(" ")}
        >
          <LuArrowUpRight size={18} strokeWidth={2} />
        </span>
      )}
    </button>
  );
}
