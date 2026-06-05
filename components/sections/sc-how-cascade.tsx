"use client";

import { useRef } from "react";
import { LuClipboardCheck, LuBrain, LuCalendarCheck, LuSparkles } from "react-icons/lu";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   Diagonal step cascade — exact port of the wiam "processus"
   motion (pinned + scrubbed master timeline, ribbon draw,
   diagonal cards, continuous parallax drift, frosted-blur title,
   FIFO enter/exit). Recolored to Bridgeway tokens; copy is the
   Speaking Club "how to join" steps. Desktop pins; mobile stacks
   with a simple fade-up.
   ============================================================ */

type Step = {
  num: string;
  title: string;
  desc: string;
  Icon: React.ComponentType<{ size?: number; color?: string }>;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Check the fit",
    desc: "Use Get Started or the free level test if you want help understanding whether Speaking Club is the right move.",
    Icon: LuClipboardCheck,
  },
  {
    num: "02",
    title: "We confirm level fit",
    desc: "You are matched into the right speaking group.",
    Icon: LuBrain,
  },
  {
    num: "03",
    title: "Enroll in the monthly format",
    desc: "You join the club on the monthly structure.",
    Icon: LuCalendarCheck,
  },
  {
    num: "04",
    title: "Start speaking more regularly",
    desc: "The goal is stronger speaking continuity inside a lighter, focused format.",
    Icon: LuSparkles,
  },
];

// Diagonal cascade: each card steps down + right of the previous, base tilt,
// later cards overlap earlier ones (z). Desktop only — mobile stacks. top:% is
// the card's CENTRE (translateY(-50%) via yPercent), so the group reads centred.
const CARD_POS = [
  { left: "0%", top: "20%", rotate: -5, z: 10 },
  { left: "24%", top: "37%", rotate: 4, z: 20 },
  { left: "48%", top: "57%", rotate: -4, z: 30 },
  { left: "30%", top: "78%", rotate: 5, z: 40 },
] as const;

const BASE_TILT = [-5, 4, -4, 5];
const DRIFT = [-46, -26, -64, -38];

function Card({ s, index }: { s: Step; index: number }) {
  const pos = CARD_POS[index];
  const { Icon } = s;
  return (
    <div
      className="pr-card"
      style={
        {
          position: "relative",
          display: "block",
          width: "100%",
          ["--pl" as string]: pos.left,
          ["--pt" as string]: pos.top,
          zIndex: pos.z,
        } as React.CSSProperties
      }
    >
      <div
        className="pr-card-inner"
        style={{
          display: "flex",
          minHeight: 220,
          flexDirection: "column",
          borderRadius: 28,
          background: "#ffffff",
          padding: "34px 34px 36px",
          color: "var(--color-navy)",
          boxShadow: "0 30px 60px -25px rgba(10,15,76,0.35)",
          border: "1px solid rgba(10,15,76,0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <span
            style={{
              display: "grid",
              placeContent: "center",
              height: 52,
              width: 52,
              borderRadius: 16,
              background: "var(--color-blue-soft)",
            }}
            aria-hidden
          >
            <Icon size={26} color="var(--color-primary)" />
          </span>
          <span
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(10,15,76,0.4)",
            }}
          >
            Step — {s.num}
          </span>
        </div>
        <h3
          style={{
            marginTop: 28,
            fontFamily: "var(--font-gotham), sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.5rem, 2.2vw, 1.95rem)",
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            color: "var(--color-navy)",
          }}
        >
          {s.title}
        </h3>
        <p
          style={{
            marginTop: 16,
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "1rem",
            lineHeight: 1.6,
            color: "var(--color-text-muted)",
          }}
        >
          {s.desc}
        </p>
      </div>
    </div>
  );
}

