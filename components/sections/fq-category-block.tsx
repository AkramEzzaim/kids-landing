"use client";

import { useEffect, useState } from "react";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/lib/motion";
import { FqAccordionItem } from "./fq-accordion";
import { MONO } from "./fq-ui";
import type { FaqCategory } from "./_faq-data";

/** One numbered category: editorial header column + accordion index. */
export function FqCategoryBlock({ category }: { category: FaqCategory }) {
  const ref = useScrollReveal<HTMLElement>();
  const [open, setOpen] = useState<string | null>(null);

  // Deep link: /faq#<question-id> opens that row and scrolls to it.
  useEffect(() => {
    let hash = "";
    try {
      hash = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    if (!hash) return;
    if (category.questions.some((q) => q.id === hash)) {
      setOpen(hash);
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ block: "start" });
      });
    }
  }, [category]);

  return (
    <section
      ref={ref}
      id={`cat-${category.id}`}
      className="scroll-mt-24 border-b border-[rgba(140,156,220,0.20)] py-[clamp(56px,8vw,96px)]"
    >
      <PageRail className="grid gap-[clamp(28px,4vw,64px)] min-[900px]:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <header data-reveal className="min-[900px]:sticky min-[900px]:top-24 min-[900px]:self-start">
          <p className={`${MONO} text-primary`}>{category.num}</p>
          <h2 className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(24px,3vw,34px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#EAEEFC]">
            {category.title}
          </h2>
          <p className={`${MONO} mt-4 text-[#5A5F8A]`}>{category.questions.length} questions</p>
        </header>

        <div>
          <ul data-reveal className="m-0 list-none border-t border-[rgba(140,156,220,0.20)] p-0">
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
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            {category.ctas.map((label) => (
              <Button key={label} variant="ghost" dark>
                {label}
              </Button>
            ))}
          </div>
        </div>
      </PageRail>
    </section>
  );
}
