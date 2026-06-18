"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HeroDark } from "@/components/hero-dark";
import { PageRail } from "@/components/ui/page-rail";
import { Button } from "@/components/ui/button";

const SPEC_CHIPS = ["8 weeks", "3 classes/week", "60 min", "groups of 5–8", "2990 MDL"];

export function KidsHero() {
  const scope = useRef<HTMLDivElement>(null);
  const [capOpen, setCapOpen] = useState(false);

  return (
    <HeroDark minHeight={760} bottomRounded>
      <PageRail
        ref={scope}
        className="relative z-[2] grid items-center gap-[clamp(36px,5vw,64px)] py-[clamp(40px,6vw,80px)] min-[900px]:grid-cols-2"
      >
        {/* LEFT — text */}
        <div className="flex flex-col items-start text-left max-[899px]:items-center max-[899px]:text-center">
          <span data-reveal className="kids-badge">
            <span className="kids-badge-dot" />
            ENGLISH FOR KIDS
          </span>

          <h1
            data-h1
            className="mt-[clamp(22px,3.4vw,34px)] max-w-[15ch] font-[family-name:var(--font-gotham)] font-black text-white text-[clamp(40px,6.2vw,70px)] leading-[1.08] tracking-[-0.03em] text-balance"
          >
            English classes that feel clear, calm, and{" "}
            <span className="text-[var(--color-primary)]">worth trusting</span>
          </h1>

          <p
            data-reveal
            className="mt-[clamp(20px,2.6vw,30px)] max-w-[46ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.8vw,19px)] leading-[1.6] text-[#aab2e0]"
          >
            For parents who want real structure, not lessons that look busy and lead nowhere.
          </p>

          {/* spec chip-row */}
          <div
            data-reveal
            className="mt-[clamp(24px,3vw,34px)] w-full"
            onMouseEnter={() => setCapOpen(true)}
            onMouseLeave={() => setCapOpen(false)}
          >
            <button
              type="button"
              className="flex flex-wrap gap-2.5 text-left max-[899px]:justify-center"
              aria-expanded={capOpen}
              aria-controls="kids-chip-caption"
              onClick={() => setCapOpen((v) => !v)}
            >
              {SPEC_CHIPS.map((chip) => (
                <span key={chip} className="kids-chip">
                  {chip}
                </span>
              ))}
            </button>
            <p
              id="kids-chip-caption"
              className={`overflow-hidden font-[family-name:var(--font-inter)] text-[13px] text-[#7d85b8] transition-all duration-300 ease-out ${
                capOpen ? "mt-3 max-h-10 opacity-100" : "mt-0 max-h-0 opacity-0"
              }`}
            >
              Placed by age and level — never just by availability.
            </p>
          </div>

          {/* CTAs */}
          <div
            data-reveal
            className="mt-[clamp(28px,3.4vw,40px)] flex flex-wrap gap-3.5 max-[899px]:justify-center"
          >
            <Button variant="primary">Get Started</Button>
            <Button variant="ghost" dark>
              Talk to Us
            </Button>
          </div>

          <p
            data-reveal
            className="mt-[clamp(22px,2.6vw,30px)] font-[family-name:var(--font-inter)] text-[13.5px] tracking-[0.04em] text-[#7d85b8]"
          >
            Small groups. Clear structure. Stronger foundations from the start.
          </p>
        </div>

        {/* RIGHT — rocket */}
        <div className="relative flex items-center justify-center max-[899px]:order-last">
          <div className="kids-halo" aria-hidden />
          <div className="kids-exhaust" aria-hidden />
          <Image
            src="/rocket_kid.png"
            alt="Bridgeway rocket ascending — the kids English course as a launch into orbit"
            width={520}
            height={640}
            priority
            className="kids-rocket relative z-[1] h-auto w-[clamp(220px,34vw,460px)]"
          />
        </div>
      </PageRail>

      <style>{`
        .kids-badge {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 8px 18px 8px 14px;
          border-radius: 999px;
          font-family: var(--font-inter), sans-serif;
          font-size: 12.5px; font-weight: 600; letter-spacing: 0.16em;
          color: #dfe6ff;
          background: linear-gradient(180deg, rgba(217,228,252,0.12) 0%, rgba(120,143,214,0.08) 100%);
          border: 1px solid rgba(160,178,255,0.42);
          box-shadow:
            0 0 0 1px rgba(37,99,235,0.10),
            0 8px 24px -12px rgba(37,99,235,0.55),
            inset 0 1px 0 rgba(255,255,255,0.14);
          backdrop-filter: blur(6px);
        }
        .kids-badge-dot {
          width: 7px; height: 7px; border-radius: 999px;
          background: #7da0ff;
          box-shadow: 0 0 10px 2px rgba(125,160,255,0.9);
        }
        .kids-chip {
          display: inline-flex;
          align-items: center;
          padding: 7px 14px;
          border-radius: 999px;
          font-family: var(--font-inter), sans-serif;
          font-size: 13px; font-weight: 500;
          color: #dfe6ff;
          background: rgba(217,228,252,0.06);
          border: 1px solid rgba(160,178,255,0.28);
          backdrop-filter: blur(6px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .kids-chip:hover { border-color: rgba(160,178,255,0.5); background: rgba(217,228,252,0.1); }
        /* radial glow halo behind the rocket (mirrors .hero-glow recipe) */
        .kids-halo {
          position: absolute;
          width: clamp(320px, 40vw, 620px);
          height: clamp(320px, 40vw, 620px);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(37,99,235,0.34) 0%,
            rgba(37,99,235,0.12) 38%,
            rgba(37,99,235,0) 70%
          );
          pointer-events: none;
        }
        /* shimmering exhaust beam beneath the rocket */
        .kids-exhaust {
          position: absolute;
          bottom: clamp(-40px, -4vw, -10px);
          width: clamp(60px, 9vw, 120px);
          height: clamp(140px, 22vw, 300px);
          border-radius: 50%;
          background: radial-gradient(
            ellipse at top,
            rgba(125,160,255,0.55) 0%,
            rgba(37,99,235,0.28) 30%,
            rgba(37,99,235,0) 72%
          );
          filter: blur(6px);
          pointer-events: none;
        }
      `}</style>
    </HeroDark>
  );
}
