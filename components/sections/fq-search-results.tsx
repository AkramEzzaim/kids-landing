"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { PageRail } from "@/components/ui/page-rail";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ScrollTrigger } from "@/lib/motion";
import { FAQ_CATEGORIES } from "./_faq-data";
import { FqAccordionItem } from "./fq-accordion";
import { LABEL } from "./fq-ui";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlight(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "ig"));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="bg-transparent font-semibold text-primary">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Live results — the sub-5-second path to any answer. */
export function FqSearchResults({ query }: { query: string }) {
  const active = query.trim().length >= 2;
  const [open, setOpen] = useState<string | null>(null);

  const groups = useMemo(() => {
    if (!active) return [];
    const q = query.trim().toLowerCase();
    return FAQ_CATEGORIES.map((cat) => ({
      cat,
      hits: cat.questions.filter((item) =>
        (item.q + " " + item.a.join(" ")).toLowerCase().includes(q),
      ),
    })).filter((group) => group.hits.length > 0);
  }, [query, active]);

  const count = groups.reduce((n, g) => n + g.hits.length, 0);

  // The panel changes page height above pinned sections — re-measure them.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [active, count]);

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {active ? `${count} answers found` : ""}
      </p>
      {active && (
        <section
          aria-label="Search results"
          className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(48px,7vw,80px)] text-navy"
        >
          <PageRail className="max-w-[880px]">
            <Eyebrow>{count} answers found</Eyebrow>
            {count === 0 ? (
              <p className="mt-6 font-[family-name:var(--font-inter)] text-[16px] leading-[1.65] text-[var(--color-text-muted)]">
                No matches in the index. Try a shorter term, or ask us directly on WhatsApp.
              </p>
            ) : (
              groups.map(({ cat, hits }) => (
                <div key={cat.id} className="mt-10">
                  <p className={`${LABEL} text-primary tabular-nums`}>
                    {cat.num} · {cat.title}
                  </p>
                  <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
                    {hits.map((item) => (
                      <FqAccordionItem
                        key={item.id}
                        id={`result-${item.id}`}
                        num={cat.num}
                        question={item.q}
                        answer={item.a}
                        isOpen={open === item.id}
                        onToggle={() => setOpen(open === item.id ? null : item.id)}
                        renderText={(text) => highlight(text, query)}
                      />
                    ))}
                  </ul>
                </div>
              ))
            )}
          </PageRail>
        </section>
      )}
    </>
  );
}
