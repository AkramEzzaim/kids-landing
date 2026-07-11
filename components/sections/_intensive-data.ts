import type { IconType } from "react-icons";
import {
  LuCalendarDays,
  LuClock,
  LuUsers,
  LuWallet,
  LuTarget,
  LuMonitor,
  LuSparkles,
  LuRefreshCcw,
} from "react-icons/lu";
import type { PageSegment } from "@/lib/page-segment";

/* ============================================================
   Intensive English Course — page data by segment.
   ============================================================ */

export type IntensiveSnapshotChip = { icon: IconType; value: string; label: string };

export type IntensiveContent = {
  hero: {
    badge: string;
    lead: string;
    accent: string;
    sub: string;
    mediaLabel: string;
  };
  isThisYou: {
    eyebrow: string;
    lead: string;
    accent: string;
    subtitle: string;
    banner: string;
    rightHeading: string;
    rightMedia: string;
    notYetHeading: string;
    notYetMedia: string;
    right: readonly string[];
    notYet: readonly string[];
  };
  means: readonly { icon: IconType; title: string; body: string }[];
  meansCoda: { lead: string; accent: string };
  system: {
    eyebrow: string;
    lead: string;
    accent: string;
    body: string;
    steps: readonly {
      icon: IconType;
      term: string;
      detail: string;
      statLabel: string;
      statValue: string;
    }[];
  };
  howItWorks: readonly { num: string; title: string; body: string; icon: IconType }[];
  faq: readonly { q: string; a: string }[];
  finalCta: {
    lead: string;
    accent: string;
    sub: string;
    support: string;
  };
};

const INTENSIVE_MEANS_SHARED = [
  {
    icon: LuRefreshCcw,
    title: "Five classes a week",
    body: "English never goes cold between sessions.",
  },
  {
    icon: LuCalendarDays,
    title: "A tight five-week cycle",
    body: "Clear shape, not endless drift.",
  },
  {
    icon: LuUsers,
    title: "Small groups of 5–8",
    body: "Frequency without losing your voice in the room.",
  },
] as const;

