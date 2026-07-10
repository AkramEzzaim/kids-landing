"use client";

import type { ReactNode } from "react";
import { LuPlus } from "react-icons/lu";
import { ScrollTrigger } from "@/lib/motion";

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
    <li id={id} className="scroll-mt-28 border-b border-[rgba(140,156,220,0.20)]">
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-baseline gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#5A5F8A] tabular-nums">
            {num}
          </span>
          <span className="flex-1 font-[family-name:var(--font-gotham)] text-[clamp(15px,1.7vw,18px)] font-medium leading-[1.35] text-[#EAEEFC]">
            {renderText(question)}
          </span>
          <span
            aria-hidden
            className={`grid size-6 shrink-0 translate-y-[3px] place-items-center border transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen
                ? "rotate-45 border-primary text-primary"
                : "border-[rgba(140,156,220,0.20)] text-[#AAB2E0]"
            }`}
          >
            <LuPlus className="size-3.5" strokeWidth={1.5} />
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
            className={`mb-6 flex flex-col gap-3 border-l pl-5 ${
              isOpen ? "border-primary" : "border-transparent"
            }`}
          >
            {answer.map((paragraph) => (
              <p
                key={paragraph}
                className="m-0 font-[family-name:var(--font-inter)] text-[15px] leading-[1.65] text-[#AAB2E0]"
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
