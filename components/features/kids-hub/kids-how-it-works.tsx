"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { gsap, useGSAP, registerGsap } from "@/lib/motion";
import ScrollStack, { ScrollStackItem } from "./scroll-stack";
import SplitText from "./split-text";
import jumpRopeImage from "./img/jump-rope.png";
import kidRocketImage from "./img/kid-rocket.png";
import kidStandingImage from "./img/kid-standing.png";
import astronautImage from "./img/astronaut.png";

registerGsap();

/*
 * "How it works" — ported from AkramEzzaim/kids-landing
 * (src/app/HowItWorksSection.tsx): a window-scroll ScrollStack of step cards
 * with hand-drawn pencil underlines that draw in on scroll. Styles in
 * kids-hub.css.
 */
type HowItWorksStep = {
  lead: string;
  emphasis: string;
  detail: string;
  summary: string;
  image: StaticImageData;
  artClassName: string;
};

const howItWorksSteps: HowItWorksStep[] = [
  {
    lead: "Tell us about",
    emphasis: "your child",
    detail: "Age, level, and the support that fits.",
    summary: "Tell us about your child: age, level, and the support that fits.",
    image: jumpRopeImage,
    artClassName: "how-step-art-jump-rope",
  },
  {
    lead: "We guide",
    emphasis: "the placement",
    detail: "Best-fit path and the right group.",
    summary: "We guide the placement: best-fit path and the right group.",
    image: kidRocketImage,
    artClassName: "how-step-art-rocket",
  },
  {
    lead: "Secure the place",
    emphasis: "online",
    detail: "Clean, straightforward enrollment.",
    summary: "Secure the place online with clean, straightforward enrollment.",
    image: kidStandingImage,
    artClassName: "how-step-art-standing",
  },
  {
    lead: "We confirm,",
    emphasis: "your child starts",
    detail:
      "Group and timetable confirmed within 1 business day, then access through the platform.",
    summary:
      "We confirm, and your child starts. Group and timetable are confirmed within 1 business day, then access begins through the platform.",
    image: astronautImage,
    artClassName: "how-step-art-astronaut",
  },
];

