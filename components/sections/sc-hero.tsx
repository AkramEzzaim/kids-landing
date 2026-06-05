"use client";

import { useRef } from "react";
import { HeroDark } from "@/components/hero-dark";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { useGSAP, heroReveal } from "@/lib/motion";

export function ScHero() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // H1 (two-tone, exempt from SplitText) + the CTA row keep the masked
      // hero reveal; the text lines below run their own SplitText entrance.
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
        {/* shiny badge */}
        <span data-reveal className="hero-badge">
          <span className="hero-badge-dot" />
          ADULTS SPEAKING CLUB
        </span>

        <div className="hero-title-wrap">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={3}
            blurStrength={4}
            size="clamp(40px, 7vw, 76px)"
            color="#f3f6ff"
            textClassName="hero-title-text"
          >
            More speaking. More confidence.
          </ScrollReveal>
        </div>

        <div className="hero-sub-wrap">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={3}
            blurStrength={4}
            size="clamp(16px, 2vw, 20px)"
            color="#aab2e0"
            textClassName="hero-sub-text"
          >
            A structured speaking format for adults who need English to stay active — more live practice, better confidence.
          </ScrollReveal>
        </div>

        <div
          data-reveal
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14, margin: "42px 0 0" }}
        >
          <Button variant="primary" noLift>Enroll Now</Button>
          <Button variant="ghost" dark noLift>
            Take Free Level Test
          </Button>
        </div>

        <div className="hero-support-wrap">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={3}
            blurStrength={4}
            size="13.5px"
            color="#7d85b8"
            textClassName="hero-support-text"
          >
            Speaking practice • level-based groups • monthly format
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        /* shiny badge — frosted pill, gradient border glow, sweeping sheen */
        .hero-badge {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 18px 8px 14px;
          border-radius: 999px;
          overflow: hidden;
          font-family: var(--font-inter), sans-serif;
          font-size: 12.5px; font-weight: 600; letter-spacing: 0.16em;
          color: #dfe6ff;
          background:
            linear-gradient(180deg, rgba(217,228,252,0.12) 0%, rgba(120,143,214,0.08) 100%);
          border: 1px solid rgba(160,178,255,0.42);
          box-shadow:
            0 0 0 1px rgba(37,99,235,0.10),
            0 8px 24px -12px rgba(37,99,235,0.55),
            inset 0 1px 0 rgba(255,255,255,0.14);
          backdrop-filter: blur(6px);
        }
        .hero-badge-dot {
          width: 7px; height: 7px; border-radius: 999px;
          background: #7da0ff;
          box-shadow: 0 0 10px 2px rgba(125,160,255,0.9);
          animation: hero-badge-pulse 2.2s ease-in-out infinite;
        }
        /* the sheen: a diagonal highlight that sweeps across, looping */
        .hero-badge::after {
          content: "";
          position: absolute;
          top: 0; left: -130%;
          width: 60%; height: 100%;
          background: linear-gradient(
            100deg,
            transparent 0%,
            rgba(255,255,255,0.0) 30%,
            rgba(255,255,255,0.38) 50%,
            rgba(255,255,255,0.0) 70%,
            transparent 100%
          );
          transform: skewX(-18deg);
          animation: hero-badge-sheen 3.6s ease-in-out infinite;
        }
        @keyframes hero-badge-sheen {
          0%   { left: -130%; }
          55%  { left: 130%; }
          100% { left: 130%; }
        }
        @keyframes hero-badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.55; transform: scale(0.82); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-badge::after, .hero-badge-dot { animation: none; }
        }
        .hero-title-wrap { max-width: 880px; margin-top: 30px; }
        .hero-title-text {
          font-family: var(--font-gotham), sans-serif !important;
          font-weight: 700 !important;
          line-height: 1.02 !important;
          letter-spacing: -0.03em;
          text-align: center;
          text-wrap: balance;
        }
        .hero-sub-wrap { max-width: 600px; margin-top: 26px; }
        .hero-sub-text { line-height: 1.6 !important; font-weight: 400 !important; text-align: center; }
        .hero-support-wrap { margin-top: 26px; }
        .hero-support-text { letter-spacing: 0.05em; font-weight: 400 !important; text-align: center; }
      `}</style>
    </HeroDark>
  );
}
