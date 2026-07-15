import type { Metadata } from "next";
import { KidsEnglishCourseBuild } from "@/components/features/kids-english-course/kids-english-course-build";
import { KidsEnglishCourseFaq } from "@/components/features/kids-english-course/kids-english-course-faq";
import { KidsEnglishCourseFinalCta } from "@/components/features/kids-english-course/kids-english-course-final-cta";
import { KidsEnglishCourseHero } from "@/components/features/kids-english-course/kids-english-course-hero";
import { KidsEnglishCourseHow } from "@/components/features/kids-english-course/kids-english-course-how";
import { KidsEnglishCoursePlatform } from "@/components/features/kids-english-course/kids-english-course-platform";
import { KidsEnglishCourseStructure } from "@/components/features/kids-english-course/kids-english-course-structure";
import { KidsEnglishCourseWho } from "@/components/features/kids-english-course/kids-english-course-who";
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
