"use client";

import type { ReactNode } from "react";
import { LuPlus } from "react-icons/lu";
import { ScrollTrigger } from "@/lib/motion";
import { LABEL } from "./fq-ui";

/** One index row. Answer stays in the DOM when collapsed (SEO + AI citation). */
export function FqAccordionItem({
  id,
  num,
  question,
  answer,
  isOpen,
  onToggle,
  renderText = (text) => text,
}: {
  id: string;
  num: string;
  question: string;
  answer: string[];
  isOpen: boolean;
  onToggle: () => void;
  /** Search highlight hook — wraps matched substrings. */
  renderText?: (text: string) => ReactNode;
}) {
  return (
    <li
      id={id}
      className="overflow-hidden rounded-[18px] border border-[rgba(10,15,76,0.08)] bg-white/80 backdrop-blur-sm scroll-mt-28"
    >
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className={`${LABEL} text-[11px] text-primary/70 tabular-nums`}>{num}</span>
          <span className="flex-1 font-[family-name:var(--font-gotham)] text-[clamp(15px,1.6vw,18px)] font-bold text-navy">
            {renderText(question)}
          </span>
          <span
            aria-hidden
            className={`grid size-7 shrink-0 place-items-center rounded-full bg-[rgba(37,99,235,0.08)] text-primary transition-transform duration-300 ${
              isOpen ? "rotate-45" : "rotate-0"
            }`}
          >
            <LuPlus className="size-[15px]" strokeWidth={2.5} aria-hidden />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && event.propertyName === "grid-template-rows") {
            ScrollTrigger.refresh();
          }
        }}
        className={`grid transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`mx-6 mb-5 flex flex-col gap-3 border-l-2 pl-4 ${
              isOpen ? "border-primary" : "border-transparent"
            }`}
          >
            {answer.map((paragraph) => (
              <p
                key={paragraph}
                className="m-0 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]"
              >
                {renderText(paragraph)}
              </p>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}
