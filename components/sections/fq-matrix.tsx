"use client";

import { useRef } from "react";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { Eyebrow } from "@/components/core/eyebrow";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { registerGsap, gsap, useMotionMedia, pinnedTimeline } from "@/lib/motion";
import { COURSE_MATRIX } from "./_faq-data";
import { LABEL } from "./fq-ui";

registerGsap();

/** Course matrix — stacking segment cards on scroll (desktop), table otherwise. */
export function FqMatrix() {
  const root = useRef<HTMLElement>(null);

  useMotionMedia(root, {
    desktop: () => {
      const wrap = root.current!.querySelector<HTMLElement>(".fq-stack-wrap");
      const cards = gsap.utils.toArray<HTMLElement>(".fq-stack-card", root.current!);
      if (!wrap || cards.length < 2) return;

      return pinnedTimeline({
        trigger: wrap,
        end: "+=" + cards.length * 400,
        scrub: 1,
        anticipatePin: 0,
        build: (tl) => {
          cards.forEach((card, i) => {
            if (i === 0) return;
            tl.from(card, { yPercent: 40, autoAlpha: 0, ease: "none" }, i).to(
              cards[i - 1],
              { scale: 0.94, yPercent: -4, ease: "none" },
              i,
            );
          });
        },
      });
    },
    // a11y fix: the pinned deck was already CSS-gated to desktop+motion
    // (`min-[900px]:motion-safe:grid`) with the table as its sibling fallback
    // (`min-[900px]:motion-safe:hidden`), but that parity lived only in
    // Tailwind class strings, decoupled from the JS pin's own gate. Make the
    // swap explicit here too so a desktop reduced-motion visitor is
    // guaranteed the readable table without depending on class-string sync.
    static: () => {
      const wrap = root.current?.querySelector<HTMLElement>(".fq-stack-wrap");
      if (!wrap) return;
      const fallback = wrap.nextElementSibling as HTMLElement | null;
      gsap.set(wrap, { display: "none" });
      if (fallback) gsap.set(fallback, { display: "block" });
    },
  });

  return (
    <section
      ref={root}
      id="faq-matrix"
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] py-[clamp(80px,10vw,120px)] text-white"
    >
      <DarkBandStars density={0.7} />

      <PageRail className="relative z-[1]">
        <header className="max-w-[640px]">
          <Eyebrow dark>Course matrix</Eyebrow>
          <h2 className="m-0 mt-3 font-[family-name:var(--font-gotham)] text-[clamp(28px,4vw,46px)] !font-bold leading-[1.08] tracking-[-0.02em] text-[#f3f6ff]">
            Every course, <span className="text-[#7da0ff]">side by side</span>
          </h2>
        </header>
      </PageRail>

      {/* Desktop + motion: the deck */}
      <div className="fq-stack-wrap hidden min-h-screen place-items-center min-[900px]:motion-safe:grid">
        <PageRail className="relative z-[1] grid w-full">
          <div className="grid [&>*]:[grid-area:1/1]">
            {COURSE_MATRIX.segments.map((seg, i) => (
              <article
                key={seg.id}
                className="fq-stack-card rounded-[28px] bg-white p-[clamp(24px,3vw,40px)] text-navy shadow-[0_30px_60px_-25px_rgba(10,15,76,0.45)] ring-1 ring-[rgba(10,15,76,0.06)]"
              >
                <div className="flex items-baseline justify-between border-b border-[rgba(10,15,76,0.08)] pb-5">
                  <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.2vw,28px)] !font-bold text-navy">
                    {seg.title}
                  </h3>
                  <span className={`${LABEL} text-[var(--color-text-muted)] tabular-nums`}>
                    {String(i + 1).padStart(2, "0")}/0{COURSE_MATRIX.segments.length}
                  </span>
                </div>
                <dl className="m-0 grid grid-cols-2 gap-x-8">
                  {COURSE_MATRIX.rowLabels.map((label, r) => (
                    <div
                      key={label}
                      className="flex items-baseline justify-between gap-6 border-b border-[rgba(10,15,76,0.06)] py-3"
                    >
                      <dt className={`${LABEL} text-[11px] text-[var(--color-text-muted)]`}>
                        {label}
                      </dt>
                      <dd className="m-0 text-right font-[family-name:var(--font-inter)] text-[14px] font-semibold text-navy tabular-nums">
                        {seg.values[r]}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7">
                  <Button variant="ghost">{seg.ctaLabel}</Button>
                </div>
              </article>
            ))}
          </div>
        </PageRail>
      </div>

      {/* Mobile / reduced motion: the matrix scrolls inside its own container */}
      <PageRail className="min-[900px]:motion-safe:hidden">
        <div className="relative z-[1] mt-8 overflow-x-auto rounded-[22px] bg-white ring-1 ring-[rgba(10,15,76,0.06)]">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className="border-b border-[rgba(10,15,76,0.08)] p-4 text-left" />
                {COURSE_MATRIX.segments.map((seg) => (
                  <th
                    key={seg.id}
                    scope="col"
                    className="border-b border-[rgba(10,15,76,0.08)] p-4 text-left font-[family-name:var(--font-gotham)] text-[16px] font-bold text-navy"
                  >
                    {seg.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COURSE_MATRIX.rowLabels.map((label, r) => (
                <tr key={label}>
                  <th
                    scope="row"
                    className={`${LABEL} border-b border-[rgba(10,15,76,0.08)] p-4 text-left align-top text-[11px] text-[var(--color-text-muted)]`}
                  >
                    {label}
                  </th>
                  {COURSE_MATRIX.segments.map((seg) => (
                    <td
                      key={seg.id}
                      className="border-b border-[rgba(10,15,76,0.08)] p-4 align-top font-[family-name:var(--font-inter)] text-[14px] leading-[1.5] text-navy tabular-nums"
                    >
                      {seg.values[r]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageRail>
    </section>
  );
}
