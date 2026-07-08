import type { Metadata } from "next";
import { WbHero } from "@/components/sections/wb-hero";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Why Bridgeway | A Better System for Learning English | Bridgeway",
  description:
    "English improves faster when the whole path holds together. See how Bridgeway connects entry, placement, delivery, continuity, and progression into one system.",
};

export default function WhyBridgewayPage() {
  return (
    <main className="page-stack">
      <WbHero />
      <SiteFooter />
    </main>
  );
}
