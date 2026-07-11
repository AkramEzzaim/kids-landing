import type { IconType } from "react-icons";
import { LuFileText, LuRoute, LuLayers, LuSparkles } from "react-icons/lu";
import type { PageSegment } from "@/lib/page-segment";

/* ============================================================
   Shared "starting point" step data — one source of truth for the
   timeline / switcher sections (sc-starting-split, sc-starting-reveal).
   ============================================================ */

export type StartingStep = {
  num: string;
  title: string;
  icon: IconType;
  body: string;
};

export const STARTING_STEPS: readonly StartingStep[] = [
  {
    num: "01",
    title: "Free level test",
    icon: LuFileText,
    body: "A quick online test gives a clearer estimate of your current English level.",
  },
  {
    num: "02",
    title: "Adult path fit",
    icon: LuRoute,
    body: "You are placed inside the adults route, not inside a generic, mixed-audience setup.",
  },
  {
    num: "03",
    title: "Group-fit logic",
    icon: LuLayers,
    body: "Placement is based on level and best-fit availability, not just on filling the next timetable.",
  },
  {
    num: "04",
    title: "Final recommendation",
    icon: LuSparkles,
    body: "You are guided toward the course path that makes the most sense before payment is completed.",
  },
] as const;

export const TEENS_STARTING_STEPS: readonly StartingStep[] = [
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

/** Spec-B finale headline, revealed after the dark-wash morph. */
export const STARTING_FINALE = "Where you start shapes everything that follows.";

export const TEENS_STARTING_FINALE = "Where you start shapes everything that follows.";

export function getStartingSteps(segment: PageSegment): readonly StartingStep[] {
  return segment === "teens" ? TEENS_STARTING_STEPS : STARTING_STEPS;
}

export function getStartingFinale(segment: PageSegment): string {
  return segment === "teens" ? TEENS_STARTING_FINALE : STARTING_FINALE;
}