export function KidsHowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const cards = Array.from(
        section.querySelectorAll<HTMLElement>(".how-step-card"),
      );
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        cards.forEach((card) => {
          const handDrawnLines = Array.from(
            card.querySelectorAll<SVGPathElement>(".how-step-hand-line"),
          );

          if (!handDrawnLines.length) {
            return;
          }

          gsap.set(handDrawnLines, { strokeDashoffset: 1 });

          const drawing = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: card,
              start: "top 42%",
              end: "top 8%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          drawing
            .to(handDrawnLines[0], {
              strokeDashoffset: 0,
              duration: 0.7,
            })
            .to(
              handDrawnLines[1],
              {
                strokeDashoffset: 0,
                duration: 0.42,
              },
              0.46,
            )
            .to(
              handDrawnLines[2],
              {
                strokeDashoffset: 0,
                duration: 0.26,
              },
              0.72,
            );
        });
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".how-step-hand-line", { strokeDashoffset: 0 });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="how-it-works-section"
      aria-labelledby="how-it-works-title"
    >
      <ScrollStack
        className="how-it-works-stack"
        itemDistance={72}
        itemScale={0.022}
        itemStackDistance={18}
        stackPosition="6%"
        scaleEndPosition="1%"
        baseScale={0.9}
        blurAmount={0}
        rotationAmount={0}
        useWindowScroll
      >
        <ScrollStackItem itemClassName="how-card how-intro-card">
          <div className="how-intro-content">
            <p className="how-intro-eyebrow">
              <span aria-hidden="true" />
              How it works
            </p>
            <h2
              id="how-it-works-title"
              aria-label="Simple for parents. Clear for children."
            >
              <span className="how-intro-line">
                <SplitText
                  tag="span"
                  text="Simple for parents."
                  className="main-title-split how-intro-split"
                  delay={22}
                  duration={0.72}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 36, filter: "blur(11px)" }}
                  to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  threshold={0.16}
                  rootMargin="-60px"
                  textAlign="left"
                />
              </span>
              <span className="how-intro-line">
                <SplitText
                  tag="span"
                  text="Clear for children."
                  className="main-title-split how-intro-split"
                  delay={22}
                  duration={0.72}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 38, filter: "blur(11px)" }}
                  to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  threshold={0.16}
                  rootMargin="-60px"
                  textAlign="left"
                />
              </span>
            </h2>
          </div>
          <span className="how-intro-star how-intro-star-two" aria-hidden="true">
            ✦
          </span>
          <span className="how-intro-star how-intro-star-three" aria-hidden="true">
            ✦
          </span>
          <svg
            className="how-intro-orbit"
            viewBox="0 0 480 160"
            aria-hidden="true"
          >
            <path d="M14 132C118 32 292 4 466 58" />
          </svg>
        </ScrollStackItem>

        {howItWorksSteps.map((step, index) => (
          <ScrollStackItem
            itemClassName={`how-card how-step-card how-step-card-${index + 1}`}
            key={step.emphasis}
          >
            <article className="how-step-surface">
              <div className="how-step-copy">
                <p className="how-step-kicker">Step {index + 1} of 4</p>
                <h3>
                  {step.lead}
                  <br />
                  <span className="how-step-emphasis">
                    {step.emphasis}
                    <svg
                      className="how-step-hand-drawing"
                      viewBox="0 0 420 32"
                      aria-hidden="true"
                    >
                      <defs>
                        <filter
                          id={`how-pencil-wobble-${index}`}
                          x="-10"
                          y="-10"
                          width="440"
                          height="52"
                          filterUnits="userSpaceOnUse"
                        >
                          <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.035 0.16"
                            numOctaves="2"
                            seed={index + 4}
                            result="handNoise"
                          />
                          <feDisplacementMap
                            in="SourceGraphic"
                            in2="handNoise"
                            scale="3.8"
                          />
                        </filter>
                      </defs>
                      <g filter={`url(#how-pencil-wobble-${index})`}>
                        <path
                          className="how-step-hand-line how-step-hand-loop"
                          d="M10 8C79 15 148 5 218 10C287 16 350 7 410 11"
                          pathLength={1}
                        />
                        <path
                          className="how-step-hand-line how-step-hand-retrace"
                          d="M14 16C98 21 178 11 266 16C326 20 372 14 405 16"
                          pathLength={1}
                        />
                        <path
                          className="how-step-hand-line how-step-hand-echo"
                          d="M38 24C143 28 278 19 384 22"
                          pathLength={1}
                        />
                      </g>
                    </svg>
                  </span>
                </h3>
                <p className="how-step-detail">{step.detail}</p>
                <div className="how-step-actions">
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

              <div className="how-step-visual" aria-hidden="true">
                <span className="how-step-orb" />
                <span className="how-step-orbit-ring how-step-orbit-ring-one" />
                <span className="how-step-orbit-ring how-step-orbit-ring-two" />
                <Image
                  className={`how-step-art ${step.artClassName}`}
                  src={step.image}
                  alt=""
                  sizes="(max-width: 720px) 88vw, 44vw"
                />
                <svg className="how-step-wave" viewBox="0 0 180 42">
                  <path d="M3 24c21-24 42 20 65-1s45-18 63 0 31 9 46-3" />
                </svg>
              </div>

              <div
                className="how-step-progress"
                aria-label={`Step ${index + 1} of 4`}
              >
                <div className="how-step-progress-top">
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                  <span aria-hidden="true">
                    <StepArrow />
                  </span>
                </div>
                <p>{step.summary}</p>
                <div className="how-step-dots" aria-hidden="true">
                  {howItWorksSteps.map((_, dotIndex) => (
                    <span
                      className={dotIndex === index ? "is-active" : ""}
                      key={dotIndex}
                    />
                  ))}
                </div>
              </div>

              <span className="how-step-spark how-step-spark-one" aria-hidden="true" />
              <span className="how-step-spark how-step-spark-two" aria-hidden="true" />
              <span className="how-step-spark how-step-spark-three" aria-hidden="true" />
            </article>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}

function StepArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 7l5 5-5 5" />
    </svg>
  );
}
