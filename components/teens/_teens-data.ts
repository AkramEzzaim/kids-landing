import type { IconType } from "react-icons";
import {
  LuCalendarDays,
  LuClock,
  LuMic,
  LuRefreshCcw,
  LuRoute,
  LuSparkles,
  LuTarget,
  LuTrendingUp,
  LuUserCheck,
  LuUsers,
  LuZap,
} from "react-icons/lu";

export const TEENS_CTAS = {
  primary: "Get Started",
  secondary: "Test Your Level",
} as const;

export const TEENS_COURSE_CTAS = {
  primary: "Enroll Now",
  secondary: "Take Free Level Test",
  primaryHint: "Guided online enrollment",
  secondaryHint: "5–10 min · CEFR-based",
} as const;

export const TEENS_INTENSIVE_CTAS = {
  primary: "Enroll Now",
  secondary: "Take Free Level Test",
  primaryHint: "Choose the faster route",
  secondaryHint: "Check intensive fit first",
} as const;

export type TeensPath = {
  title: string;
  specs: string;
  note?: string;
  href: string;
  featured?: boolean;
};

export const TEENS_PATHS: readonly TeensPath[] = [
  {
    title: "Teens English Course",
    specs: "8 weeks · 3 live/week · 90 min · groups of 5–8 · 4190 MDL",
    href: "/teens/levels-groups",
    featured: true,
  },
  {
    title: "Speaking Club",
    specs: "4 sessions/month · groups by age and level · 790 MDL/month",
    href: "#",
  },
  {
    title: "Intensive English Course",
    specs: "5 weeks · 5 live/week · 90 min · groups of 5–8 · 4490 MDL",
    note: "For learners ready for a faster path",
    href: "/teens/intensive-english-course",
  },
] as const;

export const TEENS_WHY_POINTS: readonly { label: string; icon: IconType }[] = [
  { label: "More active use, not passive recognition", icon: LuMic },
  { label: "Better level fit, so speaking feels possible", icon: LuUserCheck },
  { label: "Stronger weekly rhythm between lessons", icon: LuRefreshCcw },
  { label: "A clearer route from one stage to the next", icon: LuRoute },
  { label: "A course that feels more grown-up", icon: LuSparkles },
] as const;

export const TEENS_CONFIDENCE_POINTS: readonly {
  title: string;
  body: string;
  icon: IconType;
}[] = [
  {
    title: "Speaking confidence",
    body: "Regular use in the right environment reduces hesitation over time.",
    icon: LuMic,
  },
  {
    title: "Real communication",
    body: "English moves beyond exercises into more active use.",
    icon: LuTarget,
  },
  {
    title: "Participation",
    body: "Small groups and level fit make it easier to speak up.",
    icon: LuUsers,
  },
  {
    title: "Visible progress",
    body: "When teens feel improvement, they stay more engaged.",
    icon: LuTrendingUp,
  },
] as const;

export const TEENS_STRUCTURE_SPECS: readonly { label: string; icon: IconType }[] = [
  { label: "8-week core course", icon: LuCalendarDays },
  { label: "3 live classes per week", icon: LuRefreshCcw },
  { label: "90 minutes per class", icon: LuClock },
  { label: "Groups of 5–8", icon: LuUsers },
  { label: "Placement by level and stage", icon: LuUserCheck },
  { label: "CEFR-based progression", icon: LuRoute },
  { label: "Speaking Club and intensive add-ons", icon: LuZap },
] as const;

export const TEENS_STRUCTURE_MEANS: readonly { title: string; body: string }[] = [
  {
    title: "Start in the right place",
    body: "Wrong level slows progress and damages confidence.",
  },
  {
    title: "Build through a fixed rhythm",
    body: "Regular sessions keep English active and connected.",
  },
  {
    title: "Move through a clearer route",
    body: "Part of a progression, not a stand-alone block.",
  },
  {
    title: "Add momentum where useful",
    body: "Speaking Club and intensive options without breaking the system.",
  },
] as const;

export const TEENS_STEPS: readonly { num: string; title: string; body: string }[] = [
  {
    num: "01",
    title: "Take the free level test",
    body: "Start with a clearer picture of where the learner is now.",
  },
  {
    num: "02",
    title: "Get the right recommendation",
    body: "We match level, goals, and format to the best-fit path.",
  },
  {
    num: "03",
    title: "Join a course that fits",
    body: "The learner starts in a group and structure that make sense from day one.",
  },
  {
    num: "04",
    title: "Keep moving with continuity",
    body: "Platform access and progression logic keep the path connected.",
  },
] as const;

export const TEENS_PLATFORM_POINTS: readonly { label: string; detail: string }[] = [
  {
    label: "Access",
    detail: "The learner knows where the course lives and how to enter it.",
  },
  {
    label: "Continuity",
    detail: "The path feels connected between sessions.",
  },
  {
    label: "Organisation",
    detail: "Materials and structure are easier to follow.",
  },
  {
    label: "Clarity",
    detail: "The next step feels clearer, not buried in scattered tools.",
  },
] as const;

export const TEENS_FAQ: readonly { q: string; a: string }[] = [
  {
    q: "How long is the teen course?",
    a: "The core Teens English Course runs for 8 weeks.",
  },
  {
    q: "How often are the classes?",
    a: "3 live classes per week, each lasting 90 minutes.",
  },
  {
    q: "How big are the groups?",
    a: "Groups are kept small, with 5–8 students.",
  },
  {
    q: "How much does the course cost?",
    a: "The Teens English Course is 4190 MDL.",
  },
  {
    q: "Is there a speaking option outside the main course?",
    a: "Yes. Speaking Club runs monthly with 4 sessions for 790 MDL/month.",
  },
  {
    q: "Is there a faster option?",
    a: "Yes. Intensive English: 5 weeks, 5 classes/week, 90 minutes, 4490 MDL.",
  },
  {
    q: "What if we do not know the learner's level?",
    a: "Start with the free level test.",
  },
] as const;
