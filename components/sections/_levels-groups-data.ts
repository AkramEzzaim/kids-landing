import type { IconType } from "react-icons";
import {
  LuGauge,
  LuSparkles,
  LuTrendingUp,
  LuUsers,
} from "react-icons/lu";
import type { PageSegment } from "@/lib/page-segment";

export type PlacementPanel = {
  id: string;
  menuTitle: string;
  headline: string;
  body: string;
  caption: string;
  metrics?: readonly { label: string; value: string }[];
  points?: readonly {
    term: string;
    detail: string;
    icon: IconType;
    tile: "white" | "soft" | "royal" | "navy";
    badge: "blue" | "soft" | "navy";
  }[];
  variant: "risk" | "difference";
};

export type LevelsGroupsContent = {
  hero: {
    badge: string;
    lead: string;
    accent: string;
    sub: string;
    support: string;
  };
  placement: {
    eyebrow: string;
    lead: string;
    accent: string;
    subtitle: string;
    finale: string;
    panels: readonly PlacementPanel[];
  };
  starting: {
    eyebrow: string;
    lead: string;
    accent: string;
    subtitle: string;
    pathwayLabel: string;
    pathwayHeading: string;
  };
  groupLearning: {
    lead: string;
    accent: string;
    body: string;
    features: readonly { label: string; icon: IconType }[];
    points: readonly { title: string; body: string; icon: IconType }[];
    enrollLine: string;
  };
};

const ADULTS_PLACEMENT_PANELS: readonly PlacementPanel[] = [
  {
    id: "low",
    menuTitle: "Level is too low",
    headline: "Level is too low",
    body: "The course feels slow, redundant, and frustrating.",
    caption:
      "When the level sits below your real ability, every session feels like repetition instead of progress.",
    metrics: [
      { label: "Pace", value: "Feels redundant" },
      { label: "Motivation", value: "Drops quickly" },
      { label: "ROI", value: "Time feels wasted" },
    ],
    variant: "risk",
  },
  {
    id: "high",
    menuTitle: "Level is too high",
    headline: "Level is too high",
    body: "Speaking confidence drops and you start holding back.",
    caption:
      "A group that moves too fast quietly trains hesitation, especially in live speaking moments.",
    metrics: [
      { label: "Confidence", value: "Erodes in live use" },
      { label: "Participation", value: "You hold back" },
      { label: "Momentum", value: "Hard to sustain" },
    ],
    variant: "risk",
  },
  {
    id: "group",
    menuTitle: "Group fit is weak",
    headline: "Group fit is weak",
    body: "Participation becomes harder and momentum breaks.",
    caption:
      "Even the right level fails when the group rhythm, pace, and participation style do not match you.",
    metrics: [
      { label: "Engagement", value: "Inconsistent" },
      { label: "Rhythm", value: "Breaks early" },
      { label: "Progress", value: "Feels uneven" },
    ],
    variant: "risk",
  },
  {
    id: "difference",
    menuTitle: "The Bridgeway Difference",
    headline: "The Bridgeway Difference",
    body: "Placement shapes four things.",
    caption: "Placement protects your time: comfort, pace, participation, and return.",
    points: [
      { term: "Comfort", detail: "How confident you feel speaking up.", icon: LuSparkles, tile: "white", badge: "soft" },
      { term: "Pace", detail: "Challenged without burning out.", icon: LuGauge, tile: "royal", badge: "blue" },
      { term: "Participation", detail: "Active engagement, not passive listening.", icon: LuUsers, tile: "soft", badge: "blue" },
      { term: "ROI", detail: "Every hour feels worth your time.", icon: LuTrendingUp, tile: "navy", badge: "blue" },
    ],
    variant: "difference",
  },
];

const TEENS_PLACEMENT_PANELS: readonly PlacementPanel[] = [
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
    variant: "risk",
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
    variant: "risk",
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
    variant: "risk",
  },
  {
    id: "difference",
    menuTitle: "What it shapes",
    headline: "Placement shapes what follows",
    body: "It affects comfort, pace, participation, and what comes next.",
    caption: "The right group protects progress and motivation.",
    points: [
      { term: "Comfort", detail: "Confidence to speak up.", icon: LuSparkles, tile: "white", badge: "soft" },
      { term: "Pace", detail: "Challenged, not lost.", icon: LuGauge, tile: "royal", badge: "blue" },
      { term: "Participation", detail: "Active, not passive.", icon: LuUsers, tile: "soft", badge: "blue" },
      { term: "Next step", detail: "A clearer route forward.", icon: LuTrendingUp, tile: "navy", badge: "blue" },
    ],
    variant: "difference",
  },
];

