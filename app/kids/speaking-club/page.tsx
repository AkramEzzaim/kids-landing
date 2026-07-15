import type { Metadata } from "next";
import { KidsSpeakingClubFaq } from "@/components/features/kids-speaking-club/kids-speaking-club-faq";
import { KidsSpeakingClubFinalCta } from "@/components/features/kids-speaking-club/kids-speaking-club-final-cta";
import { KidsSpeakingClubFormat } from "@/components/features/kids-speaking-club/kids-speaking-club-format";
import { KidsSpeakingClubHero } from "@/components/features/kids-speaking-club/kids-speaking-club-hero";
import { KidsSpeakingClubHow } from "@/components/features/kids-speaking-club/kids-speaking-club-how";
import { KidsSpeakingClubWho } from "@/components/features/kids-speaking-club/kids-speaking-club-who";
import { KidsSpeakingClubWhy, KidsSpeakingClubWhyClose } from "@/components/features/kids-speaking-club/kids-speaking-club-why";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Kids Speaking Club | Speaking Practice for Children | Bridgeway",
  description:
    "More speaking practice so English stays active. A structured monthly club for children with some base who want more confidence and live speaking time. 4 sessions/month · 790 MDL.",
};

export default function KidsSpeakingClubPage() {
  return (
    <main className="page-stack">
      <KidsSpeakingClubHero />
      <KidsSpeakingClubWho />
      <KidsSpeakingClubWhy />
      <KidsSpeakingClubWhyClose />
      <KidsSpeakingClubFormat />
      <KidsSpeakingClubHow />
      <KidsSpeakingClubFaq />
      <KidsSpeakingClubFinalCta />
      <SiteFooter />
    </main>
  );
}
