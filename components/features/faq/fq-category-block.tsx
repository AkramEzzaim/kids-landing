"use client";

import { useEffect, useState } from "react";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { Eyebrow } from "@/components/core/eyebrow";
import { ScrollTrigger, useScrollReveal } from "@/lib/motion";
import { FqAccordionItem } from "./fq-accordion";
import type { FaqCategory } from "./_faq-data";

/** One numbered category: editorial header column + accordion index. */
export function FqCategoryBlock({ category }: { category: FaqCategory }) {
  const ref = useScrollReveal<HTMLElement>();
  const [open, setOpen] = useState<string | null>(null);

  // Deep link: /faq#<question-id> opens that row and scrolls to it.
  useEffect(() => {
    let refreshCleanup: (() => void) | undefined;

    const syncFromHash = () => {
      refreshCleanup?.();
      refreshCleanup = undefined;

      let hash = "";
      try {
        hash = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      if (!hash || !category.questions.some((q) => q.id === hash)) return;

      setOpen(hash);
      const scrollToRow = () =>
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });

      requestAnimationFrame(scrollToRow);
      const onRefresh = () => {
        scrollToRow();
        ScrollTrigger.removeEventListener("refresh", onRefresh);
      };
      ScrollTrigger.addEventListener("refresh", onRefresh);
      const fallback = window.setTimeout(scrollToRow, 900);
      refreshCleanup = () => {
        ScrollTrigger.removeEventListener("refresh", onRefresh);
        window.clearTimeout(fallback);
      };
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      refreshCleanup?.();
    };
  }, [category]);

  return (
    <section
      ref={ref}
      id={`cat-${category.id}`}
      className="relative overflow-clip rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy scroll-mt-24"
    >
      <PageRail className="grid gap-[clamp(28px,4vw,64px)] min-[900px]:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <header data-reveal className="min-[900px]:sticky min-[900px]:top-24 min-[900px]:self-start">
          <span
            aria-hidden
            className="block font-[family-name:var(--font-gotham)] text-[clamp(64px,8vw,104px)] font-bold leading-none tracking-[-0.04em] text-[rgba(37,99,235,0.12)]"
          >
            {category.num}
          </span>
          <div className="mt-2">
            <Eyebrow>Category {category.num}</Eyebrow>
          </div>
          <h2 className="m-0 mt-3 font-[family-name:var(--font-gotham)] text-[clamp(24px,3vw,34px)] !font-bold leading-[1.08] tracking-[-0.02em] text-navy">
            {category.title}
          </h2>
          <p className="mt-3 font-[family-name:var(--font-inter)] text-[13px] text-[var(--color-text-muted)] tabular-nums">
            {category.questions.length} questions
          </p>
        </header>

        <div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {category.questions.map((item, i) => (
              <FqAccordionItem
                key={item.id}
                id={item.id}
                num={`Q${String(i + 1).padStart(2, "0")}`}
                question={item.q}
                answer={item.a}
                isOpen={open === item.id}
                onToggle={() => setOpen(open === item.id ? null : item.id)}
              />
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {category.ctas.map((label) => (
              <Button key={label} variant="ghost">
                {label}
              </Button>
            ))}
          </div>
        </div>
      </PageRail>
    </section>
  );
}
