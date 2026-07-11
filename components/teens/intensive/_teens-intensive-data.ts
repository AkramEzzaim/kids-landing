import type { IconType } from "react-icons";
import {
  LuCalendarDays,
  LuClock,
  LuCreditCard,
  LuEye,
  LuLink2,
  LuRefreshCcw,
  LuRoute,
  LuTarget,
  LuUsers,
  LuWallet,
  LuZap,
} from "react-icons/lu";

export const TIE_SPEC_CHIPS: readonly { icon: IconType; text: string }[] = [
  { icon: LuCalendarDays, text: "5 weeks" },
  { icon: LuRefreshCcw, text: "5 live/week" },
  { icon: LuClock, text: "90 min" },
  { icon: LuUsers, text: "groups of 5–8" },
  { icon: LuWallet, text: "4490 MDL" },
  { icon: LuCreditCard, text: "2 instalments" },
] as const;

export const TIE_WHEN_MAKES_SENSE: readonly string[] = [
  "Want a faster route",
  "Handle higher weekly frequency",
  "Need English active most weekdays",
  "Ready for a concentrated format",
  "Want a shorter, focused cycle",
] as const;

export const TIE_FAMILY_WANTS: readonly string[] = [
  "More weekly contact",
  "Stronger short-term rhythm",
  "A concentrated route, not a long stretch",
] as const;

export const TIE_OFFERS: readonly { title: string; body: string; icon: IconType }[] = [
  {
    title: "More exposure",
    body: "5 live classes per week keep English active.",
    icon: LuRefreshCcw,
  },
  {
    title: "Stronger continuity",
    body: "Less stop-start between sessions.",
    icon: LuLink2,
  },
  {
    title: "Shorter cycle",
    body: "5 weeks, more focus, more urgency.",
    icon: LuCalendarDays,
  },
  {
    title: "Stronger push",
    body: "More contact with the language, not empty promises.",
    icon: LuZap,
  },
] as const;

export const TIE_STEPS: readonly { num: string; title: string; body: string }[] = [
  { num: "01", title: "Check level and fit", body: "Get Started or the free level test." },
  { num: "02", title: "Confirm intensive fit", body: "We check whether the faster rhythm suits." },
  { num: "03", title: "Enroll online", body: "Move into the 5-week format." },
  { num: "04", title: "Confirm setup", body: "Group timing and access confirmed." },
  { num: "05", title: "Start the cycle", body: "Stronger rhythm from day one." },
] as const;

export const TIE_RHYTHM_NEEDS: readonly string[] = [
  "Clear level fit first",
  "Realistic pace expectations",
  "Consistent weekly rhythm",
  "Structure visible between lessons",
] as const;

export const TIE_RHYTHM_PROTECTS: readonly { label: string; detail: string; icon: IconType }[] = [
  { label: "Continuity", detail: "Classes stay connected.", icon: LuLink2 },
  { label: "Course flow", detail: "Clear what comes next.", icon: LuRoute },
  { label: "Less confusion", detail: "Fewer loose ends.", icon: LuEye },
  { label: "Organisation", detail: "A structured intensive path.", icon: LuTarget },
] as const;

export const TIE_FAQ: readonly { q: string; a: string }[] = [
  { q: "How long is the course?", a: "5 weeks." },
  { q: "How often are the classes?", a: "5 live classes per week, 90 minutes each." },
  { q: "How big are the groups?", a: "5–8 students." },
  { q: "How much does it cost?", a: "4490 MDL." },
  { q: "Can we pay in instalments?", a: "Yes, in 2 instalments." },
  {
    q: "Is intensive right for every learner?",
    a: "No. Best for teens ready for a stronger rhythm. Otherwise, choose the standard Teens English Course.",
  },
  { q: "Not sure of the learner's level?", a: "Take the free level test or use Get Started." },
] as const;
