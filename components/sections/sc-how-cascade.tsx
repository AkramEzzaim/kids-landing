"use client";

import { useRef } from "react";
import { LuClipboardCheck, LuBrain, LuCalendarCheck, LuSparkles } from "react-icons/lu";
import { registerGsap, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

registerGsap();

/* ============================================================
   How it works — 3-slot diagonal CONVEYOR.
   At most 3 cards sit in the diagonal at once. As you scroll
   (pinned + scrubbed), the queue advances: the oldest card slides
   up and out BEHIND the title while the next card enters at the
   bottom slot — steps cycle through the three diagonal positions
   one at a time (FIFO). Title is on top of everything (cards pass
   behind it). Card colors alternate. Mobile: stacked fade-up.
   Motion foundation (pin + scrub + Lenis) ported from the wiam
   "processus" section; the conveyor logic is bespoke.
   ============================================================ */

type Surface = "white" | "blue" | "navy" | "frosted";

type Step = {
  num: string;
  title: string;
  desc: string;
  Icon: React.ComponentType<{ size?: number; color?: string }>;
  surface: Surface;
};

// Colors alternate down the steps: white → blue → navy → blue-soft(frosted).
const STEPS: Step[] = [
  { num: "01", title: "Check the fit", desc: "Use Get Started or the free level test if you want help understanding whether Speaking Club is the right move.", Icon: LuClipboardCheck, surface: "white" },
  { num: "02", title: "We confirm level fit", desc: "You are matched into the right speaking group.", Icon: LuBrain, surface: "blue" },
  { num: "03", title: "Enroll in the monthly format", desc: "You join the club on the monthly structure.", Icon: LuCalendarCheck, surface: "navy" },
  { num: "04", title: "Start speaking more regularly", desc: "The goal is stronger speaking continuity inside a lighter, focused format.", Icon: LuSparkles, surface: "frosted" },
];

const PALETTE: Record<Surface, { bg: string; title: string; body: string; label: string; tileBg: string; tileFg: string; border: string }> = {
  white: { bg: "#ffffff", title: "var(--color-navy)", body: "var(--color-text-muted)", label: "rgba(10,15,76,0.4)", tileBg: "var(--color-blue-soft)", tileFg: "var(--color-primary)", border: "1px solid rgba(10,15,76,0.06)" },
  blue: { bg: "linear-gradient(150deg, #2f5cff 0%, #1d3fd6 100%)", title: "#ffffff", body: "rgba(255,255,255,0.86)", label: "rgba(255,255,255,0.6)", tileBg: "rgba(255,255,255,0.18)", tileFg: "#ffffff", border: "1px solid transparent" },
  navy: { bg: "linear-gradient(150deg, #141d57 0%, #0a0f4c 100%)", title: "#ffffff", body: "rgba(217,228,252,0.8)", label: "rgba(217,228,252,0.55)", tileBg: "rgba(120,140,255,0.22)", tileFg: "#aab9ff", border: "1px solid transparent" },
  frosted: { bg: "rgba(255,255,255,0.72)", title: "var(--color-navy)", body: "var(--color-text-muted)", label: "rgba(10,15,76,0.4)", tileBg: "var(--color-blue-soft)", tileFg: "var(--color-primary)", border: "1px solid rgba(197,200,236,0.5)" },
};

// Base tilt per slot so the diagonal reads un-aligned.
const SLOT_TILT = [-4, 3, -3];

function Card({ s }: { s: Step }) {
  const { Icon } = s;
  const p = PALETTE[s.surface];
  return (
    <div
      className="cv-card"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "clamp(19rem, 26vw, 24rem)",
        willChange: "transform, opacity",
      }}
    >
      <div
        className="cv-card-inner"
        style={{
          display: "flex",
          minHeight: 185,
          flexDirection: "column",
          borderRadius: 28,
          background: p.bg,
          padding: "32px 32px 34px",
          boxShadow: "0 30px 60px -25px rgba(10,15,76,0.4)",
          border: p.border,
          backdropFilter: s.surface === "frosted" ? "blur(10px)" : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <span style={{ display: "grid", placeContent: "center", height: 50, width: 50, borderRadius: 15, background: p.tileBg }} aria-hidden>
            <Icon size={25} color={p.tileFg} />
          </span>
          <span style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: p.label }}>
            Step — {s.num}
          </span>
        </div>
        <h3 style={{ marginTop: 26, fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: "clamp(1.45rem, 2.1vw, 1.9rem)", lineHeight: 1.12, letterSpacing: "-0.03em", color: p.title }}>
          {s.title}
        </h3>
        <p style={{ marginTop: 14, fontFamily: "var(--font-inter), sans-serif", fontSize: "1rem", lineHeight: 1.6, color: p.body }}>
          {s.desc}
        </p>
      </div>
    </div>
  );
}

