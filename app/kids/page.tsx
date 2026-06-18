import type { Metadata } from "next";
import { KidsHero } from "@/components/kids/KidsHero";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "English for Kids | Clear, Calm, Structured Classes | Bridgeway",
  description:
    "English classes for kids that feel clear, calm, and worth trusting. Real structure, small groups, and stronger foundations from the start.",
};

export default function KidsPage() {
  return (
    <main className="page-stack">
      <KidsHero />
      <SiteFooter />
    </main>
  );
}
