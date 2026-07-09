"use client";

import { PageRail } from "@/components/ui/page-rail";
import { FAQ_CATEGORIES } from "./_faq-data";
import { MONO } from "./fq-ui";

export function FqJumpList() {
  return (
    <nav
      aria-label="Jump to category"
      className="border-b border-[rgba(140,156,220,0.20)] py-[clamp(28px,4vw,44px)]"
    >
      <PageRail>
        <ol className="m-0 flex list-none flex-col p-0 min-[900px]:flex-row min-[900px]:flex-wrap min-[900px]:gap-x-8 min-[900px]:gap-y-3">
          {FAQ_CATEGORIES.map((cat) => (
            <li
              key={cat.id}
              className="border-b border-[rgba(140,156,220,0.20)] min-[900px]:border-none"
            >
              <a
                href={`#cat-${cat.id}`}
                className={`${MONO} flex items-baseline gap-3 py-4 text-[#AAB2E0] transition-colors hover:text-[#EAEEFC] focus-visible:outline-2 focus-visible:outline-primary min-[900px]:py-0`}
              >
                <span className="text-primary">{cat.num}</span>
                <span>{cat.title}</span>
                <span className="text-[#5A5F8A] max-[899px]:ml-auto">
                  {cat.questions.length} questions
                </span>
              </a>
            </li>
          ))}
        </ol>
      </PageRail>
    </nav>
  );
}
