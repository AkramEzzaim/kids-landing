import type { Metadata } from "next";
import { ScHero } from "@/components/sections/sc-hero";
import { ScHowCascade } from "@/components/sections/sc-how-cascade";

export const metadata: Metadata = {
  title: "Adults Speaking Club — Bridgeway",
  description:
    "More speaking practice for adults who need English to stay active. A structured, level-based monthly speaking format. 4 sessions / month · 790 MDL.",
};

export default function SpeakingClubAdults() {
  return (
    <main>
      <ScHero />
      <ScHowCascade />
    </main>
  );
}
