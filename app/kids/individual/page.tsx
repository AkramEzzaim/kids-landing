import type { Metadata } from "next";
import { KidsIndividualFaq } from "@/components/kids/KidsIndividualFaq";
import { KidsIndividualFinalCta } from "@/components/kids/KidsIndividualFinalCta";
import { KidsIndividualFormat } from "@/components/kids/KidsIndividualFormat";
import { KidsIndividualHero } from "@/components/kids/KidsIndividualHero";
import { KidsIndividualHow } from "@/components/kids/KidsIndividualHow";
import { KidsIndividualPlatform } from "@/components/kids/KidsIndividualPlatform";
import { KidsIndividualTargets } from "@/components/kids/KidsIndividualTargets";
import { KidsIndividualWho } from "@/components/kids/KidsIndividualWho";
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
