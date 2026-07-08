"use client";

import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import { Button } from "@/components/ui/button";
import { PageRail } from "@/components/ui/page-rail";
import { useScrollReveal } from "@/lib/motion";

export function WbFinalCta() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(96px,12vw,150px)] text-white"
    >
      <PageRail className="flex flex-col items-center text-center">
        <HedCursorEntry
          as="h2"
          align="center"
          tone="dark"
          lead="Choose the"
          accent="system."
          size="clamp(32px, 5vw, 56px)"
        />
        <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap justify-center gap-3.5">
          <Button variant="primary">Get Started</Button>
          <Button variant="ghost" dark>
            Test Your Level
          </Button>
        </div>
      </PageRail>
    </section>
  );
}
