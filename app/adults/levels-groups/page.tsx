import type { Metadata } from "next";
import { AgHero } from "@/components/features/levels-groups/ag-hero";
import { ScPlacement } from "@/components/features/levels-groups/sc-placement";
import { ScStartingSplit } from "@/components/features/levels-groups/sc-starting-split";
import { ScGroupLearning } from "@/components/features/levels-groups/sc-group-learning";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Adults English Course | Levels & Groups | Bridgeway",
  description:
    "Online English classes for adults who want a clearer route forward. A structured group course with small groups, clearer level fit, and a stronger weekly rhythm.",
};

export default function AdultsLevelsGroups() {
  return (
    <main className="page-stack page-stack--join-dark">
      <AgHero />
      <ScPlacement />
      <ScStartingSplit />
      <ScGroupLearning />
      <SiteFooter />
    </main>
  );
}
