"use client";

import { useRef, useState } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { gsap, useGSAP, registerGsap } from "@/lib/motion";
import SplitText from "./split-text";
import { ArrowIcon, OutcomeIcon, OutcomeCardGraphic, type OutcomeIconName } from "./kids-icons";

registerGsap();

/*
 * "The course" — ported from AkramEzzaim/kids-landing (src/app/page.tsx,
 * course-section): four outcome reveal cards with hover-activated detail,
 * animated SVG card graphics, scrubbed entrance, BorderGlow CTAs. Styles in
 * kids-hub.css.
 */
type CourseOutcome = {
  label: string;
  detail: string;
  icon: OutcomeIconName;
  pattern: string;
};

const courseOutcomes: CourseOutcome[] = [
  {
    label: "Build confidence first",
    detail: "We help learners feel comfortable and ready to participate.",
    icon: "shield",
    pattern: "stars",
  },
  {
    label: "Create rhythm",
    detail: "Regular classes and consistent practice make progress natural.",
    icon: "calendar",
    pattern: "grid",
  },
  {
    label: "Speak from the start",
    detail: "We encourage real speaking from day one.",
    icon: "microphone",
    pattern: "sound",
  },
  {
    label: "Move along a clear route",
    detail: "A structured path that guides every learner forward.",
    icon: "route",
    pattern: "route",
  },
];

const DEFAULT_ACTIVE_OUTCOME = null;

export function KidsCourse() {
  const courseRef = useRef<HTMLElement>(null);
  const [activeOutcomeIndex, setActiveOutcomeIndex] = useState<number | null>(
    DEFAULT_ACTIVE_OUTCOME,
  );

  useGSAP(
    () => {
      const section = courseRef.current;

      if (!section) {
        return;
      }

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            end: "top 24%",
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .from(
            ".course-intro > .section-eyebrow",
            { opacity: 0, y: 32, duration: 0.22 },
            0,
          )
          .from(
            ".outcome-reveal",
            {
              opacity: 0,
              y: 58,
              scale: 0.975,
              stagger: 0.04,
              duration: 0.3,
            },
            0.02,
          )
          .from(
            ".course-actions > *",
            { opacity: 0, y: 22, stagger: 0.04, duration: 0.18 },
            0.26,
          );
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          ".course-intro > .section-eyebrow, .course-actions > *, .outcome-reveal, .outcome-card-icon, .outcome-item h3, .outcome-item p, .outcome-arrow",
          { clearProps: "all" },
        );
      });

      return () => media.revert();
    },
    { scope: courseRef },
  );

  return (
    <section
      ref={courseRef}
      className="course-section"
      aria-labelledby="course-title"
    >
      <div className="course-shell">
        <div className="course-intro">
          <p className="section-eyebrow">
            <span aria-hidden="true">✦</span>
            The course
          </p>
          <h2
            id="course-title"
            aria-label="A serious learning structure, designed for younger learners"
          >
            <SplitText
              tag="span"
              text={"A serious learning structure,\ndesigned for younger learners"}
              className="main-title-split course-title-split"
              delay={16}
              duration={0.72}
              ease="power3.out"
              splitType="lines, words, chars"
              from={{ opacity: 0, y: 34, filter: "blur(11px)" }}
              to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              threshold={0.16}
              rootMargin="-48px"
              textAlign="center"
            />
          </h2>
        </div>

        <div className="course-panel">
          <div className="course-outcomes">
            <div
              className="outcome-list"
              onMouseLeave={() => setActiveOutcomeIndex(DEFAULT_ACTIVE_OUTCOME)}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  setActiveOutcomeIndex(DEFAULT_ACTIVE_OUTCOME);
                }
              }}
            >
              {courseOutcomes.map((item, index) => (
                <div
                  className={`outcome-reveal${
                    activeOutcomeIndex === index ? " is-active" : ""
                  }`}
                  key={item.label}
                  onPointerMove={(event) => {
                    if (
                      event.pointerType !== "touch" &&
                      activeOutcomeIndex !== index
                    ) {
                      setActiveOutcomeIndex(index);
                    }
                  }}
                >
                  <article className="outcome-item">
                    <span
                      className={`outcome-pattern outcome-pattern-${item.pattern}`}
                      aria-hidden="true"
                    />
                    <OutcomeCardGraphic name={item.icon} />
                    <button
                      className="outcome-card-toggle"
                      type="button"
                      aria-expanded={activeOutcomeIndex === index}
                      aria-label={`${item.label}: ${item.detail}`}
                      onClick={() => setActiveOutcomeIndex(index)}
                      onFocus={() => setActiveOutcomeIndex(index)}
                    />
                    <span className="outcome-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="outcome-card-icon" aria-hidden="true">
                      <OutcomeIcon name={item.icon} />
                    </div>
                    <div className="outcome-card-copy">
                      <h3>{item.label}</h3>
                      <span className="outcome-rule" aria-hidden="true" />
                      <p>{item.detail}</p>
                    </div>
                    <span className="outcome-arrow" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="course-actions">
            <Button
              variant="primary"
              href="#launch-title"
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Get Started
            </Button>
            <Button
              variant="ghost"
              href="mailto:hello@bridgeway.md"
              icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
            >
              Talk to Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