export function ScHowCascade() {
  const root = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const ribbonRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mm = gsap.matchMedia();

      // ---- Mobile (< 768px): no pin/diagonal/parallax. Stacked fade-up. ----
      mm.add("(max-width: 767px)", () => {
        gsap.set(".pr-card-inner", { rotate: 0, y: 0 });
        gsap.set(".pr-card", { position: "relative", left: "auto", top: "auto", clearProps: "transform" });
        if (reduce) {
          gsap.set(".pr-card", { opacity: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          ".pr-card",
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: ".pr-cards",
              start: "top 85%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      });

      // ---- Desktop (>= 768px): full pinned scrub ----
      mm.add("(min-width: 768px)", () => {
        const ribbon = ribbonRef.current;

        // diagonal absolute positioning (only desktop)
        gsap.set(".pr-card", {
          position: "absolute",
          width: "clamp(18rem, 25vw, 23rem)",
          left: (i, t) => (t as HTMLElement).style.getPropertyValue("--pl"),
          top: (i, t) => (t as HTMLElement).style.getPropertyValue("--pt"),
        });

        if (reduce) {
          gsap.set(".pr-card", { opacity: 1, y: 0, yPercent: -50 });
          gsap.set(".pr-card-inner", { rotate: 0, y: 0 });
          gsap.set(".pr-head", { y: 0 });
          gsap.set(".pr-line", { yPercent: 0, opacity: 1 });
          gsap.set(".pr-sub", { y: 0, opacity: 1 });
          if (ribbon) gsap.set(ribbon, { strokeDashoffset: 0, opacity: 1 });
          return;
        }

        // Prime the ribbon to "undrawn".
        if (ribbon) {
          const len = ribbon.getTotalLength();
          gsap.set(ribbon, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
        }

        const cards = gsap.utils.toArray<HTMLElement>(".pr-card");
        const inners = gsap.utils.toArray<HTMLElement>(".pr-card-inner");

        gsap.set(".pr-card", { y: 140, yPercent: -50, opacity: 0 });
        gsap.set(".pr-card-inner", { rotate: (i) => BASE_TILT[i] ?? 0, y: 0 });
        gsap.set(".pr-head", { y: 0 });
        gsap.set(".pr-line", { yPercent: 110, opacity: 0 });
        gsap.set(".pr-sub", { y: 22, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current!,
            start: "top top",
            end: "+=3200",
            pin: ".pr-pin",
            pinType: "transform",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Title reveal — eyebrow fades up, masked headline lines slide up.
        tl.to(".pr-sub", { y: 0, opacity: 1, ease: "power3.out", duration: 0.12 }, 0);
        tl.to(".pr-line", { yPercent: 0, opacity: 1, ease: "power4.out", duration: 0.18, stagger: 0.05 }, 0.04);

        // Ribbon draws across the entrance (0 -> 0.5), threading the cards.
        if (ribbon) {
          tl.to(ribbon, { strokeDashoffset: 0, ease: "none", duration: 0.5 }, 0);
        }

        // Phase 1 — entrance: cards rise FIFO with soft overshoot, staggered.
        cards.forEach((card, i) => {
          tl.to(card, { y: 0, opacity: 1, ease: "back.out(1.5)", duration: 0.22 }, 0.08 + i * 0.12);
        });

        // Continuous parallax across the whole pin (0 -> 1): inners drift up by
        // different amounts + de-synced tilt wobble — never static.
        inners.forEach((inner, i) => {
          tl.fromTo(inner, { y: 0 }, { y: DRIFT[i] ?? -40, ease: "none", duration: 1 }, 0);
          tl.fromTo(
            inner,
            { rotate: BASE_TILT[i] ?? 0 },
            { rotate: (BASE_TILT[i] ?? 0) * -0.5, ease: "sine.inOut", duration: 1 },
            0,
          );
        });

        // Title travels up behind the frosted blur band (band's backdrop-blur
        // is what makes it read as blurred — the title itself is never filtered).
        tl.to(".pr-head", { y: -160, ease: "none", duration: 1 }, 0);

        // Phase 3 — exit: cards leave upward FIFO.
        cards.forEach((card, i) => {
          tl.to(card, { y: -340, opacity: 0, ease: "power3.in", duration: 0.16 }, 0.74 + i * 0.05);
        });

        // Ribbon slides fully out (up + across) instead of leaving a ghost.
        if (svgRef.current) {
          tl.to(svgRef.current, { yPercent: -120, xPercent: 12, ease: "power2.in", duration: 0.28 }, 0.72);
        }
      });

      // Re-measure the pin once fonts load (they shift card heights).
      if (typeof window !== "undefined" && document.readyState !== "complete") {
        window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
      }
    },
    { scope: root },
  );

  return (
    <section
      id="how-it-works"
      ref={root}
      style={{ background: "linear-gradient(180deg, #f3f6ff 0%, #e9eefc 100%)", scrollMarginTop: 90 }}
    >
      {/* Pinned scene wrapper. */}
      <div
        className="pr-pin"
        style={{
          position: "relative",
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          justifyContent: "center",
          padding: "clamp(64px, 8vw, 80px) 0",
          overflow: "hidden",
        }}
      >
        {/* Frosted top strip — title slides UP behind it; its backdrop-blur is
            what makes the title read as blurred. Desktop only. */}
        <div
          aria-hidden
          className="pr-blur-band"
          style={{
            position: "absolute",
            insetInline: 0,
            top: 0,
            zIndex: 40,
            height: 128,
            background: "rgba(243,246,255,0.3)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            pointerEvents: "none",
            maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
          }}
        />

        {/* Navy ribbon — thick flowing band behind everything, bleeding off both
            edges, weaving through the cards. Decorative. */}
        <svg
          ref={svgRef}
          className="pr-ribbon"
          style={{ position: "absolute", inset: 0, zIndex: 0, height: "100%", width: "100%", overflow: "visible", pointerEvents: "none" }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            ref={ribbonRef}
            d="M-25,58 C0,58 16,40 30,40 C44,40 46,82 60,82 C74,82 78,46 92,46 C108,46 112,52 125,52"
            fill="none"
            stroke="var(--color-navy)"
            strokeWidth={11}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 1180, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>
          {/* Header */}
          <div className="pr-head" style={{ position: "relative", zIndex: 20, marginBottom: 12, maxWidth: 640 }}>
            <p
              className="pr-sub"
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--color-primary)",
                marginBottom: 22,
              }}
            >
              How it works
            </p>
            <h2
              style={{
                fontFamily: "var(--font-gotham), sans-serif",
                fontWeight: 700,
                fontSize: "clamp(34px, 5.5vw, 60px)",
                lineHeight: 1.04,
                letterSpacing: "-0.02em",
                color: "var(--color-navy)",
                margin: 0,
              }}
            >
              <span style={{ display: "block", overflow: "hidden" }}>
                <span className="pr-line" style={{ display: "block" }}>How to join Adults</span>
              </span>
              <span style={{ display: "block", overflow: "hidden" }}>
                <span className="pr-line" style={{ display: "block" }}>
                  <span style={{ color: "var(--color-primary)" }}>Speaking Club</span>
                </span>
              </span>
            </h2>
          </div>

          {/* Cards stage. Mobile: stacked column. Desktop: relative box of
              reserved height holding the absolutely-positioned diagonal cards. */}
          <div
            className="pr-cards"
            style={{ position: "relative", zIndex: 10 }}
          >
            {STEPS.map((s, i) => (
              <Card key={s.num} s={s} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* media-query bits that inline styles can't express */}
      <style>{`
        @media (max-width: 767px) {
          .pr-blur-band, .pr-ribbon { display: none; }
          .pr-cards { display: flex; flex-direction: column; gap: 24px; }
        }
        @media (min-width: 768px) {
          .pr-cards { height: 40rem; }
        }
      `}</style>
    </section>
  );
}
