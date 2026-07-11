import type { CEFRLevel, LtAnswer, LtAudience, LtQuestion, LtRecommendation } from "./_lt-types";
import { LT_LEVEL_MEANINGS, LT_QUESTIONS, LT_RECOMMENDATIONS } from "./_lt-data";

export const LT_BANDS: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const LT_TOTAL_QUESTIONS = 12;

export function levelFromBandIndex(bandIndex: number): CEFRLevel {
  return LT_BANDS[Math.min(LT_BANDS.length - 1, Math.max(0, bandIndex))];
}

export function pickNextQuestionId(
  bandIndex: number,
  usedIds: string[],
): string | null {
  const target = levelFromBandIndex(bandIndex);
  const pool = LT_QUESTIONS.filter((q) => q.band === target && !usedIds.includes(q.id));
  if (pool.length > 0) return pool[0].id;

  const fallback = LT_QUESTIONS.find((q) => !usedIds.includes(q.id));
  return fallback?.id ?? null;
}

export function applyAnswer(
  bandIndex: number,
  correct: boolean,
): number {
  if (correct) return Math.min(LT_BANDS.length - 1, bandIndex + 1);
  return Math.max(0, bandIndex - 1);
}

export function finalizeLevel(answers: LtAnswer[], bandIndex: number): CEFRLevel {
  if (!answers.length) return "B1";
  const correctCount = answers.filter((a) => a.correct).length;
  const ratio = correctCount / answers.length;
  let adjusted = bandIndex;
  if (ratio >= 0.75) adjusted = Math.min(LT_BANDS.length - 1, adjusted + 1);
  if (ratio <= 0.35) adjusted = Math.max(0, adjusted - 1);
  return levelFromBandIndex(adjusted);
}

export function getQuestionById(id: string): LtQuestion | undefined {
  return LT_QUESTIONS.find((q) => q.id === id);
}

export function getLevelMeaning(level: CEFRLevel): string {
  return LT_LEVEL_MEANINGS[level];
}

export function getRecommendation(
  audience: LtAudience,
  level: CEFRLevel,
): LtRecommendation {
  const band = level.startsWith("A") ? "A" : level.startsWith("B") ? "B" : "C";
  const key = `${audience}-${band}` as keyof typeof LT_RECOMMENDATIONS;
  return LT_RECOMMENDATIONS[key] ?? LT_RECOMMENDATIONS["adults-B"];
}
