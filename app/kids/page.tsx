import type { Metadata } from "next";
import "@/components/features/kids-hub/kids-hub.css";
import { KidsHero } from "@/components/features/kids-hub/kids-hero";
import { KidsCourse } from "@/components/features/kids-hub/kids-course";
import { KidsShowcase } from "@/components/features/kids-hub/kids-showcase";
import { KidsHowItWorks } from "@/components/features/kids-hub/kids-how-it-works";
import { KidsPlatform } from "@/components/features/kids-hub/kids-platform";
import { KidsFaq } from "@/components/features/kids-hub/kids-faq";
import { KidsLaunch } from "@/components/features/kids-hub/kids-launch";
import { KidsFooter } from "@/components/features/kids-hub/kids-footer";

export const metadata: Metadata = {
  title: "English for Kids | Clear, Calm, Structured Classes | Bridgeway",
  description:
    "English classes for kids that feel clear, calm, and worth trusting. Real structure, small groups, and stronger foundations from the start.",
};

/*
 * Kids hub — the kids-landing redesign (AkramEzzaim/kids-landing) merged into
 * the site. The page owns its own stacking wrapper (.bridgeway-page) and
 * page-scoped stylesheet instead of the shared .page-stack rhythm. Header is
 * the shared SiteHeader (light theme, inside KidsHero). Footer is KidsFooter:
 * kid-rocket visual band above a light assistantly-style link panel.
 */
export default function KidsPage() {
  return (
    <main className="bridgeway-page">
      <KidsHero />
      <KidsCourse />
      <KidsShowcase />
      <KidsHowItWorks />
      <KidsPlatform />
      <KidsFaq />
      <KidsLaunch />
      <KidsFooter />
    </main>
  );
}
