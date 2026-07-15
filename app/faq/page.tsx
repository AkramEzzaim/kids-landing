import type { Metadata } from "next";
import { FqShell } from "@/components/features/faq/fq-shell";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "FAQ | Clear Answers Before You Start | Bridgeway",
  description:
    "Everything most learners and parents want to know about courses, levels, schedules, payments, platform access, and what happens after enrollment.",
};

export default function FaqPage() {
  return (
    <main className="page-stack">
      <FqShell />
      <SiteFooter />
    </main>
  );
}
