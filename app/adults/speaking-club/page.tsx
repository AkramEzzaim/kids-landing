import type { Metadata } from "next";
import { ScHero } from "@/components/features/speaking-club/sc-hero";
import { ScFeature } from "@/components/features/speaking-club/sc-feature";
import { ScDifferent } from "@/components/features/speaking-club/sc-different";
import { ScWho } from "@/components/features/speaking-club/sc-who";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Adults Speaking Club | Bridgeway",
  description:
    "More speaking practice for adults who need English to stay active. A structured, level-based monthly speaking format. 4 sessions / month · 790 MDL.",
};

export default function SpeakingClubAdults() {
  return (
    <main className="page-stack">
      <ScHero />
      <ScFeature />
      <ScDifferent />
      <ScWho />
      <SiteFooter />
    </main>
  );
}
