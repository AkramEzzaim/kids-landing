"use client";

import Image from "next/image";
import { useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Button } from "@/components/core/button";
import { gsap, ScrollTrigger, useGSAP, registerGsap } from "@/lib/motion";
import SplitText from "./split-text";
import kidRocketImage from "./img/kid-rocket.png";

registerGsap();

/*
 * "Ready to launch?" final CTA — ported from AkramEzzaim/kids-landing
 * (src/app/LaunchSection.tsx): moon destination, drawn flight path, rocket
 * flying in on scroll. Styles in kids-hub.css.
 */
const launchStars = Array.from({ length: 13 }, (_, index) => index + 1);

export function KidsLaunch() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const media = gsap.matchMedia();
      const previousSection = section.previousElementSibling;
      let refreshFrame = 0;
      const resizeObserver = new ResizeObserver(() => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });

      if (previousSection) {
        resizeObserver.observe(previousSection);
      }

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".launch-flight-path", {
          strokeDasharray: 1,
          strokeDashoffset: 1,
        });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            end: "top 22%",
            scrub: 0.28,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .from(
            ".launch-eyebrow",
            {
              opacity: 0,
              y: 30,
              duration: 0.27,
            },
            0,
          )
          .from(
            ".launch-moon-stage",
            {
              opacity: 0,
              scale: 0.86,
              rotate: -4,
              duration: 0.42,
            },
            0.025,
          )
          .from(
            ".launch-support, .launch-actions",
            {
              opacity: 0,
              y: 20,
              stagger: 0.035,
              duration: 0.23,
            },
            0.07,
          )
          .to(
            ".launch-flight-path",
            {
              strokeDashoffset: 0,
              duration: 0.42,
            },
            0.13,
          )
          .from(
            ".launch-route-node",
            {
              opacity: 0,
              stagger: 0.04,
              duration: 0.18,
            },
            0.2,
          )
          .from(
            ".launch-rocket-wrap",
            {
              opacity: 0,
              x: 120,
              y: 126,
              scale: 0.74,
              rotate: -8,
              duration: 0.42,
            },
            0.18,
          )
          .from(
            ".launch-meta",
            {
              opacity: 0,
              y: 22,
              duration: 0.24,
            },
            0.3,
          );
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".launch-flight-path", { strokeDashoffset: 0 });
        gsap.set(
          ".launch-eyebrow, .launch-moon-stage, .launch-support, .launch-actions, .launch-rocket-wrap, .launch-meta",
          { clearProps: "all" },
        );
      });

      return () => {
        cancelAnimationFrame(refreshFrame);
        resizeObserver.disconnect();
        media.revert();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="launch-section"
      aria-labelledby="launch-title"
    >
      <div className="launch-shell">
        <span className="launch-aurora" aria-hidden="true" />

        {launchStars.map((star) => (
          <span
            className={`launch-star launch-star-${star}`}
            aria-hidden="true"
            key={star}
          >
            {star % 3 === 0 ? "✦" : ""}
          </span>
        ))}

        <div className="launch-main">
          <div className="launch-copy">
            <p className="launch-eyebrow">
              <span aria-hidden="true" />
              Ready to launch?
            </p>

            <h2
              id="launch-title"
              aria-label="Give your child a stronger start in English."
            >
              <SplitText
                tag="span"
                text={"Give your child a\nstronger start in\nEnglish."}
                className="launch-title-split"
                delay={18}
                duration={0.7}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 32, filter: "blur(11px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                threshold={0.14}
                rootMargin="-40px"
                textAlign="left"
              />
            </h2>

            <p className="launch-support">
              Clearer structure, better group fit, a course that feels properly
              built from the start.
            </p>

            <div className="launch-actions">
              <Button
                variant="primary"
                href="#course-title"
                icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
              >
                Get Started
              </Button>
              <Button variant="ghost" href="#faq-title" icon={null}>
                Talk to Us
              </Button>
            </div>
          </div>

          <div className="launch-visual" aria-hidden="true">
            <svg
              className="launch-route"
              viewBox="0 0 720 600"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                className="launch-flight-guide"
                d="M642 526C510 502 441 439 370 348C300 258 250 193 178 132"
              />
              <path
                className="launch-flight-path"
                pathLength="1"
                d="M642 526C510 502 441 439 370 348C300 258 250 193 178 132"
              />
              <circle className="launch-route-node" cx="500" cy="473" r="7" />
              <circle className="launch-route-node" cx="303" cy="262" r="6" />
            </svg>

            <div className="launch-moon-stage">
              <span className="launch-destination-label">Your destination</span>
              <span className="launch-moon-orbit launch-moon-orbit-one" />
              <span className="launch-moon-orbit launch-moon-orbit-two" />
              <div className="launch-moon">
                <span className="launch-crater launch-crater-one" />
                <span className="launch-crater launch-crater-two" />
                <span className="launch-crater launch-crater-three" />
                <span className="launch-crater launch-crater-four" />
                <span className="launch-crater launch-crater-five" />
              </div>
            </div>

            <div className="launch-rocket-wrap">
              <span className="launch-rocket-glow" />
              <div className="launch-rocket-bob">
                <Image
                  className="launch-rocket-image"
                  src={kidRocketImage}
                  alt=""
                  sizes="(max-width: 620px) 44vw, (max-width: 900px) 34vw, 18vw"
                />
              </div>
            </div>
          </div>
        </div>

        <p className="launch-meta">
          8-week course <span>•</span> groups of 5–8 <span>•</span> 2990 MDL{" "}
          <span>•</span> 14-day refund policy
        </p>
      </div>
    </section>
  );
}
