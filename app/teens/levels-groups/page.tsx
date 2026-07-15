import type { Metadata } from "next";
import { AgHero } from "@/components/sections/ag-hero";
import { ScPlacement } from "@/components/sections/sc-placement";
import { ScStartingSplit } from "@/components/sections/sc-starting-split";
import { ScGroupLearning } from "@/components/sections/sc-group-learning";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Teens English Course | Levels & Groups | Bridgeway",
  description:
    "Structured teen English groups with clear placement, stronger speaking, and a level path that makes sense.",
};

export default function TeensLevelsGroupsPage() {
  return (
    <main className="page-stack page-stack--join-dark">
      <AgHero segment="teens" />
      <ScPlacement segment="teens" />
      <ScStartingSplit segment="teens" />
      <ScGroupLearning segment="teens" />
      <SiteFooter />
    </main>
  );
}
