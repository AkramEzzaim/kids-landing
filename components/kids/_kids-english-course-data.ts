import {
  LuCalendarDays,
  LuClock,
  LuRefreshCcw,
  LuTrendingUp,
  LuUserCheck,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import type { IconType } from "react-icons";

export const KEC_SPEC_CHIPS = [
  { icon: LuCalendarDays, text: "8 weeks" },
  { icon: LuRefreshCcw, text: "3 classes/week" },
  { icon: LuClock, text: "60 min" },
  { icon: LuUsers, text: "groups of 5–8" },
  { icon: LuWallet, text: "2990 MDL" },
] as const;

export const KEC_GROUP_REASONS = [
  {
    label: "A stable rhythm",
    detail: "Three classes a week make English a habit, not a one-off.",
  },
  {
    label: "The right peers",
    detail: "A small group of 5–8 at a similar age and level.",
  },
  {
    label: "Safe to participate",
    detail: "Confidence grows when the pace is manageable and the child can follow.",
  },
  {
    label: "A coherent route",
    detail: "The course keeps moving clearly into the next stage.",
  },
] as const;

export const KEC_SPEC_CARDS: {
  label: string;
  hint: string;
  icon: IconType;
  accent: string;
}[] = [
  {
    label: "Live online group classes",
    hint: "Real-time lessons",
    icon: LuUsers,
    accent: "from-[#fce7f3] to-[#f9a8d4] border-[#ec4899] shadow-[#ec4899]/25",
  },
  {
    label: "groups of 5–8",
    hint: "Small groups",
    icon: LuUsers,
    accent: "from-[#ede9fe] to-[#c4b5fd] border-[#8b5cf6] shadow-[#8b5cf6]/25",
  },
  {
    label: "8 weeks",
    hint: "Clear finish lines",
    icon: LuCalendarDays,
    accent: "from-[#fef9c3] to-[#fde047] border-[#eab308] shadow-[#eab308]/25",
  },
  {
    label: "3 classes/week",
    hint: "Steady rhythm",
    icon: LuRefreshCcw,
    accent: "from-[#dbeafe] to-[#93c5fd] border-[#3b82f6] shadow-[#3b82f6]/25",
  },
  {
    label: "60 min",
    hint: "Focused sessions",
    icon: LuClock,
    accent: "from-[#ffedd5] to-[#fdba74] border-[#f97316] shadow-[#f97316]/25",
  },
  {
    label: "placed by age & level",
    hint: "Right-fit groups",
    icon: LuUserCheck,
    accent: "from-[#d1fae5] to-[#6ee7b7] border-[#10b981] shadow-[#10b981]/25",
  },
  {
    label: "Pre-A1 → B2+",
    hint: "Full pathway",
    icon: LuTrendingUp,
    accent: "from-[#e0f2fe] to-[#bae6fd] border-[#0ea5e9] shadow-[#0ea5e9]/25",
  },
];

export const KEC_SKILLS = [
  {
    label: "Speaking",
    detail: "Using English actively and confidently in class.",
    illustration: "/kids/illustrations/learning.svg",
    accent: "from-[#38bdf8] via-[#0ea5e9] to-[#6366f1]",
  },
  {
    label: "Listening",
    detail: "Following instructions, stories, and age-appropriate spoken English.",
    illustration: "/kids/illustrations/children.svg",
    accent: "from-[#fde047] via-[#fb923c] to-[#f97316]",
  },
  {
    label: "Vocabulary",
    detail: "Useful language built for real use, not just memorising.",
    illustration: "/kids/illustrations/confidence.svg",
    accent: "from-[#e879f9] via-[#c026d3] to-[#7c3aed]",
  },
  {
    label: "Grammar in context",
    detail: "Structures that help children understand and express more.",
    illustration: "/kids/illustrations/progression.svg",
    accent: "from-[#4ade80] via-[#10b981] to-[#06b6d4]",
  },
  {
    label: "Confidence & participation",
    detail: "Taking part naturally in a small group.",
    illustration: "/kids/illustrations/children.svg",
    accent: "from-[#818cf8] via-[#6366f1] to-[#4f46e5]",
  },
] as const;

export const KEC_STEPS = [
  {
    title: "Start with fit",
    detail: "Free level test, or Get Started if you'd like clarity first.",
    accent: "from-[#60a5fa] to-[#2563eb]",
  },
  {
    title: "We confirm the group",
    detail: "Matched by age, level, and best-fit availability.",
    accent: "from-[#818cf8] to-[#4f46e5]",
  },
  {
    title: "Enroll online",
    detail: "Straightforward enrollment and payment.",
    accent: "from-[#38bdf8] to-[#0284c7]",
  },
  {
    title: "We confirm, and your child starts",
    detail:
      "Group and timetable within 1 business day, then access through the platform.",
    accent: "from-[#a78bfa] to-[#7c3aed]",
  },
] as const;

export const KEC_PLATFORM_GAINS = [
  {
    label: "Visibility",
    detail: "See the structure and what comes next.",
  },
  {
    label: "Continuity",
    detail: "Connected between lessons, not fragmented.",
  },
  {
    label: "Less friction",
    detail: "Access and key information easy to follow.",
  },
] as const;

export const KEC_FAQ = [
  {
    q: "Can I pay in instalments?",
    a: "Yes. Group courses can be paid in two instalments.",
  },
  {
    q: "How do you decide the right group?",
    a: "By age, level, and best-fit availability.",
  },
  {
    q: "Not sure of your child's level?",
    a: "Start with the free level test, or use Get Started for guided placement.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes, a 14-day refund policy is available.",
  },
] as const;
