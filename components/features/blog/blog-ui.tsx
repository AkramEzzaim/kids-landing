"use client";

import Link from "next/link";
import { LuArrowUpRight, LuClock } from "react-icons/lu";
import { MediaSlot } from "@/components/core/media-slot";
import { BorderGlow } from "@/components/core/border-glow";
import type { BlogArticle } from "@/components/features/blog/_blog-data";
import { BLOG_GRID } from "@/components/features/blog/_blog-data";

const GLOW_CARD = {
  tone: "light" as const,
  glowColor: "221 83 58",
  borderRadius: 24,
  glowRadius: 26,
  glowIntensity: 1.2,
  coneSpread: 28,
  animated: false,
  colors: ["#2563eb", "#7da0ff", "#d9e4fc"],
  fillOpacity: 0.65,
};

export function BlogTopicPill({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.14em] ${
        light
          ? "border-[rgba(255,255,255,0.22)] bg-[rgba(255,255,255,0.12)] text-[#dfe6ff]"
          : "border-[rgba(37,99,235,0.18)] bg-[rgba(37,99,235,0.08)] text-primary"
      }`}
    >
      {label}
    </span>
  );
}

export function BlogReadMeta({ readTime, light = false }: { readTime: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[12px] ${
        light ? "text-[#aebbe6]" : "text-[rgba(10,15,76,0.45)]"
      }`}
    >
      <LuClock className="size-3.5" strokeWidth={2.25} aria-hidden />
      {readTime}
    </span>
  );
}

export function BlogArticleCard({
  article,
  large = false,
  overlay = false,
}: {
  article: BlogArticle;
  large?: boolean;
  overlay?: boolean;
}) {
  if (overlay) {
    return (
      <article data-reveal className="min-[900px]:col-span-7 min-[900px]:row-span-2">
        <Link
          href="#"
          className="group relative flex min-h-[clamp(420px,52vw,560px)] overflow-hidden rounded-[clamp(24px,3vw,32px)]"
        >
          <MediaSlot
            label={article.mediaLabel}
            ratio="16/10"
            rounded={0}
            className="!absolute !inset-0 size-full"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,76,0.08)_0%,rgba(10,15,76,0.42)_42%,rgba(10,15,76,0.94)_100%)]" />
          <div className="relative mt-auto flex w-full flex-col p-[clamp(24px,3vw,36px)] text-white">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8ea6ff]">
                Featured 01
              </span>
              <BlogReadMeta readTime={article.readTime} light />
            </div>
            <BlogTopicPill label={article.topic} light />
            <h3 className="mt-4 max-w-[18ch] font-[family-name:var(--font-gotham)] text-[clamp(26px,3.2vw,40px)] font-bold leading-[1.08] tracking-[-0.02em]">
              {article.title}
            </h3>
            <p className="mt-3 max-w-[42ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.5vw,17px)] leading-[1.62] text-[#c5cdf2]">
              {article.excerpt}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-gotham)] text-[13px] font-bold text-[#dfe6ff]">
              {BLOG_GRID.cta}
              <LuArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article data-reveal>
      <BorderGlow {...GLOW_CARD} className="h-full shadow-[0_24px_60px_-36px_rgba(10,15,76,0.2)]">
        <Link
          href="#"
          className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white"
        >
          <MediaSlot
            label={article.mediaLabel}
            ratio={large ? "16/9" : "16/10"}
            rounded={0}
            className="w-full shrink-0"
          />
          <div className="flex flex-1 flex-col p-[clamp(18px,2vw,24px)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <BlogTopicPill label={article.topic} />
              <BlogReadMeta readTime={article.readTime} />
            </div>
            <h3
              className={`mt-4 font-[family-name:var(--font-gotham)] font-bold leading-[1.14] tracking-[-0.02em] text-navy ${
                large ? "text-[clamp(20px,2.2vw,26px)]" : "text-[clamp(17px,1.8vw,20px)]"
              }`}
            >
              {article.title}
            </h3>
            <p className="mt-3 flex-1 font-[family-name:var(--font-inter)] text-[14px] leading-[1.62] text-[var(--color-text-muted)]">
              {article.excerpt}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 font-[family-name:var(--font-gotham)] text-[12px] font-bold uppercase tracking-[0.12em] text-primary">
              {BLOG_GRID.cta}
              <LuArrowUpRight className="size-3.5" aria-hidden />
            </span>
          </div>
        </Link>
      </BorderGlow>
    </article>
  );
}
