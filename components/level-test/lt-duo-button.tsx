"use client";

import type { LtTheme } from "./_lt-theme";

export function LtDuoButton({
  children,
  disabled,
  onClick,
  theme,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  theme: LtTheme;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`w-full max-w-[420px] rounded-2xl px-6 py-4 font-[family-name:var(--font-gotham)] text-[16px] font-bold tracking-[0.01em] transition-[transform,box-shadow] duration-150 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:active:translate-y-0 max-[699px]:max-w-none ${
        disabled ? theme.continueDisabled : theme.continueEnabled
      } ${className}`}
    >
      {children}
    </button>
  );
}
