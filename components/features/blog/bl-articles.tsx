"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { IconBadge } from "@/components/core/icon-badge";
import { MediaSlot } from "@/components/core/media-slot";
import { Eyebrow } from "@/components/core/eyebrow";
import { PageRail } from "@/components/core/page-rail";
import { registerGsap, gsap, useScrollReveal, useMotionMedia } from "@/lib/motion";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_FILTERS,
  BLOG_GRID,
  countArticlesForCategory,
  type BlogCategoryId,
} from "@/components/features/blog/_blog-data";
import { BlogArticleCard } from "@/components/features/blog/blog-ui";

registerGsap();

export function BlArticles() {
  const ref = useScrollReveal<HTMLElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<BlogCategoryId | "all">("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const articles = useMemo(() => {
    const nonFeatured = BLOG_ARTICLES.filter((article) => !article.featured);
    if (active === "all") return nonFeatured;
    return nonFeatured.filter((article) => article.categories.includes(active));
  }, [active]);

  useMotionMedia(
    viewportRef,
    {
      // Bespoke: needs a live-recomputed `end` (the track's scroll runway
      // depends on content width), which scrubDrift's string-only `end`
      // doesn't support — the fixed-string default would go stale on resize.
      desktop: () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tween = gsap.fromTo(
          track,
          { x: 0 },
          {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: viewport,
              start: "top 78%",
              end: () => `+=${Math.max(getDistance() * 1.2, viewport.clientWidth * 0.5)}`,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    },
    [mounted],
  );

  return (
    <>
      <section
        id="blog-topics"
        ref={viewportRef}
        className="relative overflow-hidden rounded-[var(--radius-section)] bg-[#0a0f4c] py-[clamp(72px,9vw,110px)] text-[#eaeefc]"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_0%,rgba(37,99,235,0.22)_0%,transparent_58%)]"
          aria-hidden
        />
        <PageRail className="relative z-[1]">
          <header data-reveal className="max-w-[720px]">
            <Eyebrow dark tick={false}>
              Topics
            </Eyebrow>
            <HedCursorEntry
              className="mt-4"
              tone="dark"
              lead={BLOG_FILTERS.lead}
              accent={BLOG_FILTERS.accent}
              size="clamp(28px, 4.2vw, 46px)"
            />
            <p className="mt-4 max-w-[520px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.6vw,17px)] leading-[1.62] text-[#aebbe6]">
              {BLOG_FILTERS.sub}
            </p>
          </header>

          <div className="mt-[clamp(36px,4vw,52px)] flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setActive("all")}
              className={`rounded-full border px-4 py-2 font-[family-name:var(--font-inter)] text-[13px] font-medium transition-colors ${
                active === "all"
                  ? "border-[rgba(142,166,255,0.5)] bg-primary text-white"
                  : "border-[rgba(142,166,255,0.22)] bg-[rgba(255,255,255,0.06)] text-[#c5cdf2] hover:border-[rgba(142,166,255,0.38)]"
              }`}
            >
              {BLOG_FILTERS.allLabel}
            </button>
            {BLOG_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const selected = active === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActive(category.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-[family-name:var(--font-inter)] text-[13px] font-medium transition-colors ${
                    selected
                      ? "border-[rgba(142,166,255,0.5)] bg-primary text-white"
                      : "border-[rgba(142,166,255,0.22)] bg-[rgba(255,255,255,0.06)] text-[#c5cdf2] hover:border-[rgba(142,166,255,0.38)]"
                  }`}
                >
                  <Icon className="size-3.5" strokeWidth={2.25} aria-hidden />
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="mt-[clamp(40px,5vw,56px)] overflow-hidden">
            <div
              ref={trackRef}
              className="flex w-max gap-[clamp(16px,2vw,24px)] will-change-transform max-[899px]:w-full max-[899px]:flex-col max-[899px]:will-change-auto"
            >
              {BLOG_CATEGORIES.map((category, index) => {
                const Icon = category.icon;
                const count = countArticlesForCategory(category.id);
                const selected = active === category.id;
                return (
                  <article
                    key={category.id}
                    data-reveal
                    className="relative h-[min(68vh,520px)] w-[min(64vw,760px)] shrink-0 overflow-hidden rounded-[2.5rem] max-[899px]:h-auto max-[899px]:w-full"
                  >
                    <button
                      type="button"
                      onClick={() => setActive(category.id)}
                      className="group relative block h-full w-full text-left"
                    >
                      <MediaSlot
                        label={category.mediaLabel}
                        ratio="16/10"
                        rounded={0}
                        className="!absolute !inset-0 size-full max-[899px]:!relative max-[899px]:!aspect-[16/10]"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,76,0.1)_0%,rgba(10,15,76,0.45)_42%,rgba(10,15,76,0.92)_100%)]" />

                      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-[clamp(20px,3vw,36px)]">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-[rgba(142,166,255,0.5)] px-[0.65rem] py-1 font-[family-name:var(--font-gotham)] text-[11px] font-bold text-[#eaf1ff]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="rounded-full border border-[rgba(142,166,255,0.22)] px-[0.65rem] py-1 font-[family-name:var(--font-gotham)] text-[11px] font-bold text-[#5a6a9a]">
                            {String(BLOG_CATEGORIES.length).padStart(2, "0")}
                          </span>
                        </div>
                        <IconBadge icon={Icon} size={48} tone="blue" />
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-[clamp(20px,3vw,36px)]">
                        <p className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8ea6ff]">
                          {count} {count === 1 ? "article" : "articles"}
                        </p>
                        <h3 className="mt-3 max-w-[14ch] font-[family-name:var(--font-gotham)] text-[clamp(24px,3vw,34px)] font-bold leading-[1.05] tracking-[-0.02em] text-[#f3f6ff]">
                          {category.label}
                        </h3>
                        <p className="mt-3 max-w-[34ch] font-[family-name:var(--font-inter)] text-[clamp(14px,1.5vw,16px)] leading-[1.55] text-[#c5cdf2]">
                          {category.sub}
                        </p>
                        <span
                          className={`mt-5 inline-flex items-center gap-2 font-[family-name:var(--font-gotham)] text-[13px] font-bold ${
                            selected ? "text-white" : "text-[#8ea6ff] group-hover:text-white"
                          }`}
                        >
                          Browse topic
                          <LuArrowUpRight className="size-4" aria-hidden />
                        </span>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </PageRail>
      </section>

      <section
        id="blog-articles"
        ref={ref}
        className="relative overflow-hidden rounded-[var(--radius-section)] bg-white py-[clamp(80px,10vw,120px)] text-navy scroll-mt-24"
      >
        <PageRail>
          <header
            data-reveal
            className="flex flex-col gap-4 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between"
          >
            <div className="max-w-[720px]">
              <Eyebrow tick={false}>Library</Eyebrow>
              <HedCursorEntry
                className="mt-4"
                lead={BLOG_GRID.lead}
                accent={BLOG_GRID.accent}
                size="clamp(28px, 4.2vw, 48px)"
              />
              <p className="mt-4 font-[family-name:var(--font-inter)] text-[clamp(15px,1.6vw,17px)] leading-[1.62] text-[var(--color-text-muted)]">
                {BLOG_GRID.sub}
              </p>
            </div>
            <p className="font-[family-name:var(--font-inter)] text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
              {articles.length} {articles.length === 1 ? "article" : "articles"} shown
            </p>
          </header>

          <div className="mt-[clamp(40px,5vw,56px)]">
            {articles.length > 0 ? (
              <div className="grid gap-5 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-3">
                {articles.map((article) => (
                  <BlogArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <p
                data-reveal
                className="rounded-[20px] border border-dashed border-[rgba(10,15,76,0.14)] bg-[#f7f9fd] px-6 py-10 text-center font-[family-name:var(--font-inter)] text-[15px] text-[var(--color-text-muted)]"
              >
                {BLOG_GRID.empty}
              </p>
            )}
          </div>
        </PageRail>
      </section>
    </>
  );
}
