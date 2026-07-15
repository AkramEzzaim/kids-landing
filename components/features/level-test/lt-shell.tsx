"use client";

import { useCallback, useEffect, useState } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { LtLanding } from "./lt-landing";
import { LtAudience } from "./lt-audience";
import { LtQuestions } from "./lt-questions";
import { LtAlmostDone } from "./lt-almost-done";
import { LtEmail } from "./lt-email";
import { LtResults } from "./lt-results";
import {
  LT_DEFAULT_STATE,
  loadLtState,
  resetLtForAnotherTest,
  saveLtState,
} from "./_lt-storage";
import {
  LT_TOTAL_QUESTIONS,
  applyAnswer,
  finalizeLevel,
  pickNextQuestionId,
} from "./_lt-scoring";
import type { LtAnswer, LtAudience as LtAudienceId, LtState } from "./_lt-types";
import { refreshLtScrollTriggers } from "./lt-motion";

export function LtShell() {
  const [state, setState] = useState<LtState>(LT_DEFAULT_STATE);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("restart") === "1") {
      const next = resetLtForAnotherTest();
      saveLtState(next);
      setState(next);
      window.history.replaceState({}, "", "/level-test");
      window.scrollTo(0, 0);
      return;
    }
    setState(loadLtState());
  }, []);

  const patch = useCallback((partial: Partial<LtState>) => {
    setState((prev) => {
      const next = { ...prev, ...partial };
      saveLtState(next);
      return next;
    });
  }, []);

  const startTest = useCallback(() => {
    patch({
      step: "audience",
      answers: [],
      questionIds: [],
      bandIndex: 2,
      level: undefined,
      firstName: undefined,
      email: undefined,
      marketingOptIn: undefined,
      skippedEmail: undefined,
    });
  }, [patch]);

  const selectAudience = useCallback(
    (audience: LtAudienceId) => {
      const first = pickNextQuestionId(2, []);
      patch({
        step: "questions",
        audience,
        questionIds: first ? [first] : [],
        answers: [],
        bandIndex: 2,
      });
    },
    [patch],
  );

  const submitAnswer = useCallback(
    (answer: LtAnswer) => {
      const answers = [...state.answers, answer];
      const bandIndex = applyAnswer(state.bandIndex, answer.correct);

      if (answers.length >= LT_TOTAL_QUESTIONS) {
        const level = finalizeLevel(answers, bandIndex);
        patch({ answers, bandIndex, level, step: "almost-done" });
        return;
      }

      const usedIds = answers.map((a) => a.questionId);
      const nextId = pickNextQuestionId(bandIndex, usedIds);
      const questionIds = nextId ? [...state.questionIds, nextId] : state.questionIds;

      patch({ answers, bandIndex, questionIds });
    },
    [patch, state.answers, state.bandIndex, state.questionIds],
  );

  const finishEmail = useCallback(
    (data: { firstName: string; email: string; marketingOptIn: boolean }) => {
      patch({
        step: "results",
        firstName: data.firstName,
        email: data.email,
        marketingOptIn: data.marketingOptIn,
        skippedEmail: false,
      });
    },
    [patch],
  );

  const skipEmail = useCallback(() => {
    patch({ step: "results", skippedEmail: true });
  }, [patch]);

  const retake = useCallback(() => {
    const next = resetLtForAnotherTest();
    saveLtState(next);
    setState(next);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    refreshLtScrollTriggers();
  }, [state.step]);

  if (state.step === "landing") {
    return (
      <main className="lt-flow">
        <LtLanding onStart={startTest} />
        <SiteFooter />
      </main>
    );
  }

  if (state.step === "results" && state.level && state.audience) {
    return (
      <main className="lt-flow">
        <LtResults
          level={state.level}
          audience={state.audience}
          skippedEmail={state.skippedEmail}
          firstName={state.firstName}
          onRetake={retake}
        />
        <SiteFooter />
      </main>
    );
  }

  return (
    <main className="lt-flow">
      {state.step === "audience" ? (
        <LtAudience onBack={() => patch({ step: "landing" })} onSelect={selectAudience} />
      ) : null}

      {state.step === "questions" && state.questionIds.length && state.audience ? (
        <LtQuestions
          audience={state.audience}
          questionIds={state.questionIds}
          answers={state.answers}
          onBack={() => patch({ step: "audience" })}
          onAnswer={submitAnswer}
        />
      ) : null}

      {state.step === "almost-done" ? (
        <LtAlmostDone audience={state.audience} onContinue={() => patch({ step: "email" })} />
      ) : null}

      {state.step === "email" ? (
        <LtEmail audience={state.audience} onSubmit={finishEmail} onSkip={skipEmail} />
      ) : null}
    </main>
  );
}