const INTENSIVE: Record<PageSegment, IntensiveContent> = {
  adults: {
    hero: {
      badge: "INTENSIVE ENGLISH · ADULTS",
      lead: "Real momentum",
      accent: "in five weeks.",
      sub: "An intensive English course for adults who want the language active almost every day, inside a structure that keeps the pace clear, not chaotic.",
      mediaLabel: "Hero: adult learner in a live class",
    },
    isThisYou: {
      eyebrow: "The right rhythm",
      lead: "Intensive isn't ",
      accent: "for everyone.",
      subtitle: "And that's the point. It works when the rhythm fits you.",
      banner: "Pick the rhythm that makes your effort compound, not the one that just looks harder.",
      rightHeading: "Right if you",
      rightMedia: "Adult learner in their rhythm",
      notYetHeading: "Not yet if you",
      notYetMedia: "Steadier pace, a lighter week",
      right: [
        "Want English active most weekdays",
        "Move best with momentum, not gaps",
        "Can commit to a focused five-week window",
        "Want progress to compound, fast",
      ],
      notYet: [
        "Need recovery time between classes",
        "Want a lighter weekly load",
        "Prefer a steadier pace. The Adults English Course is the better fit",
      ],
    },
    means: [...INTENSIVE_MEANS_SHARED],
    meansCoda: { lead: "Speed isn't the product.", accent: "Rhythm is." },
    system: {
      eyebrow: "The system",
      lead: "Frequency only works",
      accent: "with structure.",
      body: "More classes don't fix anything on their own. The system around them does.",
      steps: [
        {
          icon: LuTarget,
          term: "Right level first",
          detail: "We place you before you enroll. The wrong level hurts more at this pace.",
          statLabel: "PLACEMENT",
          statValue: "Before you enroll",
        },
        {
          icon: LuUsers,
          term: "Small groups",
          detail: "5–8 keeps you talking, not watching.",
          statLabel: "GROUP",
          statValue: "5–8 learners",
        },
        {
          icon: LuMonitor,
          term: "Platform between classes",
          detail: "The thread stays unbroken outside the room.",
          statLabel: "CONTINUITY",
          statValue: "Never goes cold",
        },
        {
          icon: LuSparkles,
          term: "The Bridgeway difference",
          detail: "You're not joining more classes. You're joining a tighter system.",
          statLabel: "SYSTEM",
          statValue: "Tighter, not just faster",
        },
      ],
    },
    howItWorks: [
      { num: "01", title: "Check your level", body: "Free test, or start with Get Started.", icon: LuTarget },
      { num: "02", title: "We confirm the fit", body: "Intensive isn't right for everyone, so we check first.", icon: LuUsers },
      { num: "03", title: "Start the cycle", body: "Enroll online and begin the five-week intensive.", icon: LuRefreshCcw },
    ],
    faq: [
      { q: "How long is it?", a: "Five weeks." },
      { q: "How often are classes?", a: "Five live classes a week, 90 minutes each." },
      { q: "Group size?", a: "Small: 5 to 8 students." },
      { q: "Price?", a: "4490 MDL, payable in two instalments." },
      { q: "Right for every adult?", a: "No. If you need a steadier pace, the standard Adults English Course fits better." },
      { q: "Not sure of your level?", a: "Start with the free level test." },
      { q: "Does it replace private lessons?", a: "No. Different needs. Intensive is momentum inside a structured group." },
    ],
    finalCta: {
      lead: "Ready for",
      accent: "the faster route?",
      sub: "If the rhythm fits, this is where momentum starts.",
      support: "5 weeks · 5 classes/week · groups of 5–8 · 4490 MDL",
    },
  },
  teens: {
    hero: {
      badge: "INTENSIVE ENGLISH · TEENS",
      lead: "More rhythm.",
      accent: "Faster push.",
      sub: "Five live classes a week for teens ready for a stronger, shorter cycle. Same structure, faster pace.",
      mediaLabel: "Hero: teen learner in a live class",
    },
    isThisYou: {
      eyebrow: "When intensive fits",
      lead: "Not for every teen. ",
      accent: "For the right rhythm.",
      subtitle: "For learners who benefit from higher weekly frequency, not the default path.",
      banner: "Not whether intensive sounds better. Whether the learner is ready.",
      rightHeading: "Makes sense when",
      rightMedia: "Teen learner in a focused rhythm",
      notYetHeading: "Better fit elsewhere",
      notYetMedia: "Steadier pace, standard course",
      right: [
        "Want a faster route",
        "Handle higher weekly frequency",
        "Need English active most weekdays",
        "Ready for a concentrated format",
      ],
      notYet: [
        "Need more recovery between classes",
        "Want a lighter weekly load",
        "Prefer a steadier pace. The Teens English Course is the better fit",
      ],
    },
    means: [
      { icon: LuRefreshCcw, title: "Five classes a week", body: "5 live classes per week keep English active." },
      { icon: LuCalendarDays, title: "A tight five-week cycle", body: "5 weeks, more focus, more urgency." },
      { icon: LuUsers, title: "Small groups of 5–8", body: "Frequency without getting lost in the room." },
    ],
    meansCoda: { lead: "Rhythm matters more than", accent: "speed alone." },
    system: {
      eyebrow: "The system",
      lead: "Frequency only works",
      accent: "with structure.",
      body: "High frequency can feel powerful or chaotic. Structure makes the difference.",
      steps: [
        {
          icon: LuTarget,
          term: "Right level first",
          detail: "Clear level fit before starting. Wrong level hurts more at this pace.",
          statLabel: "PLACEMENT",
          statValue: "Before you enroll",
        },
        {
          icon: LuUsers,
          term: "Small groups",
          detail: "5–8 keeps learners talking, not watching.",
          statLabel: "GROUP",
          statValue: "5–8 learners",
        },
        {
          icon: LuMonitor,
          term: "Platform between classes",
          detail: "The path stays connected between sessions.",
          statLabel: "CONTINUITY",
          statValue: "Never goes cold",
        },
        {
          icon: LuSparkles,
          term: "The Bridgeway difference",
          detail: "Not just more classes. A tighter system around them.",
          statLabel: "SYSTEM",
          statValue: "Tighter, not just faster",
        },
      ],
    },
    howItWorks: [
      { num: "01", title: "Check level and fit", body: "Get Started or the free level test.", icon: LuTarget },
      { num: "02", title: "Confirm intensive fit", body: "We check whether the faster rhythm suits.", icon: LuUsers },
      { num: "03", title: "Start the cycle", body: "Enroll online and begin the five-week intensive.", icon: LuRefreshCcw },
    ],
    faq: [
      { q: "How long is the course?", a: "5 weeks." },
      { q: "How often are the classes?", a: "5 live classes per week, 90 minutes each." },
      { q: "How big are the groups?", a: "5–8 students." },
      { q: "How much does it cost?", a: "4490 MDL." },
      { q: "Can we pay in instalments?", a: "Yes, in 2 instalments." },
      { q: "Is intensive right for every learner?", a: "No. Best for teens ready for a stronger rhythm. Otherwise, choose the standard Teens English Course." },
      { q: "Not sure of the learner's level?", a: "Take the free level test or use Get Started." },
    ],
    finalCta: {
      lead: "Faster route.",
      accent: "Right fit first.",
      sub: "For teens ready for a stronger weekly rhythm. Faster progress from structure, not weaker promises.",
      support: "5-week course · 5 live classes per week · groups of 5–8 · 4490 MDL",
    },
  },
};

export function getIntensiveContent(segment: PageSegment): IntensiveContent {
  return INTENSIVE[segment];
}

/** @deprecated Use getIntensiveContent(segment).hero snapshot via segment-aware chips */
export const INTENSIVE_SNAPSHOT: IntensiveSnapshotChip[] = [
  { icon: LuCalendarDays, value: "5", label: "weeks" },
  { icon: LuRefreshCcw, value: "5", label: "live classes / week" },
  { icon: LuClock, value: "90", label: "min each" },
  { icon: LuUsers, value: "5–8", label: "per group" },
  { icon: LuWallet, value: "4490", label: "MDL" },
];

export function getIntensiveSnapshot(_segment: PageSegment): IntensiveSnapshotChip[] {
  return INTENSIVE_SNAPSHOT;
}

/** Back-compat exports for adults-only imports */
export const IS_THIS_YOU_RIGHT = INTENSIVE.adults.isThisYou.right;
export const IS_THIS_YOU_NOT_YET = INTENSIVE.adults.isThisYou.notYet;
export const INTENSIVE_MEANS = INTENSIVE.adults.means;
export const SYSTEM_STEPS = INTENSIVE.adults.system.steps;
export const HOW_IT_WORKS = INTENSIVE.adults.howItWorks;
export const INTENSIVE_FAQ = INTENSIVE.adults.faq;