export function ScHowCascade() {
  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mm = gsap.matchMedia();

      // ---- Mobile (< 768px): stacked fade-up, no conveyor ----
      mm.add("(max-width: 767px)", () => {
        gsap.set(".cv-card", { position: "relative", left: "auto", top: "auto", width: "100%", rotate: 0, clearProps: "transform,opacity" });
        gsap.set(".cv-card-inner", { rotate: 0 });
        if (reduce) {
          gsap.set(".cv-card", { opacity: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          ".cv-card",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12,
            scrollTrigger: { trigger: ".cv-cards", start: "top 85%", toggleActions: "play reverse play reverse" } },
        );
      });

      // ---- Desktop (>= 768px): 3-slot conveyor, pinned + scrubbed ----
      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".cv-card");
        const stage = stageRef.current!;

        // Compute the 3 diagonal slot positions (px) from the stage size, so the
        // tweens animate concrete left/top. Recomputed on refresh.
        const computeSlots = () => {
          const w = stage.clientWidth;
          const h = stage.clientHeight;
          const cardW = cards[0]?.offsetWidth ?? 360;
          const cardH = cards[0]?.offsetHeight ?? 230;
          const maxX = Math.max(0, w - cardW);
          // top → bottom diagonal slots (left%, centerY%). Slot 0 sits well below
          // the title; generous vertical spacing so cards never pile up.
          const slotDef = [
            { lx: 0.00, cy: 0.22 }, // slot 0 — top (next to exit)
            { lx: 0.36, cy: 0.51 }, // slot 1 — middle
            { lx: 0.72, cy: 0.80 }, // slot 2 — bottom (just entered)
          ];
          return slotDef.map((d) => ({ x: d.lx * maxX, y: d.cy * h - cardH / 2 }));
        };

        let slots = computeSlots();

        // Off-stage anchors: below the bottom slot (enter) and above the top slot
        // (exit, sliding up behind the title).
        const enterY = () => stage.clientHeight + 60;
        const exitY = () => -((cards[0]?.offsetHeight ?? 230) + 120);

        // Place a card at a given slot index (0..2), or off-stage (-1 below entry,
        // 3 above exit). Used by gsap.set/tween via x/y/rotate/opacity.
        const slotState = (idx: number) => {
          if (idx <= -1) return { x: slots[2].x + 40, y: enterY(), rotate: SLOT_TILT[2], opacity: 0 };
          if (idx >= 3) return { x: slots[0].x - 30, y: exitY(), rotate: SLOT_TILT[0], opacity: 0 };
          return { x: slots[idx].x, y: slots[idx].y, rotate: SLOT_TILT[idx], opacity: 1 };
        };

        if (reduce) {
          // Final-ish static view: show the first 3 in their slots, hide step 4.
          cards.forEach((c, i) => gsap.set(c, slotState(i < 3 ? i : -1)));
          return;
        }

        // Each card walks: below(-1) → slot2 → slot1 → slot0 → above(3).
        // Stagger card starts so only ~3 are in slots at once (FIFO conveyor).
        cards.forEach((c) => gsap.set(c, slotState(-1)));

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current!,
            start: "top top",
            end: "+=3600",
            pin: ".cv-pin",
            pinType: "transform",
            scrub: 1,
            invalidateOnRefresh: true,
            onRefreshInit: () => { slots = computeSlots(); },
            onRefresh: () => { slots = computeSlots(); },
          },
        });

        // Title reveal at the very start.
        gsap.set(".cv-line", { yPercent: 110, opacity: 0 });
        gsap.set(".cv-sub", { y: 22, opacity: 0 });
        tl.to(".cv-sub", { y: 0, opacity: 1, ease: "power3.out", duration: 0.1 }, 0);
        tl.to(".cv-line", { yPercent: 0, opacity: 1, ease: "power4.out", duration: 0.16, stagger: 0.05 }, 0.03);

        // Conveyor: define the per-card path. The master spans 0..1; we give each
        // card a window, offset by STEP so they cascade through the slots.
        const n = cards.length;        // 4
        const HOP = 0.26;              // duration of one slot→slot move
        const STEP = HOP;              // one card enters as the queue advances one slot
        const START = 0.06;            // first card starts right after the title

        cards.forEach((c, i) => {
          const t0 = START + i * STEP;
          tl.to(c, { ...slotState(2), duration: HOP, ease: "back.out(1.4)" }, t0);              // enter → slot2
          tl.to(c, { ...slotState(1), duration: HOP, ease: "power2.inOut" }, t0 + STEP);        // slot2 → slot1
          tl.to(c, { ...slotState(0), duration: HOP, ease: "power2.inOut" }, t0 + STEP * 2);    // slot1 → slot0
          tl.to(c, { ...slotState(3), duration: HOP, ease: "power3.in" }, t0 + STEP * 3);       // slot0 → exit (behind title)
        });
        void n;
      });

      if (typeof window !== "undefined" && document.readyState !== "complete") {
        window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
      }
    },
    { scope: root },
  );

  return (
    <section id="how-it-works" ref={root} style={{ background: "linear-gradient(180deg, #f3f6ff 0%, #e9eefc 100%)", scrollMarginTop: 90 }}>
      <div
        className="cv-pin"
        style={{ position: "relative", display: "flex", minHeight: "100vh", flexDirection: "column", justifyContent: "center", padding: "clamp(64px, 8vw, 80px) 0", overflow: "hidden" }}
      >
        <div style={{ position: "relative", width: "100%", maxWidth: 1180, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>
          {/* Header — TOP of everything (cards pass behind it on exit). */}
          <div
            className="cv-head"
            style={{ position: "relative", zIndex: 50, marginBottom: 12, maxWidth: 640, pointerEvents: "none" }}
          >
            <p className="cv-sub" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: 13, fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--color-primary)", marginBottom: 22 }}>
              How it works
            </p>
            <h2 style={{ fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: "clamp(34px, 5.5vw, 60px)", lineHeight: 1.04, letterSpacing: "-0.02em", color: "var(--color-navy)", margin: 0 }}>
              <span style={{ display: "block", overflow: "hidden" }}>
                <span className="cv-line" style={{ display: "block" }}>How to join Adults</span>
              </span>
              <span style={{ display: "block", overflow: "hidden" }}>
                <span className="cv-line" style={{ display: "block" }}>
                  <span style={{ color: "var(--color-primary)" }}>Speaking Club</span>
                </span>
              </span>
            </h2>
          </div>

          {/* Cards stage. Desktop: a tall relative box holding the absolutely
              positioned conveyor cards (z below the title). Mobile: stacked. */}
          <div className="cv-cards" ref={stageRef} style={{ position: "relative", zIndex: 10 }}>
            {STEPS.map((s) => (
              <Card key={s.num} s={s} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          /* No pin/center on mobile — natural flow, no dead space. */
          .cv-pin { min-height: 0 !important; justify-content: flex-start !important; }
          .cv-cards { display: flex; flex-direction: column; gap: 20px; height: auto !important; }
          .cv-card { position: relative !important; left: auto !important; top: auto !important; width: 100% !important; transform: none; }
        }
        @media (min-width: 768px) {
          .cv-cards { height: 52rem; }
        }
      `}</style>
    </section>
  );
}
