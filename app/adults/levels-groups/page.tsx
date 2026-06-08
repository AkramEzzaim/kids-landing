import type { Metadata } from "next";
import { AgHero } from "@/components/sections/ag-hero";
import { ScPlacement } from "@/components/sections/sc-placement";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Adults English Course — Levels & Groups — Bridgeway",
  description:
    "Online English classes for adults who want a clearer route forward. A structured group course with small groups, clearer level fit, and a stronger weekly rhythm.",
};

export default function AdultsLevelsGroups() {
  return (
    <main className="page-stack">
      <AgHero />
      <ScPlacement />
      <SiteFooter />
    </main>
  );
}
