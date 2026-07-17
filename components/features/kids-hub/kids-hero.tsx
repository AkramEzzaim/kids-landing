"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { LuArrowRight } from "react-icons/lu";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/core/button";
import Particles from "@/components/decor/particles";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import SplitText from "./split-text";
import { VerifiedIcon } from "./kids-icons";
import backgroundImage from "./img/bg-space.png";
import kidRocketImage from "./img/kid-rocket.png";
import planetImage from "./img/planet.png";

/*
 * Kids hub hero — ported from AkramEzzaim/kids-landing (src/app/page.tsx,
 * hero-frame + hero-course-planet-bridge). Space scene: photographic bg,
 * WebGL particle layer, kid-on-rocket art with orbit doodles, SplitText
 * headline, BorderGlow CTAs, and the parallax planet bridging into the
 * course section. The repo's inline nav is replaced by the house SiteHeader.
 * Styles live in kids-hub.css.
 */
const stats = [
  "8-week cycle",
  "3 live classes/week",
  "60 min",
  "groups of 5-8",
  "Pre-A1 → B2+",
  "placed by age & level",
];

export function KidsHero() {
  const planetBridgeRef = useRef<HTMLDivElement>(null);

  function handleHeroPointerMove(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--kid-x", `${x * 18}px`);
    event.currentTarget.style.setProperty("--kid-y", `${y * 12}px`);
    event.currentTarget.style.setProperty("--kid-rotate", `${x * 1.4}deg`);
    event.currentTarget.style.setProperty("--moon-x", `${x * -8}px`);
    event.currentTarget.style.setProperty("--moon-y", `${y * -5}px`);
    event.currentTarget.style.setProperty("--moon-rotate", `${x * -0.5}deg`);

    if (event.pointerType !== "touch") {
      planetBridgeRef.current?.style.setProperty("--planet-x", `${x * 24}px`);
      planetBridgeRef.current?.style.setProperty("--planet-y", `${y * 14}px`);
      planetBridgeRef.current?.style.setProperty("--planet-rotate", `${x * 1.5}deg`);
    }
  }

  function handleHeroPointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--kid-x", "0px");
    event.currentTarget.style.setProperty("--kid-y", "0px");
    event.currentTarget.style.setProperty("--kid-rotate", "0deg");
    event.currentTarget.style.setProperty("--moon-x", "0px");
    event.currentTarget.style.setProperty("--moon-y", "0px");
    event.currentTarget.style.setProperty("--moon-rotate", "0deg");
    planetBridgeRef.current?.style.setProperty("--planet-x", "0px");
    planetBridgeRef.current?.style.setProperty("--planet-y", "0px");
    planetBridgeRef.current?.style.setProperty("--planet-rotate", "0deg");
  }

  return (
    <>
      <section
        className="hero-frame"
        aria-labelledby="hero-title"
        onPointerLeave={handleHeroPointerLeave}
        onPointerMove={handleHeroPointerMove}
      >
        <Image
          className="hero-background"
          src={backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-particle-layer" aria-hidden="true">
          <Particles
            className="hero-particles"
            particleColors={["#ffffff", "#d9ecff", "#8fc7ff"]}
            particleCount={150}
            particleSpread={13}
            speed={0.08}
            particleBaseSize={72}
            sizeRandomness={1.4}
            cameraDistance={22}
            moveParticlesOnHover
            particleHoverFactor={0.32}
            alphaParticles
            pixelRatio={1.25}
          />
        </div>

        <SiteHeader theme="light" />

        <div className="hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title" aria-label="Clear, calm English. Worth trusting.">
              <span className="headline-line headline-line-primary">
                <SplitText
                  tag="span"
                  text="Clear, calm English"
                  className="main-title-split hero-title-split hero-split-text"
                  delay={22}
                  duration={0.72}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 34, filter: "blur(11px)" }}
                  to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  threshold={0}
                  rootMargin="0px"
                  textAlign="left"
                />
              </span>
              <span className="headline-line headline-line-accent">
                <SplitText
                  tag="span"
                  text="Worth trusting"
                  className="main-title-split hero-title-split hero-split-text"
                  delay={22}
                  duration={0.72}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 36, filter: "blur(11px)" }}
                  to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  threshold={0}
                  rootMargin="0px"
                  textAlign="left"
                />
              </span>
            </h1>

            <SplitText
              tag="p"
              text="For parents who want real structure, not lessons that look busy and lead nowhere."
              className="hero-description"
              delay={42}
              duration={0.72}
              ease="power2.out"
              splitType="words"
              from={{ opacity: 0, y: 24 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0}
              rootMargin="0px"
              textAlign="left"
            />

            <div className="hero-actions">
              <Button
                variant="primary"
                href="#course-title"
                icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
              >
                Get Started
              </Button>
              <Button
                variant="ghost"
                href={LEVEL_TEST_HREF}
                icon={<LuArrowRight className="size-[1.1em]" aria-hidden />}
              >
                Test your level
              </Button>
            </div>

            <div className="placement-note">
              <VerifiedIcon />
              <span>
                Placed by age and level,{" "}
                <strong>never just by availability.</strong>
              </span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="kid-flight">
              <div className="kid-particles">
                <div className="kid-stat-badges">
                  {stats.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <span className="kid-star star-gamma" />
                <span className="kid-star star-delta" />
                <span className="letter-bubble letter-a">A</span>
                <span className="letter-bubble letter-b">B</span>
                <span className="letter-bubble letter-c">C</span>
                <span className="letter-bubble letter-d">D</span>
                <span className="letter-bubble letter-e">E</span>
                <span className="spark-dot dot-one" />
                <span className="spark-dot dot-two" />
                <span className="spark-dot dot-three" />
                <span className="spark-dot dot-four" />
                <span className="spark-dot dot-five" />
                <span className="spark-dot dot-six" />
                <span className="kid-comet comet-one" />
                <span className="kid-comet comet-two" />
                <span className="kid-comet comet-three" />
                <span className="puff-cloud puff-one" />
                <span className="puff-cloud puff-two" />
                <span className="puff-cloud puff-three" />
                <svg className="kid-orbits" viewBox="0 0 760 520">
                  <path d="M84 278C208 108 515 94 666 230" />
                  <path d="M148 368C304 482 559 438 690 296" />
                  <path d="M112 176C270 42 542 80 720 342" />
                </svg>
              </div>
              <Image
                className="kid-rocket"
                src={kidRocketImage}
                alt=""
                priority
                sizes="(max-width: 900px) 95vw, 62vw"
              />
            </div>
          </div>
        </div>
      </section>

      <div
        ref={planetBridgeRef}
        className="hero-course-planet-bridge"
        aria-hidden="true"
      >
        <Image
          className="hero-course-planet"
          src={planetImage}
          alt=""
          priority
          sizes="(max-width: 720px) 82vw, (max-width: 1100px) 58vw, 42vw"
        />
      </div>
    </>
  );
}
