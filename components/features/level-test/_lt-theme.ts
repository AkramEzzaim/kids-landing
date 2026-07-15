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
  continueSecondary: string;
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
    continueSecondary:
      "border-2 border-[#c5d4f8] bg-white text-navy shadow-[0_4px_0_#dbeafe] hover:bg-[#f7f8fc]",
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
    continueSecondary:
      "border-[3px] border-[#93c5fd] bg-white text-primary shadow-[0_4px_0_#bfdbfe] hover:bg-[#f0f7ff]",
    continueDisabled: "border-[3px] border-[#dbeafe] bg-[#dbeafe] text-[#94a3b8]",
    accent: "#2563EB",
    mascot: true,
  },
  teens: {
    id: "teens",
    surface: "bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)]",
    card: "border-2 border-[#e3e8f4] bg-white hover:border-[#2563EB] shadow-[0_3px_0_#dbeafe]",
    cardHover: "hover:-translate-y-0.5 hover:shadow-[0_5px_0_#bfdbfe]",
    cardSelected: "border-primary bg-[#eef3ff] shadow-[0_4px_0_#bfdbfe]",
    cardSelectedBorder: "border-primary",
    progressTrack: "bg-[#e3e8f4]",
    progressFill: "bg-primary",
    continueEnabled:
      "border-2 border-[#1d4ed8] bg-primary text-white shadow-[0_4px_0_#1e40af]",
    continueSecondary:
      "border-2 border-[#c5d4f8] bg-white text-navy shadow-[0_4px_0_#dbeafe] hover:bg-[#f7f8fc]",
    continueDisabled: "border-2 border-[#e3e8f4] bg-[#e3e8f4] text-[#9aa3b8]",
    accent: "#2563EB",
  },
  adults: {
    id: "adults",
    surface: "bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)]",
    card: "border-2 border-[#e3e8f4] bg-white hover:border-[#2563EB] shadow-[0_3px_0_#dbeafe]",
    cardHover: "hover:-translate-y-0.5 hover:shadow-[0_5px_0_#bfdbfe]",
    cardSelected: "border-primary bg-[#eef3ff] shadow-[0_4px_0_#bfdbfe]",
    cardSelectedBorder: "border-primary",
    progressTrack: "bg-[#e3e8f4]",
    progressFill: "bg-primary",
    continueEnabled:
      "border-2 border-[#1d4ed8] bg-primary text-white shadow-[0_4px_0_#1e40af]",
    continueSecondary:
      "border-2 border-[#c5d4f8] bg-white text-navy shadow-[0_4px_0_#dbeafe] hover:bg-[#f7f8fc]",
    continueDisabled: "border-2 border-[#e3e8f4] bg-[#e3e8f4] text-[#9aa3b8]",
    accent: "#2563EB",
  },
};

export function getLtTheme(audience?: LtAudience): LtTheme {
  if (!audience) return LT_THEMES.default;
  return LT_THEMES[audience];
}
