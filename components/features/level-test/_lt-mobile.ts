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
  /** Easier scroll-reveal trigger on small viewports. */
  scrollRevealStart: "top 88%",
  /** Branded step card — landing tile / Duolingo-style depth. */
  stepCard:
    "rounded-[28px] border-[3px] border-white bg-white p-[clamp(22px,4vw,36px)] shadow-[0_8px_0_#dbeafe,0_24px_48px_-32px_rgba(37,99,235,0.22)]",
  stepCardKids:
    "rounded-[28px] border-[4px] border-white bg-white p-[clamp(22px,4vw,36px)] shadow-[0_10px_0_#bfdbfe,0_24px_48px_-32px_rgba(37,99,235,0.28)]",
  inputBase:
    "h-[52px] w-full rounded-2xl border-2 bg-white px-4 font-[family-name:var(--font-inter)] text-[16px] text-navy outline-none transition-[border-color,box-shadow] focus:ring-2",
  inputKids:
    "border-[#93c5fd] shadow-[0_3px_0_#dbeafe] focus:border-primary focus:ring-[rgba(37,99,235,0.2)]",
  inputDefault:
    "border-[#e3e8f4] shadow-[0_3px_0_#eef3ff] focus:border-primary focus:ring-[rgba(37,99,235,0.2)]",
  /** Full-viewport level-test band with rounded section corners. */
  section:
    "relative flex min-h-[100svh] w-full flex-col overflow-hidden rounded-[var(--radius-section)]",
  /** Hero band — edge-to-edge, 100svh, bottom corners only (see .lt-section-hero). */
  sectionHero:
    "relative flex h-[100svh] min-h-[100svh] shrink-0 flex-col overflow-hidden lt-section-hero",
  /** Centered content within a full-viewport band. */
  sectionCenter:
    "relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden rounded-[var(--radius-section)]",
} as const;
