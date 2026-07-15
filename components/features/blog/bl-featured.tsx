"use client";

import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { Eyebrow } from "@/components/core/eyebrow";
import { PageRail } from "@/components/core/page-rail";
import { useScrollReveal } from "@/lib/motion";
import { BLOG_FEATURED, getFeaturedArticles } from "@/components/features/blog/_blog-data";
import { BlogArticleCard } from "@/components/features/blog/blog-ui";

export function BlFeatured() {
  const ref = useScrollReveal<HTMLElement>();
  const featured = getFeaturedArticles();

  return (
    <section
      id="blog-featured"
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy scroll-mt-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_90%_0%,rgba(217,228,252,0.65)_0%,transparent_60%)]"
        aria-hidden
      />
      <PageRail className="relative z-[1]">
        <div className="grid gap-[clamp(28px,4vw,48px)] min-[900px]:grid-cols-[minmax(0,320px)_minmax(0,1fr)] min-[900px]:items-end">
          <header data-reveal className="min-[900px]:sticky min-[900px]:top-24 min-[900px]:self-start">
            <Eyebrow tick={false}>Featured</Eyebrow>
            <HedCursorEntry
              className="mt-4"
              lead={BLOG_FEATURED.lead}
              accent={BLOG_FEATURED.accent}
              size="clamp(28px, 4.2vw, 48px)"
            />
            <p className="mt-4 max-w-[320px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.6vw,17px)] leading-[1.62] text-[var(--color-text-muted)]">
              {BLOG_FEATURED.sub}
            </p>
          </header>

          <div className="grid gap-5 min-[900px]:grid-cols-12">
            {featured[0] && <BlogArticleCard article={featured[0]} overlay />}
            <div className="grid gap-5 min-[900px]:col-span-5">
              {featured.slice(1).map((article) => (
                <BlogArticleCard key={article.id} article={article} large />
              ))}
            </div>
          </div>
        </div>
      </PageRail>
    </section>
  );
}
