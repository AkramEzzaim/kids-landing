"use client";

import { LuPlay } from "react-icons/lu";
import { Eyebrow } from "@/components/ui/eyebrow";
import { registerGsap, useScrollReveal } from "@/lib/motion";

registerGsap();

/* ============================================================
   "Our Features" — dark section. A media block + play button on
   the left; a floating tilted frosted Speaking Club card on the
   right with connector lines running out to labeled stat chips.
   Inspired by the user's reference. Recolored to Bridgeway navy +
   royal blue. Stacks on mobile.
   ============================================================ */

const CHIPS = [
  { big: "4", small: "sessions / month", top: "10%" },
  { big: "By level", small: "grouped", top: "37%" },
  { big: "790 MDL", small: "/ month", top: "63%" },
  { big: "Live", small: "real practice", top: "88%" },
];

function Chip({ big, small }: { big: string; small: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 2,
        padding: "10px 18px",
        borderRadius: 12,
        background: "rgba(217,228,252,0.06)",
        border: "1px solid rgba(120,140,255,0.45)",
        backdropFilter: "blur(6px)",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: 15, color: "#ffffff", letterSpacing: "-0.01em" }}>
        {big}
      </span>
      <span style={{ fontSize: 12, color: "#9fb0e8" }}>{small}</span>
    </div>
  );
}

export function ScFeature() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, #0a0f4c 0%, #00053e 100%)",
        color: "#eaeefc",
        padding: "clamp(72px, 10vw, 130px) 0",
      }}
    >
      {/* soft radial glow top-center for depth */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(60% 50% at 60% 20%, rgba(37,99,235,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1180, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>
        <div ref={ref}>
          {/* top: eyebrow + headline (left) · supporting copy (right) */}
          <div
            className="ft-top"
            style={{ display: "grid", gap: 24, alignItems: "end", marginBottom: "clamp(40px, 6vw, 72px)" }}
          >
            <div data-reveal>
              <div style={{ marginBottom: 16 }}>
                <Eyebrow dark>Feature</Eyebrow>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-gotham), sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(34px, 5.5vw, 58px)",
                  lineHeight: 1.04,
                  letterSpacing: "-0.02em",
                  color: "#f3f6ff",
                  margin: 0,
                }}
              >
                More than a casual{" "}
                <span style={{ color: "#7d8fd6" }}>conversation group</span>
              </h2>
            </div>
            <p
              data-reveal
              className="ft-sub"
              style={{ fontSize: 16, lineHeight: 1.6, color: "#aab2e0", maxWidth: 460 }}
            >
              A speaking format with clearer level fit, stronger continuity, and a
              more serious environment than random drop-in conversation spaces.
            </p>
          </div>

          {/* main: media block (left) + floating card with connector chips (right) */}
          <div
            className="ft-main"
            style={{ display: "grid", gap: "clamp(28px, 4vw, 56px)", alignItems: "stretch" }}
          >
            {/* media block + play */}
            <div
              data-reveal
              className="ft-media"
              style={{
                position: "relative",
                minHeight: 360,
                borderRadius: 28,
                background: "linear-gradient(150deg, #b7b3e6 0%, #9c98d8 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <button
                aria-label="Play"
                className="ft-play"
                style={{
                  display: "grid",
                  placeContent: "center",
                  width: 96,
                  height: 96,
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.6)",
                  background: "rgba(255,255,255,0.18)",
                  backdropFilter: "blur(4px)",
                  cursor: "pointer",
                  color: "#fff",
                  transition: "transform 0.25s cubic-bezier(0.16,1,0.3,1), background 0.25s",
                }}
              >
                <LuPlay size={30} fill="#fff" />
              </button>
            </div>

            {/* floating card + connector chips */}
            <div
              data-reveal
              className="ft-stage"
              style={{ position: "relative", minHeight: 420 }}
            >
              {/* the tilted frosted card */}
              <div
                className="ft-card"
                style={{
                  position: "absolute",
                  left: "2%",
                  top: "50%",
                  width: "min(58%, 320px)",
                  aspectRatio: "0.66",
                  transform: "translateY(-50%) rotate(-8deg)",
                  borderRadius: 24,
                  background:
                    "linear-gradient(150deg, rgba(120,140,255,0.22) 0%, rgba(37,99,235,0.32) 55%, rgba(10,15,76,0.5) 100%)",
                  border: "1px solid rgba(160,178,255,0.4)",
                  boxShadow: "0 40px 90px -40px rgba(37,99,235,0.7)",
                  backdropFilter: "blur(10px)",
                  overflow: "hidden",
                }}
              >
                {/* card sheen */}
                <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 30% 0%, rgba(255,255,255,0.18) 0%, transparent 50%)" }} />
                {/* wordmark-ish detail */}
                <div style={{ position: "absolute", left: 22, top: 20, fontFamily: "var(--font-gotham), sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.04em", color: "rgba(255,255,255,0.9)" }}>
                  Speaking Club
                </div>
                <div style={{ position: "absolute", left: 22, bottom: 22, fontFamily: "var(--font-inter), sans-serif", fontSize: 13, letterSpacing: "0.18em", color: "rgba(217,228,252,0.85)" }}>
                  •••• &nbsp;ADULTS
                </div>
              </div>

              {/* connector chips down the right; lines drawn with CSS pseudo via spans */}
              <div className="ft-chips" style={{ position: "absolute", inset: 0 }}>
                {CHIPS.map((c, i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      right: "0%",
                      top: c.top,
                      transform: "translateY(-50%)",
                      display: "flex",
                      alignItems: "center",
                      gap: 0,
                    }}
                  >
                    {/* connector: node dot + dotted line */}
                    <span aria-hidden style={{ width: "clamp(28px, 6vw, 90px)", height: 1, borderTop: "1px dashed rgba(160,178,255,0.55)", display: "inline-block" }} />
                    <span aria-hidden style={{ width: 9, height: 9, borderRadius: 999, background: "#7d8fd6", boxShadow: "0 0 12px 2px rgba(125,143,214,0.6)", margin: "0 10px 0 -1px" }} />
                    <Chip big={c.big} small={c.small} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ft-play:hover { transform: scale(1.06); background: rgba(255,255,255,0.28); }
        .ft-top { grid-template-columns: 1fr; }
        .ft-main { grid-template-columns: 1fr; }
        @media (min-width: 900px) {
          .ft-top { grid-template-columns: 1.4fr 1fr; }
          .ft-main { grid-template-columns: 1fr 1.05fr; }
        }
        @media (max-width: 899px) {
          /* stack: media, then card centered, then chips as a simple list */
          .ft-stage { min-height: 360px; }
          .ft-card { position: relative !important; left: auto !important; top: auto !important; transform: rotate(-6deg) !important; margin: 0 auto 28px; width: min(78%, 300px) !important; }
          .ft-chips { position: static !important; display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
          .ft-chips > div { position: static !important; transform: none !important; justify-content: center; }
          .ft-chips > div > span:first-child, .ft-chips > div > span:nth-child(2) { display: none !important; }
        }
      `}</style>
    </section>
  );
}
