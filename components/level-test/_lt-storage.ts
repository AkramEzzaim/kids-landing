import type { LtState } from "./_lt-types";

export const LT_STORAGE_KEY = "bw-level-test";

export const LT_DEFAULT_STATE: LtState = {
  step: "landing",
  answers: [],
  questionIds: [],
  bandIndex: 2,
};

export function loadLtState(): LtState {
  if (typeof window === "undefined") return LT_DEFAULT_STATE;
  try {
    const raw = sessionStorage.getItem(LT_STORAGE_KEY);
    if (!raw) return LT_DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LtState>;
    return { ...LT_DEFAULT_STATE, ...parsed };
  } catch {
    return LT_DEFAULT_STATE;
  }
}

export function saveLtState(state: LtState) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(LT_STORAGE_KEY, JSON.stringify(state));
}

export function clearLtState() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(LT_STORAGE_KEY);
}

/** Fresh run at audience pick — keeps the user on /level-test without stale results. */
export function resetLtForAnotherTest(): LtState {
  return { ...LT_DEFAULT_STATE, step: "audience" };
}
