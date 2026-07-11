/** Shared responsive class fragments for level-test steps. */
export const LT_MOBILE = {
  /** Full-width primary actions on narrow viewports. */
  ctaStack:
    "flex w-full flex-col gap-3 max-[639px]:[&_.button]:w-full max-[639px]:[&_button]:w-full max-[639px]:[&_a.button]:w-full",
  /** Prevent decorative card tilt from clipping on small screens. */
  cardFlat: "max-[959px]:rotate-0",
  /** Touch-friendly minimum tap height. */
  touchTarget: "min-h-[52px]",
  /** Sticky mobile footer padding clearance for quiz steps. */
  stickyFooterPad: "pb-[calc(88px+env(safe-area-inset-bottom,0px))] min-[700px]:pb-0",
} as const;
