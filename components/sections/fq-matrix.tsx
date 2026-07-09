"use client";

import { useRef } from "react";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";
import { registerGsap, gsap, useGSAP } from "@/lib/motion";
import { COURSE_MATRIX } from "./_faq-data";
import { MONO } from "./fq-ui";

registerGsap();

/** Course matrix — stacking segment cards on scroll (desktop), table otherwise. */
export function FqMatrix() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const wrap = root.current!.querySelector<HTMLElement>(".fq-stack-wrap");
        const cards = gsap.utils.toArray<HTMLElement>(".fq-stack-card", root.current!);
        if (!wrap || cards.length < 2) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top top",
            end: "+=" + cards.length * 400,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        cards.forEach((card, i) => {
          if (i === 0) return;
          tl.from(card, { yPercent: 40, autoAlpha: 0, ease: "none" }, i).to(
            cards[i - 1],
            { scale: 0.94, yPercent: -4, ease: "none" },
            i,
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="faq-matrix"
      className="border-b border-[rgba(140,156,220,0.20)] py-[clamp(56px,8vw,96px)]"
    >
      <PageRail>
        <header className="max-w-[640px]">
          <p className={`${MONO} text-primary`}>Course matrix</p>
          <h2 className="mt-3 font-[family-name:var(--font-gotham)] text-[clamp(24px,3vw,34px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#EAEEFC]">
            Every course, side by side
          </h2>
        </header>
      </PageRail>

      {/* Desktop + motion: the deck */}
      <div className="fq-stack-wrap hidden min-h-screen place-items-center min-[900px]:motion-safe:grid">
        <PageRail className="grid w-full">
          <div className="grid [&>*]:[grid-area:1/1]">
            {COURSE_MATRIX.segments.map((seg, i) => (
              <article
                key={seg.id}
                className="fq-stack-card border border-[rgba(140,156,220,0.20)] bg-[#090D26] p-[clamp(24px,3vw,40px)] shadow-[0_-1px_0_rgba(140,156,220,0.35),0_1px_0_rgba(0,0,0,0.6)]"
              >
                <div className="flex items-baseline justify-between border-b border-[rgba(140,156,220,0.20)] pb-5">
                  <h3 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(20px,2.2vw,28px)] font-bold text-[#EAEEFC]">
                    {seg.title}
                  </h3>
                  <span className={`${MONO} text-[#5A5F8A]`}>
                    {String(i + 1).padStart(2, "0")}/0{COURSE_MATRIX.segments.length}
                  </span>
                </div>
                <dl className="m-0 grid grid-cols-2 gap-x-8">
                  {COURSE_MATRIX.rowLabels.map((label, r) => (
                    <div
                      key={label}
                      className="flex items-baseline justify-between gap-6 border-b border-[rgba(140,156,220,0.12)] py-3"
                    >
                      <dt className={`${MONO} text-[#5A5F8A]`}>{label}</dt>
                      <dd className="m-0 text-right font-mono text-[13px] tracking-[0.01em] text-[#EAEEFC] tabular-nums">
                        {seg.values[r]}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7">
                  <Button variant="ghost" dark>
                    {seg.ctaLabel}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </PageRail>
      </div>

      {/* Mobile / reduced motion: the matrix scrolls inside its own container */}
      <PageRail className="min-[900px]:motion-safe:hidden">
        <div className="mt-8 overflow-x-auto border border-[rgba(140,156,220,0.20)]">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                <th className={`${MONO} border-b border-[rgba(140,156,220,0.20)] p-4 text-left text-[#5A5F8A]`} />
                {COURSE_MATRIX.segments.map((seg) => (
                  <th
                    key={seg.id}
                    scope="col"
                    className="border-b border-[rgba(140,156,220,0.20)] p-4 text-left font-[family-name:var(--font-gotham)] text-[16px] font-bold text-[#EAEEFC]"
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
                    className={`${MONO} border-b border-[rgba(140,156,220,0.12)] p-4 text-left align-top text-[#5A5F8A]`}
                  >
                    {label}
                  </th>
                  {COURSE_MATRIX.segments.map((seg) => (
                    <td
                      key={seg.id}
                      className="border-b border-[rgba(140,156,220,0.12)] p-4 align-top font-mono text-[13px] leading-[1.5] text-[#AAB2E0] tabular-nums"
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
