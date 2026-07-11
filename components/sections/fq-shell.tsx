"use client";

import { Fragment, useState } from "react";
import { FqHero } from "./fq-hero";
import { FqJumpList } from "./fq-jump-list";
import { FqIndexTrack } from "./fq-index-track";
import { FqCategoryBlock } from "./fq-category-block";
import { FqMatrix } from "./fq-matrix";
import { FqFinalCta } from "./fq-final-cta";
import { FqFloatingNav } from "./fq-floating-nav";
import { FqSearchResults } from "./fq-search-results";
import { FAQ_CATEGORIES } from "./_faq-data";

/**
 * FAQ page shell — owns search state. Returns a Fragment so each section is a
 * direct child of main.page-stack (white page field + --page-stack-gap reveal
 * each section's rounded corners, like every other page).
 */
export function FqShell() {
  const [query, setQuery] = useState("");

  return (
    <>
      <FqFloatingNav />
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
    </>
  );
}
