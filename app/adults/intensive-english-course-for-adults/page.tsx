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
  title: "Intensive English Course for Adults | 5 Weeks, 5 Classes/Week | Bridgeway",
  description:
    "A faster online English course for adults: five weeks, five live classes a week, small groups. Momentum from real structure, not empty promises.",
};

export default function IntensiveEnglishCourseForAdults() {
  return (
    <main className="page-stack">
      <IeHero />
      <IeIsThisYou />
      <IeIntensiveMeans />
      <IeSystem />
      <IeHowItWorks />
      <IeFaq />
      <IeFinalCta />
      <SiteFooter />
    </main>
  );
}
