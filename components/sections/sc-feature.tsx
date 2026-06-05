"use client";

import { useRef } from "react";
import { LuPlay } from "react-icons/lu";
import { Eyebrow } from "@/components/ui/eyebrow";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";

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
  const root = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current!;
      const mm = gsap.matchMedia();

      // Cursor-following glow — same technique as HeroDark, but driven off the
      // section's local coords so the light reads as one continuous glow flowing
      // out of the hero and across this (now seamless) dark surface. Tracks the
      // pointer anywhere on the page so it stays in lockstep with the hero glow.
      const rect = scope.getBoundingClientRect();
      // Rest invisible (autoAlpha 0) and centered, so it never paints a static
      // lift at the section's top edge — that resting bloom was the visible seam.
      // It fades in only once the pointer actually moves, like the hero glow.
      gsap.set(glowRef.current, { x: rect.width / 2, y: rect.height * 0.32, autoAlpha: 0 });
      const xTo = gsap.quickTo(glowRef.current, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(glowRef.current, "y", { duration: 0.7, ease: "power3.out" });
      let shown = false;
      const onMove = (e: PointerEvent) => {
        const r = scope.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        if (!shown) {
          shown = true;
          gsap.to(glowRef.current, { autoAlpha: 1, duration: 0.8, ease: "power2.out" });
        }
      };
      window.addEventListener("pointermove", onMove);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1) Scroll-reveal the [data-reveal] blocks (top copy + media + stage).
        const reveal = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll("[data-reveal]"));
        gsap.from(reveal, {
          autoAlpha: 0,
          y: M.dist,
          duration: M.dur,
          stagger: M.stagger,
          ease: M.ease,
          scrollTrigger: { trigger: scope, start: "top 78%", once: true },
        });

        // 2) Wire the connectors in: each chip row's line scales from the card,
        //    the node pops, the chip fades — staggered down the right, after the
        //    card settles. Triggered when the stage enters.
        const rows = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll(".ft-chip-row"));
        const lines = rows.map((r) => r.querySelector<HTMLElement>(".ft-line"));
        const nodes = rows.map((r) => r.querySelector<HTMLElement>(".ft-node"));
        const chips = rows.map((r) => r.querySelector<HTMLElement>(".ft-chip"));

        const wire = gsap.timeline({
          scrollTrigger: { trigger: ".ft-stage", start: "top 88%", once: true },
        });
        wire
          .from(lines, { scaleX: 0, transformOrigin: "left center", duration: 0.5, stagger: 0.12, ease: "power3.out" }, 0.2)
          .from(nodes, { scale: 0, autoAlpha: 0, duration: 0.4, stagger: 0.12, ease: "back.out(2)" }, 0.28)
          .from(chips, { autoAlpha: 0, x: 14, duration: 0.5, stagger: 0.12, ease: "power3.out" }, 0.34);

        // 3) Node glow pulse — continuous, gentle, de-synced.
        nodes.forEach((n, i) => {
          if (!n) return;
          gsap.to(n, {
            boxShadow: "0 0 18px 5px rgba(125,143,214,0.85)",
            scale: 1.18,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.25,
          });
        });

      });

      // 4) Card idle float — desktop only, where the card is absolutely
      //    positioned. We own the transform via GSAP (yPercent -50 + rotation
      //    -8 = the CSS tilt) so the float `y` composes without losing the tilt.
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const card = scope.querySelector<HTMLElement>(".ft-card");
        if (!card) return;
        gsap.set(card, { clearProps: "transform" });
        gsap.set(card, { yPercent: -50, rotation: -8 });
        const float = gsap.to(card, {
          y: "+=14",
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        return () => float.kill();
      });

      return () => {
        window.removeEventListener("pointermove", onMove);
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, #00053e 0%, #00053e 100%)",
        color: "#eaeefc",
        padding: "clamp(72px, 10vw, 130px) 0",
        borderBottomLeftRadius: 48,
        borderBottomRightRadius: 48,
      }}
    >
      {/* soft glow for depth — the radial lift is masked by a top-anchored fade
          so S2's top edge is guaranteed pure #00053e (matching the hero's bottom,
          no seam); the blue only ramps in below ~28% of the section's height. */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(70% 55% at 55% 60%, rgba(37,99,235,0.16) 0%, transparent 68%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 28%)",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 28%)",
          pointerEvents: "none",
        }}
      />

      {/* cursor-following glow — continuous with the hero's (see useGSAP above) */}
      <div ref={glowRef} className="hero-glow" aria-hidden />

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1180, margin: "0 auto", padding: "0 clamp(20px, 5vw, 80px)" }}>
        <div>
          {/* top: eyebrow + GIANT title alone in its row */}
          <div data-reveal style={{ marginBottom: 18 }}>
            <Eyebrow dark>Feature</Eyebrow>
          </div>
          <div style={{ maxWidth: 1100 }}>
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur
              baseRotation={3}
              blurStrength={4}
              size="clamp(48px, 11vw, 120px)"
              color="#f3f6ff"
              textClassName="ft-title-text"
            >
              More than a casual conversation group
            </ScrollReveal>
          </div>

          {/* supporting copy — bottom-right, below the title (scrub word reveal) */}
          <div style={{ display: "flex", justifyContent: "flex-end", margin: "clamp(28px, 4vw, 48px) 0 clamp(48px, 7vw, 84px)" }}>
            <div style={{ maxWidth: 460 }}>
              <ScrollReveal
                baseOpacity={0.1}
                enableBlur
                baseRotation={3}
                blurStrength={4}
                size="16.5px"
                color="#aab2e0"
                textClassName="ft-sub-text"
              >
                A speaking format with clearer level fit, stronger continuity, and a more serious environment than random drop-in conversation spaces.
              </ScrollReveal>
            </div>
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
                  willChange: "transform",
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
                    className="ft-chip-row"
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
                    {/* connector: dotted line + node dot */}
                    <span className="ft-line" aria-hidden style={{ width: "clamp(28px, 6vw, 90px)", height: 1, borderTop: "1px dashed rgba(160,178,255,0.55)", display: "inline-block" }} />
                    <span className="ft-node" aria-hidden style={{ width: 9, height: 9, borderRadius: 999, background: "#7d8fd6", boxShadow: "0 0 12px 2px rgba(125,143,214,0.6)", margin: "0 10px 0 -1px" }} />
                    <span className="ft-chip">
                      <Chip big={c.big} small={c.small} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ft-play:hover { transform: scale(1.06); background: rgba(255,255,255,0.28); }
        .ft-title-text {
          font-family: var(--font-gotham), sans-serif !important;
          font-weight: 700 !important;
          line-height: 0.98 !important;
          letter-spacing: -0.035em;
          text-transform: uppercase;
        }
        .ft-sub-text {
          line-height: 1.6 !important; font-weight: 400 !important;
          text-align: right;
        }
        .ft-main { grid-template-columns: 1fr; }
        @media (min-width: 900px) {
          .ft-main { grid-template-columns: 1fr 1.05fr; }
        }
        @media (max-width: 899px) {
          /* supporting copy reads left on small screens */
          .ft-sub-text { text-align: left !important; }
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
