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

/* ============================================================
   Intensive English Course for Adults — page data (verbatim copy).
   Source: "Intensive English Course for Adults — v2" build deck.
   ============================================================ */

export const INTENSIVE_SNAPSHOT: { icon: IconType; value: string; label: string }[] = [
  { icon: LuCalendarDays, value: "5", label: "weeks" },
  { icon: LuRefreshCcw, value: "5", label: "live classes / week" },
  { icon: LuClock, value: "90", label: "min each" },
  { icon: LuUsers, value: "5–8", label: "per group" },
  { icon: LuWallet, value: "4490", label: "MDL" },
];

export const IS_THIS_YOU_RIGHT = [
  "Want English active most weekdays",
  "Move best with momentum, not gaps",
  "Can commit to a focused five-week window",
  "Want progress to compound — fast",
] as const;

export const IS_THIS_YOU_NOT_YET = [
  "Need recovery time between classes",
  "Want a lighter weekly load",
  "Prefer a steadier pace — the Adults English Course is the better fit",
] as const;

/**
 * "What 'intensive' actually means here" — the full-bleed swapping panels.
 * `image` = internet placeholder (Unsplash) standing in for a real asset.
 * ASSET HANDOFF: swap these URLs for hosted brand photography before launch.
 */
export const INTENSIVE_MEANS: {
  icon: IconType;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    icon: LuRefreshCcw,
    title: "Five classes a week",
    body: "English never goes cold between sessions.",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=2000&q=80",
    imageAlt: "Adults talking together around a table in a bright study space",
  },
  {
    icon: LuCalendarDays,
    title: "A tight five-week cycle",
    body: "Clear shape, not endless drift.",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=2000&q=80",
    imageAlt: "Open planner and notebook on a desk, marking out a study schedule",
  },
  {
    icon: LuUsers,
    title: "Small groups of 5–8",
    body: "Frequency without losing your voice in the room.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2000&q=80",
    imageAlt: "Small group of adults in conversation around a laptop",
  },
];

/** "The System" — pinned stepper items + their mini stat for the glass card. */
export const SYSTEM_STEPS: {
  icon: IconType;
  term: string;
  detail: string;
  statLabel: string;
  statValue: string;
}[] = [
  {
    icon: LuTarget,
    term: "Right level first",
    detail: "We place you before you enroll — the wrong level hurts more at this pace.",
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
];

export const HOW_IT_WORKS: { num: string; title: string; body: string }[] = [
  {
    num: "01",
    title: "Check your level",
    body: "Free test, or start with Get Started.",
  },
  {
    num: "02",
    title: "We confirm the fit",
    body: "Intensive isn't right for everyone, so we check first.",
  },
  {
    num: "03",
    title: "Start the cycle",
    body: "Enroll online and begin the five-week intensive.",
  },
];

export const INTENSIVE_FAQ: { q: string; a: string }[] = [
  { q: "How long is it?", a: "Five weeks." },
  { q: "How often are classes?", a: "Five live classes a week, 90 minutes each." },
  { q: "Group size?", a: "Small — 5 to 8 students." },
  { q: "Price?", a: "4490 MDL, payable in two instalments." },
  {
    q: "Right for every adult?",
    a: "No. If you need a steadier pace, the standard Adults English Course fits better.",
  },
  { q: "Not sure of your level?", a: "Start with the free level test." },
  {
    q: "Does it replace private lessons?",
    a: "No — different needs. Intensive is momentum inside a structured group.",
  },
];
