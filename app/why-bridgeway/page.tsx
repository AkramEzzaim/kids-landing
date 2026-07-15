import type { Metadata } from "next";
import { WbHero } from "@/components/features/why-bridgeway/wb-hero";
import { WbDifference } from "@/components/features/why-bridgeway/wb-difference";
import { WbSystem } from "@/components/features/why-bridgeway/wb-system";
import { WbOnline } from "@/components/features/why-bridgeway/wb-online";
import { WbQuote } from "@/components/features/why-bridgeway/wb-quote";
import { WbProgress } from "@/components/features/why-bridgeway/wb-progress";
import { WbTrust } from "@/components/features/why-bridgeway/wb-trust";
import { WbComparison } from "@/components/features/why-bridgeway/wb-comparison";
import { WbFinalCta } from "@/components/features/why-bridgeway/wb-final-cta";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Why Bridgeway | English Improves Faster Inside a Better System | Bridgeway",
  description:
    "English improves faster inside a better system. See how Bridgeway connects entry, placement, delivery, continuity, and progression into one learning system, not just a course.",
};

export default function WhyBridgewayPage() {
  return (
    <main className="page-stack">
      <WbHero />
      <WbDifference />
      <WbSystem />
      <WbOnline />
      <WbQuote />
      <WbProgress />
      <WbTrust />
      <WbComparison />
      <WbFinalCta />
      <SiteFooter />
    </main>
  );
}
