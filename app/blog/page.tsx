import type { Metadata } from "next";
import { BlHero } from "@/components/features/blog/bl-hero";
import { BlFeatured } from "@/components/features/blog/bl-featured";
import { BlArticles } from "@/components/features/blog/bl-articles";
import { BlNewsletter } from "@/components/features/blog/bl-newsletter";
import { BlFinalCta } from "@/components/features/blog/bl-final-cta";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Blog | Clear English Guidance | Bridgeway",
  description:
    "Practical articles on CEFR levels, speaking confidence, course choice, and online learning for learners and families.",
};

export default function BlogPage() {
  return (
    <main className="page-stack page-stack--join-dark">
      <BlHero />
      <BlFeatured />
      <BlArticles />
      <BlNewsletter />
      <BlFinalCta />
      <SiteFooter />
    </main>
  );
}
