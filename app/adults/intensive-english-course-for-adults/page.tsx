import type { Metadata } from "next";
import { IeHero } from "@/components/sections/ie-hero";
import { IeIsThisYou } from "@/components/sections/ie-is-this-you";
import { IeIntensiveMeans } from "@/components/sections/ie-intensive-means";
import { IeSystem } from "@/components/sections/ie-system";
import { IeHowItWorks } from "@/components/sections/ie-how-it-works";
import { IeFaq } from "@/components/sections/ie-faq";
import { IeFinalCta } from "@/components/sections/ie-final-cta";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Intensive English Course for Adults | 5 Weeks, 5 Classes/Week | Bridgeway",
  description:
    "A faster online English course for adults — five weeks, five live classes a week, small groups. Momentum from real structure, not empty promises.",
};

export default function IntensiveEnglishCourseForAdults() {
  return (
    <main className="page-stack page-stack--join-dark">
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
