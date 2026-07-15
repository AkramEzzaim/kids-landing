import { forwardRef, type ReactNode } from "react";

/** Shared page content rail — one max-width + padding for hero, sections, footer. */
export const PAGE_RAIL_MAX = 1440;
export const PAGE_RAIL_CLASS =
  "mx-auto w-full max-w-[1440px] px-[clamp(16px,2.5vw,28px)]";

export const PageRail = forwardRef<
  HTMLDivElement,
  { children: ReactNode; className?: string }
>(function PageRail({ children, className = "" }, ref) {
  return (
    <div ref={ref} className={`${PAGE_RAIL_CLASS} ${className}`.trim()}>
      {children}
    </div>
  );
});
