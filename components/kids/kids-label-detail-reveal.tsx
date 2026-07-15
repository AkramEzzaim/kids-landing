"use client";

import { useRef } from "react";
import { registerGsap, gsap, useGSAP, M, MQ } from "@/lib/motion";

registerGsap();

export type LabelDetailItem = {
  label: string;
  detail: string;
};

function DetailChars({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span key={i} className="kldr-char inline-block whitespace-pre">
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </>
  );
}

function LabelDetailRow({
  item,
  index,
  tone = "light",
}: {
  item: LabelDetailItem;
  index: number;
  tone?: "light" | "dark";
}) {
  const rowRef = useRef<HTMLLIElement>(null);

  useGSAP(
    () => {
      const row = rowRef.current;
      if (!row) return;

      const detail = row.querySelector<HTMLElement>(".kldr-detail");
      const chars = gsap.utils.toArray<HTMLElement>(".kldr-char", row);
      if (!detail || !chars.length) return;

      // Raw matchMedia kept: both branches are width-independent
      // (reduce shows details at any width, motion pre-hides at any width) —
      // not useMotionMedia's width-gated {desktop, static} pair.
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(detail, { autoAlpha: 1, maxHeight: 200, marginTop: 8 });
        gsap.set(chars, { opacity: 1, filter: "blur(0px)", y: 0 });
      });

      mm.add(MQ.motionOk, () => {
        gsap.set(detail, { autoAlpha: 0, maxHeight: 0, marginTop: 0 });
        gsap.set(chars, { opacity: 0, filter: "blur(6px)", y: 8 });
      });

      return () => mm.revert();
    },
    { scope: rowRef },
  );

  const isDark = tone === "dark";

  return (
    <li
      ref={rowRef}
      data-kldr-row
      data-kldr-index={index}
      className={`kldr-row relative overflow-hidden rounded-[clamp(18px,2.2vw,24px)] border px-[clamp(20px,2.6vw,28px)] py-[clamp(18px,2.2vw,24px)] ${
        isDark
          ? "border-white/20 bg-white/10 backdrop-blur-sm"
          : "border-[rgba(10,15,76,0.08)] bg-white/80 backdrop-blur-sm"
      }`}
    >
      <h3
        className={`m-0 font-[family-name:var(--font-gotham)] text-[clamp(17px,1.7vw,20px)] font-bold tracking-[-0.02em] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {item.label}
      </h3>
      <p
        className={`kldr-detail m-0 overflow-hidden font-[family-name:var(--font-inter)] text-[clamp(14px,1.4vw,16px)] leading-[1.62] ${
          isDark ? "text-[#dbeafe]" : "text-[var(--color-text-muted)]"
        }`}
      >
        <DetailChars text={item.detail} />
      </p>
    </li>
  );
}

export function KidsLabelDetailReveal({
  items,
  tone = "light",
  className = "",
  scrollInOut = false,
}: {
  items: readonly LabelDetailItem[];
  tone?: "light" | "dark";
  className?: string;
  /** Scrub detail text out on scroll exit (individual page sections). */
  scrollInOut?: boolean;
}) {
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const list = listRef.current;
      if (!list) return;

      const rows = gsap.utils.toArray<HTMLElement>("[data-kldr-row]", list);
      if (!rows.length) return;

      // Raw matchMedia kept: single width-independent motion-only branch
      // (the char-reveal scrub runs on mobile too) — useMotionMedia's
      // desktop branch is width-gated. The timeline is a multi-target
      // non-pinned scrub, not a scrubDrift/pinnedTimeline shape.
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        rows.forEach((row) => {
          const detail = row.querySelector<HTMLElement>(".kldr-detail");
          const chars = gsap.utils.toArray<HTMLElement>(".kldr-char", row);
          if (!detail || !chars.length) return;

          gsap.set(detail, { autoAlpha: 0, maxHeight: 0, marginTop: 0 });
          gsap.set(chars, { opacity: 0, filter: "blur(6px)", y: 8 });
        });

        const n = rows.length;
        const enterEnd = scrollInOut ? 0.42 : 1;
        const exitStart = 0.68;
        const scrollSpan = scrollInOut ? Math.max(900, n * 280) : Math.max(600, n * 220);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: list,
            start: "top 72%",
            end: `+=${scrollSpan}`,
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        const enterSlice = enterEnd / n;
        const exitSlice = scrollInOut ? (1 - exitStart) / n : 0;

        rows.forEach((row, i) => {
          const at = i * enterSlice;
          const detail = row.querySelector<HTMLElement>(".kldr-detail");
          const chars = gsap.utils.toArray<HTMLElement>(".kldr-char", row);
          if (!detail || !chars.length) return;

          tl.to(
            detail,
            { autoAlpha: 1, maxHeight: 160, marginTop: 8, duration: enterSlice * 0.55 },
            at,
          );
          tl.to(
            chars,
            {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: enterSlice * 0.45,
              stagger: { each: enterSlice * 0.012, from: "start" },
              ease: M.easeOut,
            },
            at + enterSlice * 0.08,
          );

          if (scrollInOut) {
            const exitAt = exitStart + i * exitSlice;
            const exitY = i % 2 === 0 ? -10 : 8;
            const exitX = i % 3 === 0 ? -14 : i % 3 === 1 ? 14 : 0;
            tl.to(
              chars,
              {
                opacity: 0,
                filter: "blur(6px)",
                y: exitY,
                x: exitX,
                duration: exitSlice * 0.4,
                stagger: { each: exitSlice * 0.008, from: "end" },
                ease: "power2.in",
              },
              exitAt,
            );
            tl.to(
              detail,
              { autoAlpha: 0, maxHeight: 0, marginTop: 0, duration: exitSlice * 0.45 },
              exitAt + exitSlice * 0.12,
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: listRef, dependencies: [items, scrollInOut] },
  );

  return (
    <ul ref={listRef} className={`m-0 flex list-none flex-col gap-3 p-0 ${className}`}>
      {items.map((item, i) => (
        <LabelDetailRow key={item.label} item={item} index={i} tone={tone} />
      ))}
    </ul>
  );
}
