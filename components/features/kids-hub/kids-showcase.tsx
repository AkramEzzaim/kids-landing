"use client";

import { useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { gsap, useGSAP, registerGsap } from "@/lib/motion";
import Carousel from "./kids-carousel";
import SplitText from "./split-text";
import { OutcomeIcon, type OutcomeIconName } from "./kids-icons";

registerGsap();

/*
 * "Four outcomes. One clear direction." — ported from AkramEzzaim/kids-landing
 * (src/app/page.tsx, outcomes-showcase): pinned scroll carousel (motion/react
 * springs + ScrollTrigger pin) walking through the four outcomes. Styles in
 * kids-hub.css.
 */
type ShowcaseOutcome = {
  number: string;
  title: string;
  detail: string;
  icon: OutcomeIconName;
  pattern: string;
};

const showcaseOutcomes: ShowcaseOutcome[] = [
  {
    number: "01",
    title: "Build confidence first",
    detail:
      "Children learn faster when they can follow, respond, and succeed without feeling rushed.",
    icon: "shield",
    pattern: "constellation",
  },
  {
    number: "02",
    title: "Create rhythm",
    detail:
      "Three classes a week keep English active without ever feeling scattered.",
    icon: "calendar",
    pattern: "rhythm",
  },
  {
    number: "03",
    title: "Speak from the start",
    detail:
      "Grammar and vocabulary support communication; they don't replace it.",
    icon: "microphone",
    pattern: "voice",
  },
  {
    number: "04",
    title: "Move along a clear route",
    detail:
      "Every course block belongs to a real progression with a clear next step.",
    icon: "route",
    pattern: "route",
  },
];

export function KidsShowcase() {
  const showcaseRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = showcaseRef.current;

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
            end: "top 22%",
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .from(
            ".showcase-heading-label, .showcase-heading-copy",
            { opacity: 0, y: 24, stagger: 0.05, duration: 0.18 },
            0,
          )
          .from(
            ".showcase-actions > *",
            { opacity: 0, y: 22, stagger: 0.04, duration: 0.18 },
            0.08,
          );
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          ".showcase-heading-label, .showcase-heading-copy, .showcase-actions > *",
          { clearProps: "all" },
        );
      });

      return () => media.revert();
    },
    { scope: showcaseRef },
  );

  return (
    <section
      ref={showcaseRef}
      className="outcomes-showcase"
      aria-labelledby="showcase-title"
    >
      <div className="showcase-shell">
        <Carousel
          header={
            <div className="showcase-heading showcase-orbit-heading">
              <div className="showcase-heading-label">
                <span aria-hidden="true">✦</span>
                <p>What it&apos;s built to do</p>
              </div>
              <h2
                id="showcase-title"
                aria-label="Four outcomes. One clear direction."
              >
                <SplitText
                  tag="span"
                  text={"Four outcomes.\nOne clear direction."}
                  className="main-title-split showcase-title-split showcase-orbit-title-split"
                  delay={18}
                  duration={0.72}
                  ease="power3.out"
                  splitType="lines, chars"
                  from={{ opacity: 0, y: 28, filter: "blur(9px)" }}
                  to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  threshold={0.18}
                  rootMargin="-36px"
                  textAlign="left"
                />
              </h2>
              <p className="showcase-heading-copy">
                Scroll through the route. The outcome in focus opens up while
                the others reduce to a clear title.
              </p>
            </div>
          }
          items={showcaseOutcomes.map((item) => ({
            id: item.number,
            title: item.title,
            description: item.detail,
            icon: <OutcomeIcon name={item.icon} />,
            pattern: item.pattern,
          }))}
        />

        <div className="showcase-actions">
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
    </section>
  );
}
