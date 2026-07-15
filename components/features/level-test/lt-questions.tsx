"use client";

import { useMemo, useRef, useState } from "react";
import { LuArrowLeft, LuCheck } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { PageRail } from "@/components/core/page-rail";
import { LtProgressHeader } from "./lt-progress-header";
import { LtStepTransition } from "./lt-step-transition";
import { LtKidsDecor } from "./lt-kids-decor";
import { useLtQuestionReveal } from "./lt-motion";
import { getLtTheme } from "./_lt-theme";
import { LT_COPY } from "./_lt-data";
import { LT_MOBILE } from "./_lt-mobile";
import { getQuestionById, LT_TOTAL_QUESTIONS } from "./_lt-scoring";
import type { LtAnswer, LtAudience } from "./_lt-types";

export function LtQuestions({
  audience,
  questionIds,
  answers,
  onBack,
  onAnswer,
}: {
  audience: LtAudience;
  questionIds: string[];
  answers: LtAnswer[];
  onBack: () => void;
  onAnswer: (answer: LtAnswer) => void;
}) {
  const copy = LT_COPY.questions;
  const theme = getLtTheme(audience);
  const isKids = audience === "kids";
  const currentIndex = answers.length;
  const currentId = questionIds[currentIndex];
  const question = currentId ? getQuestionById(currentId) : undefined;
  const existing = answers[currentIndex];
  const [selected, setSelected] = useState<number | null>(existing?.selectedIndex ?? null);

  const stepCurrent = useMemo(
    () => Math.min(currentIndex + 1, LT_TOTAL_QUESTIONS),
    [currentIndex],
  );

  const questionScope = useRef<HTMLDivElement>(null);
  const stepKey = `q-${currentIndex}-${currentId}`;
  useLtQuestionReveal(questionScope, stepKey);

  if (!question) return null;

  const canNext = selected !== null;

  const submitAnswer = () => {
    if (selected === null) return;
    onAnswer({
      questionId: question.id,
      selectedIndex: selected,
      correct: selected === question.correctIndex,
    });
    setSelected(null);
  };

  return (
    <LtStepTransition stepKey={`q-${currentIndex}-${currentId}`}>
      <section
        className={`${LT_MOBILE.section} ${theme.surface}`}
      >
        {isKids ? (
          <div className="pointer-events-none absolute inset-0">
            <LtKidsDecor />
          </div>
        ) : null}

        <div className="relative z-[1] shrink-0">
          <LtProgressHeader
            title={copy.title}
            sub={copy.instruction}
            stepCurrent={stepCurrent}
            stepMax={LT_TOTAL_QUESTIONS}
            theme={theme}
          />
        </div>

        <div className="relative z-[1] flex flex-1 flex-col justify-center py-[clamp(20px,4vh,48px)]">
          <PageRail ref={questionScope} className="mx-auto w-full max-w-[640px]">
            <button
              type="button"
              data-lt-q-reveal
              onClick={onBack}
              className={`mb-6 inline-flex items-center gap-2 border-none bg-transparent p-2 -ml-2 font-[family-name:var(--font-inter)] text-[14px] font-semibold text-[var(--color-text-muted)] transition-colors hover:text-navy ${LT_MOBILE.touchTarget}`}
            >
              <LuArrowLeft className="size-4" aria-hidden />
              {copy.back}
            </button>

            {currentIndex === 2 ? (
              <div
                data-lt-q-reveal
                className={`mb-6 rounded-[20px] border-2 p-4 ${
                  isKids
                    ? "border-[#93c5fd] bg-white/80"
                    : "border-[rgba(37,99,235,0.18)] bg-white"
                }`}
              >
                <p className="font-[family-name:var(--font-gotham)] text-[17px] font-bold text-navy">
                  {copy.adaptTitle}
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)]">
                  {copy.adaptSub}
                </p>
              </div>
            ) : null}

            <p data-lt-q-reveal className="font-[family-name:var(--font-inter)] text-[14px] font-medium text-[var(--color-text-muted)]">
              {copy.hint}
            </p>

            <fieldset className="mt-5 border-none p-0" data-lt-q-reveal>
              <legend className="sr-only">{copy.instruction}</legend>
              <p
                className={`font-[family-name:var(--font-gotham)] font-bold leading-[1.2] text-navy ${
                  isKids ? "text-[clamp(22px,5.5vw,34px)]" : "text-[clamp(22px,5vw,30px)]"
                }`}
              >
                {question.prompt}
              </p>
              <ul className="mt-6 flex list-none flex-col gap-3 p-0">
                {question.options.map((option, index) => {
                  const active = selected === index;
                  return (
                    <li key={option} data-lt-q-reveal>
                      <button
                        type="button"
                        onClick={() => setSelected(index)}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left font-[family-name:var(--font-inter)] text-[15px] font-medium min-[480px]:gap-4 min-[480px]:px-5 min-[480px]:py-4 min-[480px]:text-[16px] transition-[transform,box-shadow,border-color,background-color] duration-150 active:translate-y-0.5 ${LT_MOBILE.touchTarget} ${
                          active
                            ? `${theme.cardSelected} ${theme.cardSelectedBorder}`
                            : `${theme.card} ${theme.cardHover}`
                        }`}
                      >
                        <span className="min-w-0 flex-1 break-words">{option}</span>
                        {active ? (
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-white">
                            <LuCheck className="size-4" aria-hidden />
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </fieldset>

            <div data-lt-q-reveal className="mt-10 flex justify-center">
              <Button
                variant="primary"
                disabled={!canNext}
                onClick={submitAnswer}
                className="w-full max-w-[420px] disabled:pointer-events-none disabled:opacity-45"
              >
                {copy.next}
              </Button>
            </div>
          </PageRail>
        </div>
      </section>
    </LtStepTransition>
  );
}
