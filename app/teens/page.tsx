import type { Metadata } from "next";
import { TeensConfidence } from "@/components/teens/TeensConfidence";
import { TeensFaq } from "@/components/teens/TeensFaq";
import { TeensFinalCta } from "@/components/teens/TeensFinalCta";
import { TeensHero } from "@/components/teens/TeensHero";
import { TeensHowItWorks } from "@/components/teens/TeensHowItWorks";
import { TeensPlatform } from "@/components/teens/TeensPlatform";
import { TeensStructure } from "@/components/teens/TeensStructure";
import { TeensWhy } from "@/components/teens/TeensWhy";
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
