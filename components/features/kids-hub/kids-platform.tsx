"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, registerGsap } from "@/lib/motion";
import SplitText from "./split-text";
import earthImage from "./img/platform-earth.png";
import astronautImage from "./img/astronaut.png";

registerGsap();

/*
 * "The platform" — ported from AkramEzzaim/kids-landing
 * (src/app/PlatformSection.tsx): orbit stage with the Earth, HUD overlays,
 * floating astronaut and the three platform feature cards. Styles in
 * kids-hub.css.
 */
const platformFeatures = [
  {
    number: "01",
    title: "Visibility",
    description:
      "See the structure and where it’s heading. Every unit, every milestone, mapped out.",
    icon: "eye",
  },
  {
    number: "02",
    title: "Continuity",
    description:
      "Connected lesson to lesson, not fragmented. Progress that builds instead of resets.",
    icon: "link",
  },
  {
    number: "03",
    title: "Less friction",
    description:
      "Materials, access, and next steps are easy to follow. No hunting, no guesswork.",
    icon: "spark",
  },
] as const;

export function KidsPlatform() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            end: "top 24%",
            scrub: 0.32,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .from(
            ".platform-eyebrow, .platform-copy > p:last-child",
            {
              opacity: 0,
              y: 42,
              stagger: 0.055,
              duration: 0.24,
            },
            0,
          )
          .from(
            ".platform-orbit-stage",
            {
              opacity: 0,
              scale: 0.82,
              rotate: -5,
              duration: 0.5,
            },
            0.03,
          )
          .from(
            ".platform-astronaut",
            {
              opacity: 0,
              x: 44,
              y: -26,
              scale: 0.76,
              duration: 0.34,
            },
            0.15,
          )
          .from(
            ".platform-feature-card",
            {
              opacity: 0,
              stagger: 0.055,
              duration: 0.28,
            },
            0.18,
          )
          .from(
            ".platform-star",
            {
              opacity: 0,
              scale: 0,
              stagger: 0.018,
              duration: 0.18,
            },
            0.04,
          );
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          ".platform-eyebrow, .platform-copy > p:last-child, .platform-orbit-stage, .platform-astronaut, .platform-feature-card, .platform-star",
          { clearProps: "all" },
        );
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="platform-section"
      aria-labelledby="platform-title"
    >
      <div className="platform-shell">
        <span className="platform-ambient-glow" aria-hidden="true" />
        {Array.from({ length: 10 }, (_, index) => (
          <span
            className={`platform-star platform-star-${index + 1}`}
            aria-hidden="true"
            key={index}
          >
            ✦
          </span>
        ))}
        <PlatformSatellite />

        <svg
          className="platform-corner-orbit"
          viewBox="0 0 210 120"
          aria-hidden="true"
        >
          <path d="M10 51C49 1 121-7 178 25c18 10 25 22 29 36" />
          <circle cx="176" cy="24" r="8" />
        </svg>

        <div className="platform-main">
          <div className="platform-copy">
            <p className="platform-eyebrow">
              <span aria-hidden="true" />
              The platform
            </p>
            <h2
              id="platform-title"
              aria-label="You're never left guessing between lessons."
            >
              <SplitText
                tag="span"
                text={"You're never\nleft guessing\nbetween\nlessons."}
                className="main-title-split platform-title-split"
                delay={18}
                duration={0.72}
                ease="power3.out"
                splitType="lines, chars"
                from={{ opacity: 0, y: 34, filter: "blur(11px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                threshold={0.16}
                rootMargin="-48px"
                textAlign="left"
              />
            </h2>
            <p>The course shouldn&apos;t disappear the moment class ends.</p>
          </div>

          <div className="platform-orbit-stage" aria-hidden="true">
            <svg className="platform-orbit-lines" viewBox="0 0 620 620">
              <circle
                className="platform-orbit-track platform-orbit-track-outer"
                cx="310"
                cy="310"
                r="242"
              />
              <circle
                className="platform-orbit-track platform-orbit-track-inner"
                cx="310"
                cy="310"
                r="206"
              />
              <ellipse
                className="platform-orbit-track platform-orbit-track-tilted"
                cx="310"
                cy="310"
                rx="282"
                ry="126"
                transform="rotate(-16 310 310)"
              />
              <circle
                className="platform-orbit-node platform-orbit-node-one"
                cx="183"
                cy="102"
                r="9"
              />
              <circle
                className="platform-orbit-node platform-orbit-node-two"
                cx="498"
                cy="433"
                r="6"
              />
            </svg>

            <div className="platform-earth-frame">
              <Image
                className="platform-earth"
                src={earthImage}
                alt=""
                fill
                sizes="(max-width: 760px) 76vw, (max-width: 1120px) 50vw, 38vw"
              />
              <span className="platform-earth-shade" />
              <span className="platform-earth-scan" />
              <svg className="platform-earth-hud" viewBox="0 0 420 420">
                <circle cx="210" cy="210" r="8" />
                <path d="M210 22v46M210 352v46M22 210h46M352 210h46" />
                <path d="M96 76h-26v26M324 76h26v26M96 344h-26v-26M324 344h26v-26" />
              </svg>
            </div>

            <Image
              className="platform-astronaut"
              src={astronautImage}
              alt=""
              sizes="(max-width: 760px) 24vw, 10vw"
            />
          </div>
        </div>

        <div className="platform-feature-grid">
          {platformFeatures.map((feature) => (
            <article className="platform-feature-card" key={feature.title}>
              <span className="platform-feature-number">{feature.number}</span>
              <div className="platform-feature-icon" aria-hidden="true">
                <PlatformFeatureIcon name={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="platform-card-spark" aria-hidden="true">
                ✦
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlatformFeatureIcon({
  name,
}: {
  name: (typeof platformFeatures)[number]["icon"];
}) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      {name === "eye" ? (
        <>
          <path d="M3 16s4.8-7 13-7 13 7 13 7-4.8 7-13 7S3 16 3 16Z" />
          <circle cx="16" cy="16" r="3.5" />
        </>
      ) : null}
      {name === "link" ? (
        <>
          <path d="M12.5 10H9a6 6 0 0 0 0 12h3.5M19.5 10H23a6 6 0 0 1 0 12h-3.5M11 16h10" />
        </>
      ) : null}
      {name === "spark" ? (
        <>
          <path d="M16 3c.8 6.2 3.8 9.2 10 10-6.2.8-9.2 3.8-10 10-.8-6.2-3.8-9.2-10-10 6.2-.8 9.2-3.8 10-10Z" />
          <path d="M25 4c.3 2.5 1.5 3.7 4 4-2.5.3-3.7 1.5-4 4-.3-2.5-1.5-3.7-4-4 2.5-.3 3.7-1.5 4-4ZM7 22c.25 2 1.25 3 3.2 3.2-1.95.2-2.95 1.2-3.2 3.2-.25-2-1.25-3-3.2-3.2C5.75 25 6.75 24 7 22Z" />
        </>
      ) : null}
    </svg>
  );
}

function PlatformSatellite() {
  return (
    <svg className="platform-satellite" viewBox="0 0 96 62" aria-hidden="true">
      <path d="M48 8v16" />
      <circle cx="48" cy="7" r="5" />
      <rect x="35" y="24" width="26" height="18" rx="4" />
      <rect x="5" y="27" width="25" height="12" rx="3" />
      <rect x="66" y="27" width="25" height="12" rx="3" />
      <path d="M42 33h12" />
    </svg>
  );
}
