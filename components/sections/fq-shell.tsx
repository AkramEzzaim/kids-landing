"use client";

import { Fragment, useState } from "react";
import { FqHero } from "./fq-hero";
import { FqGrain } from "./fq-ui";
import { FqJumpList } from "./fq-jump-list";
import { FqIndexTrack } from "./fq-index-track";
import { FqCategoryBlock } from "./fq-category-block";
import { FqMatrix } from "./fq-matrix";
import { FqFinalCta } from "./fq-final-cta";
import { FqSearchResults } from "./fq-search-results";
import { FAQ_CATEGORIES } from "./_faq-data";

/** FAQ page shell — owns the matte ground, the grain pass, and search state. */
export function FqShell() {
  const [query, setQuery] = useState("");

  return (
    <div className="relative rounded-[var(--radius-section)] bg-[#06081C]">
      <FqHero query={query} onQueryChange={setQuery} />
      <FqSearchResults query={query} />
      <FqIndexTrack />
      <FqJumpList />
      {FAQ_CATEGORIES.map((cat) => (
        <Fragment key={cat.id}>
          <FqCategoryBlock category={cat} />
          {cat.id === "courses-formats" && <FqMatrix />}
        </Fragment>
      ))}
      <FqFinalCta />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
        <FqGrain />
      </div>
    </div>
  );
}
