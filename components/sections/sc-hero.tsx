"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/hero-dark";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useGSAP, heroReveal, M } from "@/lib/motion";

const STAT_STAGGER = 0.08;
const STATS = [
  { big: "4", small: "sessions / month" },
  { big: "By level", small: "grouped" },
  { big: "790 MDL", small: "/ month" },
];

export function ScHero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stats = scope.current!.querySelectorAll("[data-stat]");
      heroReveal(scope.current!, {
        extra: (tl) =>
          tl.from(
            stats,
            { autoAlpha: 0, y: 16, duration: 0.7, stagger: STAT_STAGGER, ease: M.ease },
            "-=0.5",
          ),
      });
    },
    { scope },
  );

  return (
    <HeroDark minHeight={760}>
      <div
        ref={scope}
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "clamp(56px, 8vw, 90px) clamp(20px, 5vw, 80px) clamp(72px, 9vw, 100px)",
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
            maxWidth: 700,
            margin: "28px 0 0",
          }}
        >
          A structured speaking format for adults who want more confidence, more
          live speaking time, and more regular use of English.
        </p>

        <div
          data-reveal
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            margin: "46px 0 0",
            background: "rgba(217,228,252,0.06)",
            border: "1px solid rgba(197,200,236,0.22)",
            borderRadius: 20,
            padding: 8,
            backdropFilter: "blur(8px)",
          }}
        >
          {STATS.map((s, i) => (
            <div
              data-stat
              key={i}
              style={{
                padding: "18px clamp(20px, 4vw, 34px)",
                textAlign: "center",
                borderLeft: i === 0 ? "none" : "1px solid rgba(197,200,236,0.16)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-gotham), sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.big}
              </div>
              <div style={{ fontSize: 13.5, color: "#8d96c8", marginTop: 4 }}>
                {s.small}
              </div>
            </div>
          ))}
        </div>

        <div
          data-reveal
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, margin: "44px 0 0" }}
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
