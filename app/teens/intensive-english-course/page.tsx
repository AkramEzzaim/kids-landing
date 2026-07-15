import type { Metadata } from "next";
import { IeHero } from "@/components/features/intensive/ie-hero";
import { IeIsThisYou } from "@/components/features/intensive/ie-is-this-you";
import { IeIntensiveMeans } from "@/components/features/intensive/ie-intensive-means";
import { IeSystem } from "@/components/features/intensive/ie-system";
import { IeHowItWorks } from "@/components/features/intensive/ie-how-it-works";
import { IeFaq } from "@/components/features/intensive/ie-faq";
import { IeFinalCta } from "@/components/features/intensive/ie-final-cta";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Intensive English Course for Teens | 5 Weeks, 5 Classes/Week | Bridgeway",
  description:
    "Five-week intensive English for teens ready for more rhythm. Five live classes a week, small groups, real structure.",
};

export default function TeensIntensiveEnglishCoursePage() {
  return (
    <main className="page-stack">
      <IeHero segment="teens" />
      <IeIsThisYou segment="teens" />
      <IeIntensiveMeans segment="teens" />
      <IeSystem segment="teens" />
      <IeHowItWorks segment="teens" />
      <IeFaq segment="teens" />
      <IeFinalCta segment="teens" />
      <SiteFooter />
    </main>
  );
}
