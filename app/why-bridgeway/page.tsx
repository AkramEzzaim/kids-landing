import type { Metadata } from "next";
import { WbHero } from "@/components/sections/wb-hero";
import { WbPath } from "@/components/sections/wb-path";
import { WbPillars } from "@/components/sections/wb-pillars";
import { WbVsGeneric } from "@/components/sections/wb-vs-generic";
import { WbProof } from "@/components/sections/wb-proof";
import { WbFinalCta } from "@/components/sections/wb-final-cta";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Why Bridgeway | A Better System for Learning English | Bridgeway",
  description:
    "English improves faster when the whole path holds together. See how Bridgeway connects entry, placement, delivery, continuity, and progression into one system.",
};

export default function WhyBridgewayPage() {
  return (
    <main className="page-stack">
      <WbHero />
      <WbPath />
      <WbPillars />
      <WbVsGeneric />
      <WbProof />
      <WbFinalCta />
      <SiteFooter />
    </main>
  );
}
