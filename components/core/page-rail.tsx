import { forwardRef, type ReactNode } from "react";

/** Shared page content rail — one max-width + padding for hero, sections, footer. */
export const PAGE_RAIL_MAX = 1280;
export const PAGE_RAIL_CLASS =
  "mx-auto w-full max-w-[1280px] px-[clamp(20px,4vw,48px)]";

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
