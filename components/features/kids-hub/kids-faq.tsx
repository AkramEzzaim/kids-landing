"use client";

import { useState } from "react";
import SplitText from "./split-text";

/*
 * FAQ — ported from AkramEzzaim/kids-landing (src/app/FAQSection.tsx).
 * Accordion with SplitText title reveal. Styles in kids-hub.css.
 */
type FAQItem = {
  question: string;
  answer: string;
  emphasis?: string;
};

const faqs: FAQItem[] = [
  {
    question: "What age is this for?",
    answer: "Younger learners, grouped by age and level, not age alone.",
  },
  {
    question: "How do you decide the right group?",
    answer: "By age, level, and best-fit availability.",
  },
  {
    question: "Course at a glance?",
    answer: "8 weeks · 3 classes/week · 60 min · groups of 5–8 · 2990 MDL.",
  },
  {
    question: "Can we get help before enrolling?",
    answer: "Yes. Use Talk to Us and we'll guide the next step.",
    emphasis: "Talk to Us",
  },
];

export function KidsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="faq-shell">
        <div className="faq-content">
          <div className="faq-intro">
            <p className="faq-eyebrow">Questions</p>
            <h2
              id="faq-title"
              aria-label="A few clear answers before you decide."
            >
              <SplitText
                tag="span"
                text={"A few clear answers\nbefore you\ndecide."}
                className="faq-title-split"
                delay={22}
                duration={0.72}
                ease="power3.out"
                splitType="lines, chars"
                from={{ opacity: 0, y: 34, filter: "blur(11px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                threshold={0.18}
                rootMargin="-40px"
                textAlign="left"
              />
            </h2>
            <p>
              If the structure already feels right, go straight to Get Started.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;
              const questionId = `faq-question-${index}`;

              return (
                <article
                  className={`faq-item${isOpen ? " is-open" : ""}`}
                  key={faq.question}
                >
                  <h3 className="faq-question">
                    <button
                      id={questionId}
                      className="faq-question-button"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() =>
                        setOpenIndex((current) =>
                          current === index ? null : index,
                        )
                      }
                    >
                      <span>{faq.question}</span>
                      <span className="faq-toggle" aria-hidden="true">
                        <span />
                        <span />
                      </span>
                    </button>
                  </h3>

                  <div
                    className="faq-answer"
                    id={answerId}
                    aria-hidden={!isOpen}
                    role="region"
                    aria-labelledby={questionId}
                  >
                    <div className="faq-answer-inner">
                      <p>
                        {faq.emphasis ? (
                          <>
                            Yes. Use <em>{faq.emphasis}</em>{" "}
                            and we&apos;ll guide the next step.
                          </>
                        ) : (
                          faq.answer
                        )}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
