export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type LtAudience = "kids" | "teens" | "adults";

export type LtStep =
  | "landing"
  | "audience"
  | "questions"
  | "almost-done"
  | "email"
  | "results";

export type LtQuestion = {
  id: string;
  band: CEFRLevel;
  prompt: string;
  options: string[];
  correctIndex: number;
};

export type LtAnswer = {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
};

export type LtRecommendation = {
  path: string;
  href: string;
  recommendedLevel: string;
  why: string;
  helps: string;
  action: string;
};

export type LtState = {
  step: LtStep;
  audience?: LtAudience;
  answers: LtAnswer[];
  questionIds: string[];
  bandIndex: number;
  level?: CEFRLevel;
  firstName?: string;
  email?: string;
  marketingOptIn?: boolean;
  skippedEmail?: boolean;
};
