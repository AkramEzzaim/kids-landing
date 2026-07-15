import type { Metadata } from "next";
import { TeensConfidence } from "@/components/features/teens/teens-confidence";
import { TeensFaq } from "@/components/features/teens/teens-faq";
import { TeensFinalCta } from "@/components/features/teens/teens-final-cta";
import { TeensHero } from "@/components/features/teens/teens-hero";
import { TeensHowItWorks } from "@/components/features/teens/teens-how-it-works";
import { TeensPlatform } from "@/components/features/teens/teens-platform";
import { TeensStructure } from "@/components/features/teens/teens-structure";
import { TeensWhy } from "@/components/features/teens/teens-why";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "English for Teens | Structured Online Classes | Bridgeway",
  description:
    "Online English for teenagers who need to actually use it. Stronger speaking, better confidence, and a clearer path from passive knowledge to real communication.",
};

export default function TeensPage() {
  return (
    <main className="page-stack page-stack--join-dark">
      <TeensHero />
      <TeensWhy />
      <TeensConfidence />
      <TeensStructure />
      <TeensHowItWorks />
      <TeensPlatform />
      <TeensFaq />
      <TeensFinalCta />
      <SiteFooter />
    </main>
  );
}
