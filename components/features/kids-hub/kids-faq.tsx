"use client";

import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { Eyebrow } from "@/components/core/eyebrow";
import { PageRail } from "@/components/core/page-rail";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { KIDS_FAQ } from "@/components/features/kids-hub/_kids-data";
import { useScrollReveal } from "@/lib/motion";

export function KidsFaq() {
  const ref = useScrollReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(96px,12vw,150px)] text-navy"
    >
      <PageRail className="relative z-[1] max-w-[860px]">
        <div data-reveal className="max-w-[640px]">
          <div className="mb-4">
            <Eyebrow tick={false}>Questions</Eyebrow>
          </div>
          <HedCursorEntry
            lead="A few clear answers before you "
            accent="decide."
            size="clamp(28px, 4vw, 46px)"
          />
          <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.6] text-[var(--color-text-muted)]">
            If the structure already feels right, go straight to Get Started.
          </p>
        </div>

        <ul className="mt-[clamp(36px,4vw,52px)] m-0 flex list-none flex-col gap-3 p-0">
          {KIDS_FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <li
                key={item.q}
                data-reveal
                className="overflow-hidden rounded-[18px] border border-[rgba(10,15,76,0.08)] bg-white/80 backdrop-blur-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-[family-name:var(--font-gotham)] text-[clamp(15px,1.6vw,18px)] font-bold text-navy">
                    {item.q}
                  </span>
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full bg-[rgba(37,99,235,0.08)] text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <LuPlus className="size-[15px]" strokeWidth={2.5} aria-hidden />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 font-[family-name:var(--font-inter)] text-[15px] leading-[1.6] text-[var(--color-text-muted)]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </PageRail>
    </section>
  );
}
