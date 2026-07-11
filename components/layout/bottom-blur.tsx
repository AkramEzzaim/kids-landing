"use client";

import { usePathname } from "next/navigation";
import { GradualBlur } from "@/components/effects/gradual-blur";

/** Viewport-bottom edge blur — hidden on immersive flows like the level test. */
export function BottomBlur() {
  const pathname = usePathname();
  if (pathname?.startsWith("/level-test")) return null;

  return (
    <GradualBlur
      target="page"
      position="bottom"
      height="7rem"
      strength={2}
      divCount={5}
      curve="bezier"
      exponential
      opacity={1}
      zIndex={900}
      className="motion-reduce:hidden"
    />
  );
}
