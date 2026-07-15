import type { Metadata } from "next";
import { KidsSpeakingClubFaq } from "@/components/kids/KidsSpeakingClubFaq";
import { KidsSpeakingClubFinalCta } from "@/components/kids/KidsSpeakingClubFinalCta";
import { KidsSpeakingClubFormat } from "@/components/kids/KidsSpeakingClubFormat";
import { KidsSpeakingClubHero } from "@/components/kids/KidsSpeakingClubHero";
import { KidsSpeakingClubHow } from "@/components/kids/KidsSpeakingClubHow";
import { KidsSpeakingClubWho } from "@/components/kids/KidsSpeakingClubWho";
import { KidsSpeakingClubWhy, KidsSpeakingClubWhyClose } from "@/components/kids/KidsSpeakingClubWhy";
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
