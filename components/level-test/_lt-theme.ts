import type { LtAudience } from "./_lt-types";

export type LtTheme = {
  id: LtAudience | "default";
  /** Quiz / step surface */
  surface: string;
  card: string;
  cardHover: string;
  cardSelected: string;
  cardSelectedBorder: string;
  progressTrack: string;
  progressFill: string;
  continueEnabled: string;
  continueShadow: string;
  continueDisabled: string;
  accent: string;
  mascot?: boolean;
};

export const LT_THEMES: Record<LtAudience | "default", LtTheme> = {
  default: {
    id: "default",
    surface: "bg-[#f7f8fc]",
    card: "border-2 border-[#e3e8f4] bg-white hover:border-[#c5d4f8]",
    cardHover: "hover:-translate-y-0.5",
    cardSelected: "border-primary bg-[#eef3ff]",
    cardSelectedBorder: "border-primary",
    progressTrack: "bg-[#e3e8f4]",
    progressFill: "bg-primary",
    continueEnabled:
      "border-2 border-[#1d4ed8] bg-primary text-white shadow-[0_4px_0_#1e40af]",
    continueShadow: "#1e40af",
    continueDisabled: "border-2 border-[#e3e8f4] bg-[#e3e8f4] text-[#9aa3b8]",
    accent: "#2563EB",
  },
  kids: {
    id: "kids",
    surface: "bg-[linear-gradient(180deg,#eef7ff_0%,#dbeafe_55%,#e0f2fe_100%)]",
    card: "border-[3px] border-[#93c5fd] bg-white hover:border-[#60a5fa] shadow-[0_4px_0_#bfdbfe]",
    cardHover: "hover:-translate-y-1 hover:shadow-[0_6px_0_#93c5fd]",
    cardSelected: "border-primary bg-[#eef3ff] shadow-[0_4px_0_#bfdbfe]",
    cardSelectedBorder: "border-primary",
    progressTrack: "bg-[#bfdbfe]",
    progressFill: "bg-primary",
    continueEnabled:
      "border-[3px] border-[#1d4ed8] bg-primary text-white shadow-[0_5px_0_#1e40af]",
    continueShadow: "#1e40af",
    continueDisabled: "border-[3px] border-[#dbeafe] bg-[#dbeafe] text-[#94a3b8]",
    accent: "#2563EB",
    mascot: true,
  },
  teens: {
    id: "teens",
    surface: "bg-[linear-gradient(180deg,#f5f3ff_0%,#ede9fe_100%)]",
    card: "border-2 border-[#ddd6fe] bg-white hover:border-[#a78bfa]",
    cardHover: "hover:-translate-y-0.5",
    cardSelected: "border-[#7c3aed] bg-[#f3e8ff]",
    cardSelectedBorder: "border-[#7c3aed]",
    progressTrack: "bg-[#ddd6fe]",
    progressFill: "bg-[#7c3aed]",
    continueEnabled:
      "border-2 border-[#6d28d9] bg-[#7c3aed] text-white shadow-[0_4px_0_#6d28d9]",
    continueShadow: "#6d28d9",
    continueDisabled: "border-2 border-[#ede9fe] bg-[#ede9fe] text-[#a78bfa]",
    accent: "#7c3aed",
  },
  adults: {
    id: "adults",
    surface: "bg-[#f7f8fc]",
    card: "border-2 border-[#e3e8f4] bg-white hover:border-[#2563EB]",
    cardHover: "hover:-translate-y-0.5",
    cardSelected: "border-primary bg-[#eef3ff]",
    cardSelectedBorder: "border-primary",
    progressTrack: "bg-[#e3e8f4]",
    progressFill: "bg-primary",
    continueEnabled:
      "border-2 border-[#1d4ed8] bg-primary text-white shadow-[0_4px_0_#1e40af]",
    continueShadow: "#1e40af",
    continueDisabled: "border-2 border-[#e3e8f4] bg-[#e3e8f4] text-[#9aa3b8]",
    accent: "#2563EB",
  },
};

export function getLtTheme(audience?: LtAudience): LtTheme {
  if (!audience) return LT_THEMES.default;
  return LT_THEMES[audience];
}
