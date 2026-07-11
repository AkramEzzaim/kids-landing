import type { IconType } from "react-icons";
import {
  LuCalendarDays,
  LuClock,
  LuCreditCard,
  LuFileText,
  LuGauge,
  LuLayers,
  LuMic,
  LuRefreshCcw,
  LuRoute,
  LuSparkles,
  LuTrendingUp,
  LuUserCheck,
  LuUsers,
  LuWallet,
} from "react-icons/lu";

export const TLG_SPEC_CHIPS: readonly { icon: IconType; text: string }[] = [
  { icon: LuCalendarDays, text: "8 weeks" },
  { icon: LuRefreshCcw, text: "3 live/week" },
  { icon: LuClock, text: "90 min" },
  { icon: LuUsers, text: "groups of 5–8" },
  { icon: LuWallet, text: "4190 MDL" },
  { icon: LuCreditCard, text: "2 instalments" },
] as const;

export const TLG_PLACEMENT_PANELS: readonly {
  id: string;
  menuTitle: string;
  headline: string;
  body: string;
  caption: string;
  metrics?: readonly { label: string; value: string }[];
  points?: readonly { term: string; detail: string; icon: IconType }[];
}[] = [
  {
    id: "low",
    menuTitle: "Too low",
    headline: "Level is too low",
    body: "Boredom replaces momentum.",
    caption: "Below real ability, every session feels like repetition.",
    metrics: [
      { label: "Engagement", value: "Drops fast" },
      { label: "Pace", value: "Feels redundant" },
      { label: "Motivation", value: "Fades" },
    ],
  },
  {
    id: "high",
    menuTitle: "Too high",
    headline: "Level is too high",
    body: "Confidence drops. The learner holds back.",
    caption: "A fast group quietly trains hesitation in live speaking.",
    metrics: [
      { label: "Confidence", value: "Erodes" },
      { label: "Participation", value: "Drops" },
      { label: "Momentum", value: "Hard to rebuild" },
    ],
  },
  {
    id: "group",
    menuTitle: "Weak fit",
    headline: "Group fit is weak",
    body: "Participation suffers. Speaking confidence stalls.",
    caption: "Right level still fails when rhythm and pace do not match.",
    metrics: [
      { label: "Participation", value: "Uneven" },
      { label: "Rhythm", value: "Breaks early" },
      { label: "Progress", value: "Feels patchy" },
    ],
  },
  {
    id: "shapes",
    menuTitle: "What it shapes",
    headline: "Placement shapes what follows",
    body: "It affects comfort, pace, participation, and what comes next.",
    caption: "The right group protects progress and motivation.",
    points: [
      { term: "Comfort", detail: "Confidence to speak up.", icon: LuSparkles },
      { term: "Pace", detail: "Challenged, not lost.", icon: LuGauge },
      { term: "Participation", detail: "Active, not passive.", icon: LuUsers },
      { term: "Next step", detail: "A clearer route forward.", icon: LuTrendingUp },
    ],
  },
] as const;

export const TLG_STARTING_STEPS: readonly {
  num: string;
  title: string;
  icon: IconType;
  body: string;
}[] = [
  {
    num: "01",
    title: "Free level test",
    icon: LuFileText,
    body: "Quick online check of current level.",
  },
  {
    num: "02",
    title: "Stage fit",
    icon: LuRoute,
    body: "Placed in the teen route, not a mixed-age setup.",
  },
  {
    num: "03",
    title: "Group-fit logic",
    icon: LuLayers,
    body: "Level and availability, not just the next open slot.",
  },
  {
    num: "04",
    title: "Final recommendation",
    icon: LuSparkles,
    body: "Guided to the right group before payment.",
  },
] as const;

export const TLG_PATHWAY_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export const TLG_BRIDGE_LEVELS = ["A2+", "B2+"] as const;

export const TLG_GROUP_NEEDS: readonly string[] = [
  "Room to participate",
  "More chances to speak",
  "Stronger peer rhythm",
  "Less fear of falling behind",
  "A pace they can hold confidently",
] as const;

export const TLG_GROUP_FORMAT: readonly { label: string; icon: IconType }[] = [
  { label: "Groups of 5–8", icon: LuUsers },
  { label: "Live online classes", icon: LuMic },
  { label: "Level-based placement", icon: LuUserCheck },
  { label: "Weekly rhythm", icon: LuRefreshCcw },
  { label: "Clear progression", icon: LuRoute },
] as const;

export const TLG_GROUP_BENEFITS: readonly { title: string; body: string; icon: IconType }[] = [
  {
    title: "More participation",
    body: "Small groups mean more room to answer and speak.",
    icon: LuUsers,
  },
  {
    title: "Less hesitation",
    body: "Better fit reduces the fear of being behind.",
    icon: LuMic,
  },
  {
    title: "Better rhythm",
    body: "Live groups keep English more active than solo study.",
    icon: LuRefreshCcw,
  },
  {
    title: "Real motivation",
    body: "Engagement rises when the group feels right.",
    icon: LuTrendingUp,
  },
] as const;

export const TLG_PROGRESS_POINTS: readonly { title: string; body: string }[] = [
  {
    title: "8-week cycle",
    body: "Clear shape, not an endless stretch.",
  },
  {
    title: "3 classes per week",
    body: "Enough contact to build continuity.",
  },
  {
    title: "90-minute lessons",
    body: "Time for meaningful live use.",
  },
  {
    title: "CEFR progression",
    body: "A route forward, not random blocks.",
  },
  {
    title: "Clear next step",
    body: "Learners see where they are and what follows.",
  },
] as const;

export const TLG_FAQ: readonly { q: string; a: string }[] = [
  { q: "How long is the course?", a: "8 weeks." },
  { q: "How often are the classes?", a: "3 live classes per week, 90 minutes each." },
  { q: "How big are the groups?", a: "5–8 students." },
  { q: "How much does it cost?", a: "4190 MDL." },
  { q: "Can we pay in instalments?", a: "Yes, in 2 instalments." },
  { q: "How do you decide the right group?", a: "By level, stage, and best-fit availability." },
  { q: "Not sure of the learner's level?", a: "Take the free level test or use Get Started." },
] as const;
