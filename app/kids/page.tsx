import type { Metadata } from "next";
import { KidsCourse } from "@/components/features/kids-hub/kids-course";
import { KidsFaq } from "@/components/features/kids-hub/kids-faq";
import { KidsFinalCta } from "@/components/features/kids-hub/kids-final-cta";
import { KidsHero } from "@/components/features/kids-hub/kids-hero";
import { KidsHowItWorks } from "@/components/features/kids-hub/kids-how-it-works";
import { KidsPlatform } from "@/components/features/kids-hub/kids-platform";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "English for Kids | Clear, Calm, Structured Classes | Bridgeway",
  description:
    "English classes for kids that feel clear, calm, and worth trusting. Real structure, small groups, and stronger foundations from the start.",
};

export default function KidsPage() {
  return (
    <main className="page-stack">
      <KidsHero />
      <KidsCourse />
      <KidsHowItWorks />
      <KidsPlatform />
      <KidsFaq />
      <KidsFinalCta />
      <SiteFooter />
    </main>
  );
}
