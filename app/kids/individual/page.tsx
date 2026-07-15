import type { Metadata } from "next";
import { KidsIndividualFaq } from "@/components/features/kids-individual/kids-individual-faq";
import { KidsIndividualFinalCta } from "@/components/features/kids-individual/kids-individual-final-cta";
import { KidsIndividualFormat } from "@/components/features/kids-individual/kids-individual-format";
import { KidsIndividualHero } from "@/components/features/kids-individual/kids-individual-hero";
import { KidsIndividualHow } from "@/components/features/kids-individual/kids-individual-how";
import { KidsIndividualPlatform } from "@/components/features/kids-individual/kids-individual-platform";
import { KidsIndividualTargets } from "@/components/features/kids-individual/kids-individual-targets";
import { KidsIndividualWho } from "@/components/features/kids-individual/kids-individual-who";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Kids Private English Lessons Online | 1:1 Classes for Children | Bridgeway",
  description:
    "Online private English lessons for children who need one-to-one support, a more flexible pace, or more personal attention. 60-minute live lessons.",
};

export default function KidsIndividualPage() {
  return (
    <main className="page-stack">
      <KidsIndividualHero />
      <KidsIndividualWho />
      <KidsIndividualFormat />
      <KidsIndividualTargets />
      <KidsIndividualHow />
      <KidsIndividualPlatform />
      <KidsIndividualFaq />
      <KidsIndividualFinalCta />
      <SiteFooter />
    </main>
  );
}
