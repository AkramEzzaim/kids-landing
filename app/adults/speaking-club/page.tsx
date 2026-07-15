import type { Metadata } from "next";
import { ScHero } from "@/components/sections/sc-hero";
import { ScFeature } from "@/components/sections/sc-feature";
import { ScDifferent } from "@/components/sections/sc-different";
import { ScWho } from "@/components/sections/sc-who";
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
