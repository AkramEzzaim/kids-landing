"use client";

import { Eyebrow } from "@/components/core/eyebrow";
import { PageRail } from "@/components/core/page-rail";
import { FAQ_CATEGORIES } from "./_faq-data";
import { LABEL } from "./fq-ui";

export function FqJumpList() {
  return (
    <nav
      aria-label="Jump to category"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[var(--color-bg)] py-[clamp(40px,6vw,64px)] text-navy lg:hidden"
    >
      <PageRail>
        <Eyebrow>Jump to category</Eyebrow>
        <ol className="m-0 mt-6 flex list-none flex-wrap gap-2.5 p-0">
          {FAQ_CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <a
                href={`#cat-${cat.id}`}
                className="inline-flex items-baseline gap-2.5 rounded-full border border-[rgba(10,15,76,0.08)] bg-white px-4 py-2.5 transition-colors hover:border-[rgba(37,99,235,0.35)] focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className={`${LABEL} text-primary tabular-nums`}>{cat.num}</span>
                <span className="font-[family-name:var(--font-inter)] text-[14px] font-semibold text-navy">
                  {cat.title}
                </span>
                <span className="font-[family-name:var(--font-inter)] text-[12px] text-[var(--color-text-muted)] tabular-nums">
                  {cat.questions.length}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </PageRail>
    </nav>
  );
}
