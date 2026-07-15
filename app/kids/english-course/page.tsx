import type { Metadata } from "next";
import { KidsEnglishCourseBuild } from "@/components/kids/KidsEnglishCourseBuild";
import { KidsEnglishCourseFaq } from "@/components/kids/KidsEnglishCourseFaq";
import { KidsEnglishCourseFinalCta } from "@/components/kids/KidsEnglishCourseFinalCta";
import { KidsEnglishCourseHero } from "@/components/kids/KidsEnglishCourseHero";
import { KidsEnglishCourseHow } from "@/components/kids/KidsEnglishCourseHow";
import { KidsEnglishCoursePlatform } from "@/components/kids/KidsEnglishCoursePlatform";
import { KidsEnglishCourseStructure } from "@/components/kids/KidsEnglishCourseStructure";
import { KidsEnglishCourseWho } from "@/components/kids/KidsEnglishCourseWho";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Kids English Course Online | Small Groups, Live Classes, Clear Progress | Bridgeway",
  description:
    "Online English classes for children with small groups, live lessons, clear levels, and a stronger learning path from the start. 8 weeks, 3 classes per week.",
};

export default function KidsEnglishCoursePage() {
  return (
    <main className="page-stack">
      <KidsEnglishCourseHero />
      <KidsEnglishCourseWho />
      <KidsEnglishCourseStructure />
      <KidsEnglishCourseBuild />
      <KidsEnglishCourseHow />
      <KidsEnglishCoursePlatform />
      <KidsEnglishCourseFaq />
      <KidsEnglishCourseFinalCta />
      <SiteFooter />
    </main>
  );
}
