"use client";

import { useState } from "react";
import { FqHero } from "./fq-hero";
import { FqGrain } from "./fq-ui";

/** FAQ page shell — owns the matte ground, the grain pass, and search state. */
export function FqShell() {
  const [query, setQuery] = useState("");

  return (
    <div className="relative rounded-[var(--radius-section)] bg-[#06081C]">
      <FqHero query={query} onQueryChange={setQuery} />
      {/* FqSearchResults (Task 6) · FqIndexTrack (Task 7) · category blocks + FqMatrix (Tasks 3–4) · FqFinalCta (Task 5) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
        <FqGrain />
      </div>
    </div>
  );
}
