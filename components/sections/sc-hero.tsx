"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/hero-dark";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useGSAP, heroReveal } from "@/lib/motion";

export function ScHero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      heroReveal(scope.current!);
    },
    { scope },
  );

  return (
    <HeroDark minHeight={680}>
      <div
        ref={scope}
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "clamp(64px, 9vw, 110px) clamp(20px, 5vw, 80px) clamp(80px, 10vw, 120px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div data-reveal style={{ marginBottom: 30 }}>
          <Eyebrow dark>Adults Speaking Club</Eyebrow>
        </div>

        <h1
          data-h1
          style={{
            fontFamily: "var(--font-gotham), sans-serif",
            fontWeight: 700,
            fontSize: "clamp(34px, 6vw, 62px)",
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            margin: 0,
            maxWidth: 1000,
            color: "#f3f6ff",
          }}
        >
          More speaking practice for adults{" "}
          <span style={{ color: "#7d8fd6" }}>who need English to stay active</span>
        </h1>

        <p
          data-reveal
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            lineHeight: 1.6,
            color: "#aab2e0",
            maxWidth: 600,
            margin: "26px 0 0",
          }}
        >
          A structured speaking format for more confidence and regular live
          practice.
        </p>

        <div
          data-reveal
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, margin: "42px 0 0" }}
        >
          <Button variant="primary">Enroll Now</Button>
          <Button variant="ghost" dark>
            Take Free Level Test
          </Button>
        </div>

        <p
          data-reveal
          style={{ fontSize: 13.5, letterSpacing: "0.05em", color: "#7d85b8", margin: "26px 0 0" }}
        >
          Speaking practice • level-based groups • monthly format
        </p>
      </div>
    </HeroDark>
  );
}