import {
  LuCalendarRange,
  LuClock,
  LuFlag,
  LuMic,
  LuUserCheck,
  LuVideo,
} from "react-icons/lu";

const LEVELS_GROUPS: Record<PageSegment, LevelsGroupsContent> = {
  adults: {
    hero: {
      badge: "ADULTS ENGLISH COURSE",
      lead: "Better English.",
      accent: "The right level.",
      sub: "Structured group classes with small groups, clear placement, and a weekly rhythm built for adults.",
      support: "Small groups • level fit • weekly rhythm",
    },
    placement: {
      eyebrow: "Why placement matters for adults",
      lead: "For adults, the wrong level",
      accent: "costs the most",
      subtitle:
        "Wrong placement slows progress and weakens confidence. For adults, fit matters because time does.",
      finale:
        "For adults, the right starting point is not a detail. It is one of the strongest drivers of progress.",
      panels: ADULTS_PLACEMENT_PANELS,
    },
    starting: {
      eyebrow: "How your starting point is determined",
      lead: "How we determine",
      accent: "your starting point",
      subtitle:
        "You should not have to guess your level before choosing a course. Each step below narrows the fit before you ever pay.",
      pathwayLabel: "Adults pathway",
      pathwayHeading: "Adults pathway: A1 to C2",
    },
    groupLearning: {
      lead: "Built for",
      accent: "adult reality.",
      body: "Group learning isn't the \"cheaper option.\" Designed well, it is the most practical path to fluency for busy adults.",
      features: [
        { label: "Groups of 5–8 peers", icon: LuUsers },
        { label: "3 Live online classes / week", icon: LuVideo },
        { label: "Focused 8-week cycles", icon: LuCalendarRange },
      ],
      points: [
        { title: "Protected Momentum", body: "An 8-week cycle gives you a clear finish line instead of an endless obligation.", icon: LuFlag },
        { title: "Active Volume", body: "Regular live sessions provide the real-time speaking practice solo study can't match.", icon: LuMic },
        { title: "Respects Your Time", body: "3 classes a week keep your skills sharp without causing scheduling chaos.", icon: LuClock },
        { title: "Built-In Accountability", body: "Small, level-matched groups keep the pace alive when life gets busy.", icon: LuUserCheck },
      ],
      enrollLine:
        "You don't need more content. You need a better system around the effort you are already willing to make.",
    },
  },
  teens: {
    hero: {
      badge: "TEENS ENGLISH COURSE",
      lead: "English that becomes ",
      accent: "usable.",
      sub: "Structured groups for stronger speaking, better confidence, and a clearer level path.",
      support: "Small groups · level fit · stronger speaking over time",
    },
    placement: {
      eyebrow: "Placement for teens",
      lead: "Start in the ",
      accent: "right group.",
      subtitle: "Wrong level hurts confidence, participation, and pace.",
      finale: "The right group protects progress and motivation.",
      panels: TEENS_PLACEMENT_PANELS,
    },
    starting: {
      eyebrow: "Starting level",
      lead: "How we find the ",
      accent: "right level.",
      subtitle:
        "Free level test or Get Started. Fewer bad placements, better fit from day one.",
      pathwayLabel: "Teens pathway",
      pathwayHeading: "Teens pathway: A1 to C2",
    },
    groupLearning: {
      lead: "Built for",
      accent: "how teens learn.",
      body: "For many teens, confidence grows faster in a strong small group than in solo study.",
      features: [
        { label: "Groups of 5–8", icon: LuUsers },
        { label: "3 live classes / week", icon: LuVideo },
        { label: "8-week cycles", icon: LuCalendarRange },
      ],
      points: [
        { title: "More participation", body: "Small groups mean more room to answer and speak.", icon: LuFlag },
        { title: "Less hesitation", body: "Better fit reduces the fear of being behind.", icon: LuMic },
        { title: "Better rhythm", body: "Live groups keep English more active than solo study.", icon: LuClock },
        { title: "Real motivation", body: "Engagement rises when the group feels right.", icon: LuUserCheck },
      ],
      enrollLine:
        "The right group turns passive knowledge into English they can actually use.",
    },
  },
};

export function getLevelsGroupsContent(segment: PageSegment): LevelsGroupsContent {
  return LEVELS_GROUPS[segment];
}

export function getPlacementPanels(segment: PageSegment): readonly PlacementPanel[] {
  return LEVELS_GROUPS[segment].placement.panels;
}
