import type { Metadata } from "next";
import { AdultsHero } from "@/components/features/adults-hub/adults-hero";
import { AdultsShowcase } from "@/components/features/adults-hub/adults-showcase";
import { AdultsPaths } from "@/components/features/adults-hub/adults-paths";
import { AdultsStatement } from "@/components/features/adults-hub/adults-statement";
import { AdultsUseful } from "@/components/features/adults-hub/adults-useful";
import { AdultsNeeds } from "@/components/features/adults-hub/adults-needs";
import { AdultsProcess } from "@/components/features/adults-hub/adults-process";
import { AdultsPlatform } from "@/components/features/adults-hub/adults-platform";
import { AdultsCta } from "@/components/features/adults-hub/adults-cta";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Online English Courses for Adults | Bridgeway",
  description:
    "Online English courses built for adults with real lives. Clearer levels, better speaking, and a learning path that works around work, goals, and a full schedule.",
};

export default function AdultsPage() {
  return (
    <main className="page-stack">
      <AdultsHero />
      <AdultsShowcase />
      <AdultsPaths />
      <AdultsStatement />
      <AdultsUseful />
      <AdultsNeeds />
      <AdultsProcess />
      <AdultsPlatform />
      <AdultsCta />
      <SiteFooter />
    </main>
  );
}
