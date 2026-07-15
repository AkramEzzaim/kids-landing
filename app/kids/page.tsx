import type { Metadata } from "next";
import { KidsCourse } from "@/components/kids/KidsCourse";
import { KidsFaq } from "@/components/kids/KidsFaq";
import { KidsFinalCta } from "@/components/kids/KidsFinalCta";
import { KidsHero } from "@/components/kids/KidsHero";
import { KidsHowItWorks } from "@/components/kids/KidsHowItWorks";
import { KidsPlatform } from "@/components/kids/KidsPlatform";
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
