import type { Metadata } from "next";
import { IeHero } from "@/components/sections/ie-hero";
import { IeIsThisYou } from "@/components/sections/ie-is-this-you";
import { IeIntensiveMeans } from "@/components/sections/ie-intensive-means";
import { IeSystem } from "@/components/sections/ie-system";
import { IeHowItWorks } from "@/components/sections/ie-how-it-works";
import { IeFaq } from "@/components/sections/ie-faq";
import { IeFinalCta } from "@/components/sections/ie-final-cta";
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
