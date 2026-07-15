import {
  LuBookOpen,
  LuCalendarClock,
  LuClock,
  LuEar,
  LuMessageCircle,
  LuMic,
  LuRadio,
  LuSparkles,
  LuUserCheck,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import type { IconType } from "react-icons";

export const KIP_SPEC_CHIPS = [
  { icon: LuClock, text: "60-min lessons" },
  { icon: LuWallet, text: "single 520 MDL" },
  { icon: LuWallet, text: "10-pack 4900 MDL" },
] as const;

export const KIP_WHY_REASONS: {
  label: string;
  detail: string;
  icon: IconType;
}[] = [
  {
    label: "Personalised attention",
    detail: "The lesson is built entirely around the child.",
    icon: LuUserCheck,
  },
  {
    label: "Flexible pacing",
    detail: "More time where the child needs it most.",
    icon: LuClock,
  },
  {
    label: "Focused support",
    detail: "For specific gaps, hesitations, or goals.",
    icon: LuSparkles,
  },
  {
    label: "Scheduling flexibility",
    detail: "Fits family routines better than fixed group timing.",
    icon: LuCalendarClock,
  },
];

export const KIP_FORMAT_CARDS: {
  label: string;
  hint: string;
  icon: IconType;
  accent: string;
}[] = [
  {
    label: "Live online private lessons",
    hint: "One-to-one live",
    icon: LuRadio,
    accent: "from-[#ede9fe] to-[#c4b5fd] border-[#8b5cf6] shadow-[#8b5cf6]/25",
  },
  {
    label: "60 minutes",
    hint: "Focused sessions",
    icon: LuClock,
    accent: "from-[#ffedd5] to-[#fdba74] border-[#f97316] shadow-[#f97316]/25",
  },
  {
    label: "Placed by age & level",
    hint: "Right-fit placement",
    icon: LuUserCheck,
    accent: "from-[#d1fae5] to-[#6ee7b7] border-[#10b981] shadow-[#10b981]/25",
  },
  {
    label: "Timetable by availability",
    hint: "Agreed around fit",
    icon: LuCalendarClock,
    accent: "from-[#dbeafe] to-[#93c5fd] border-[#3b82f6] shadow-[#3b82f6]/25",
  },
  {
    label: "Single lesson 520 MDL",
    hint: "One 60-minute lesson",
    icon: LuWallet,
    accent: "from-[#fef9c3] to-[#fde047] border-[#eab308] shadow-[#eab308]/25",
  },
  {
    label: "10-lesson pack 4900 MDL",
    hint: "Pack option",
    icon: LuWallet,
    accent: "from-[#fce7f3] to-[#f9a8d4] border-[#ec4899] shadow-[#ec4899]/25",
  },
];

export const KIP_FOCUS_TAGS: {
  label: string;
  icon: IconType;
  accent: string;
  tilt: string;
}[] = [
  {
    label: "speaking confidence",
    icon: LuMic,
    accent: "from-[#38bdf8] via-[#0ea5e9] to-[#6366f1]",
    tilt: "-rotate-[2.5deg]",
  },
  {
    label: "listening support",
    icon: LuEar,
    accent: "from-[#fde047] via-[#fb923c] to-[#f97316]",
    tilt: "rotate-[2deg]",
  },
  {
    label: "vocabulary expansion",
    icon: LuBookOpen,
    accent: "from-[#e879f9] via-[#c026d3] to-[#7c3aed]",
    tilt: "rotate-[1.5deg]",
  },
  {
    label: "grammar in use",
    icon: LuMessageCircle,
    accent: "from-[#4ade80] via-[#10b981] to-[#06b6d4]",
    tilt: "-rotate-[1.5deg]",
  },
  {
    label: "participation confidence",
    icon: LuUsers,
    accent: "from-[#818cf8] via-[#6366f1] to-[#4f46e5]",
    tilt: "rotate-[2.5deg]",
  },
  {
    label: "fluency through individual live practice",
    icon: LuSparkles,
    accent: "from-[#fda4af] via-[#f472b6] to-[#ec4899]",
    tilt: "-rotate-[1deg]",
  },
];

export const KIP_STEPS = [
  {
    lead: "Start",
    highlight: "with fit",
    tail: "Free level test, or Get Started for the right starting point.",
    line: "Start with fit: free level test, or Get Started for the right starting point.",
    illustration: "children" as const,
    cardBg:
      "[background:radial-gradient(130%_90%_at_12%_0%,#93c5fd_0%,#3b82f6_42%,#2563eb_100%)]",
    blobPos: "left-[6%] top-[16%]",
    blobClass: "bg-[#bfdbfe] shadow-[0_0_80px_24px_rgba(191,219,254,0.55)]",
    hideBlob: false,
  },
  {
    lead: "We confirm",
    highlight: "1:1 is the best fit",
    tail: "If it makes more sense than the group path, we guide you there.",
    line: "We confirm 1:1 is the best fit, and guide you if the group path makes more sense.",
    illustration: "astronaut" as const,
    cardBg:
      "[background:radial-gradient(130%_90%_at_18%_0%,#7dd3fc_0%,#38bdf8_35%,#3b82f6_100%)]",
    blobPos: "left-[10%] top-[20%]",
    blobClass: "bg-[#e0f2fe] shadow-[0_0_80px_24px_rgba(224,242,254,0.6)]",
    hideBlob: false,
  },
  {
    lead: "Choose",
    highlight: "your option",
    tail: "A single 60-minute lesson, or the 10-lesson pack.",
    line: "Choose your option: a single 60-minute lesson, or the 10-lesson pack.",
    illustration: "rocket" as const,
    cardBg:
      "[background:radial-gradient(130%_90%_at_10%_0%,#60a5fa_0%,#2563eb_48%,#1d4ed8_100%)]",
    blobPos: "left-[8%] top-[18%]",
    blobClass: "bg-[#dbeafe] shadow-[0_0_80px_24px_rgba(219,234,254,0.55)]",
    hideBlob: false,
  },
  {
    lead: "We confirm the schedule,",
    highlight: "your child starts",
    tail: "Organised around best-fit availability, then a focused one-to-one route.",
    line: "We confirm the schedule, and your child starts on a focused one-to-one route.",
    illustration: "rocket-launch" as const,
    cardBg:
      "[background:radial-gradient(130%_90%_at_14%_0%,#bae6fd_0%,#60a5fa_38%,#3b82f6_100%)]",
    blobPos: "left-[12%] top-[14%]",
    blobClass: "bg-[#fde047]/35 shadow-[0_0_80px_24px_rgba(253,224,71,0.45)]",
    hideBlob: true,
  },
] as const;

export const KIP_PLATFORM_GAINS = [
  {
    label: "Visibility",
    detail: "A clear sense of the lesson path.",
  },
  {
    label: "Continuity",
    detail: "Easier access between lessons.",
  },
  {
    label: "Less friction",
    detail: "No confusion about what comes next.",
  },
] as const;

export const KIP_FAQ = [
  {
    q: "Private lessons or the group course?",
    a: "If your child needs more individual attention, flexibility, or a tailored pace, private may fit better. Otherwise the Kids English Course is usually the stronger main path.",
  },
  {
    q: "Can lessons be rescheduled?",
    a: "Changes are handled with notice and a valid reason, per the course policy.",
  },
  {
    q: "Are they live?",
    a: "Yes. Delivered as live online lessons.",
  },
  {
    q: "Not sure of your child's level?",
    a: "Start with the free level test, or use Get Started.",
  },
] as const;
