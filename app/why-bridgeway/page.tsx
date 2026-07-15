import type { Metadata } from "next";
import { WbHero } from "@/components/features/why-bridgeway/wb-hero";
import { WbPath } from "@/components/features/why-bridgeway/wb-path";
import { WbPillars } from "@/components/features/why-bridgeway/wb-pillars";
import { WbVsGeneric } from "@/components/features/why-bridgeway/wb-vs-generic";
import { WbProof } from "@/components/features/why-bridgeway/wb-proof";
import { WbFinalCta } from "@/components/features/why-bridgeway/wb-final-cta";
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
