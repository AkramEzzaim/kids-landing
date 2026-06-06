"use client";

import { useRef, useState, type ComponentType } from "react";
import { LuChevronDown, LuArrowRight } from "react-icons/lu";
import { gsap, useGSAP } from "@/lib/motion";

/**
 * Reusable glassmorphic nav dropdown. Two layouts:
 *  - "list"     → icon + title + subtitle rows (Courses, Resources)
 *  - "language" → compact code + native-name rows, hairline divided (EN)
 *
 * High-contrast frosted glass (clearly readable over the navy hero), GSAP
 * open/close, and obvious per-row hover. Opens on hover-intent with a close
 * delay so the pointer can cross into the panel. Drafts only — items inert.
 */
export type ListItem = {
  icon?: ComponentType<{ size?: number }>;
  title: string;
  sub?: string;
};
export type LangItem = { code: string; name: string };

type Props =
  | { label: string; variant: "list"; items: ListItem[]; width?: number; compactRight?: boolean }
  | { label: string; variant: "language"; items: LangItem[]; width?: number; compactRight?: boolean };

export function NavDropdown(props: Props) {
  const { label, variant, width, compactRight } = props;
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTimer = useRef<number | null>(null);

  // Build the open timeline ONCE (paused). Hover just plays/reverses it — this
  // is reliable (no re-running effects, no frozen from-tweens).
  useGSAP(
    () => {
      const p = panel.current;
      if (!p) return;
      const items = p.querySelectorAll("[data-item]");
      gsap.set(p, { display: "none", autoAlpha: 0, y: -10, scale: 0.98 });
      gsap.set(items, { autoAlpha: 0, y: 10 });

      const tl = gsap
        .timeline({
          paused: true,
          onReverseComplete: () => gsap.set(p, { display: "none" }),
        })
        .set(p, { display: "block" })
        .to(p, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" })
        .to(
          items,
          { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "power2.out" },
          "-=0.25",
        );
      tlRef.current = tl;

      // ?dd=<label> force-opens for static screenshots
      if (new URLSearchParams(window.location.search).get("dd") === label) {
        tl.progress(1).pause();
      }
    },
    { scope: wrap },
  );

  // play / reverse on open change
  useGSAP(
    () => {
      const tl = tlRef.current;
      if (!tl) return;
      if (open) tl.play();
      else tl.reverse();
    },
    { dependencies: [open], scope: wrap },
  );

  const openNow = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  const w = width ?? (variant === "language" ? 230 : 440);

  return (
    <div
      ref={wrap}
      style={{ position: "relative" }}
      onPointerEnter={openNow}
      onPointerLeave={closeSoon}
    >
      <button
        className="bw-nav"
        aria-expanded={open}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: variant === "language" ? 5 : 6,
          background: "none",
          border: "none",
          cursor: "pointer",
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: 15.5,
          fontWeight: 400,
          color: open || variant === "language" ? "#ffffff" : "#dfe4ff",
          padding: 0,
          transition: "color 0.2s",
        }}
      >
        {label}
        <LuChevronDown
          size={15}
          style={{
            opacity: 0.85,
            marginTop: 1,
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      </button>

      {/* GSAP-animated positioning wrapper — NO backdrop-filter and NO `filter`
          here. A `filter` on an ancestor (we used drop-shadow) re-roots the
          backdrop of descendants in Chrome and silently KILLS their
          backdrop-filter blur — that's why the panel looked transparent. The
          drop-shadow now lives as a box-shadow on the glass surface itself. */}
      <div
        ref={panel}
        role="menu"
        style={{
          position: "absolute",
          top: "calc(100% + 16px)",
          ...(compactRight ? { right: 0 } : { left: "50%", marginLeft: -(w / 2) }),
          width: w,
          zIndex: 30,
        }}
      >
        {/* pointer notch */}
        <span
          style={{
            position: "absolute",
            top: -5,
            ...(compactRight ? { right: 24 } : { left: "50%", marginLeft: -6 }),
            width: 12,
            height: 12,
            transform: "rotate(45deg)",
            background: "rgba(30,42,110,0.82)",
            backdropFilter: "blur(28px) saturate(160%)",
            WebkitBackdropFilter: "blur(28px) saturate(160%)",
            borderLeft: "1px solid rgba(200,212,255,0.55)",
            borderTop: "1px solid rgba(200,212,255,0.55)",
            borderRadius: 2,
          }}
        />

        {/* the actual glass surface — frosted: a tinted navy fill opaque enough
            that the headline behind no longer bleeds through, over a strong
            backdrop blur that turns the starfield into soft glass. The big soft
            shadow lifts it off the hero. */}
        <div
          className="bw-glass"
          style={{
            position: "relative",
            padding: variant === "language" ? 10 : 12,
            borderRadius: 20,
            background:
              "linear-gradient(165deg, rgba(30,42,110,0.78) 0%, rgba(16,24,78,0.72) 100%)",
            border: "1px solid rgba(200,212,255,0.5)",
            boxShadow:
              "0 28px 50px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.22)",
            backdropFilter: "blur(28px) saturate(160%)",
            WebkitBackdropFilter: "blur(28px) saturate(160%)",
            overflow: "hidden",
          }}
        >

        {variant === "list"
          ? props.items.map((c) => {
              const Icon = c.icon;
              return (
                <button key={c.title} data-item className="bw-row" role="menuitem" style={rowBase}>
                  {Icon && (
                    <span className="bw-row-ico" style={icoBox}>
                      <Icon size={21} />
                    </span>
                  )}
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={rowTitle}>{c.title}</span>
                    {c.sub && <span style={rowSub}>{c.sub}</span>}
                  </span>
                  <LuArrowRight className="bw-row-arrow" size={18} style={rowArrow} />
                </button>
              );
            })
          : props.items.map((l, i) => (
              <div key={l.code}>
                {i > 0 && <span style={langDivider} />}
                <button data-item className="bw-row" role="menuitem" style={langRow}>
                  <span style={langCode}>{l.code}</span>
                  <span style={langName}>{l.name}</span>
                </button>
              </div>
            ))}

        <style>{`
          .bw-row { position: relative; }
          .bw-row:hover { background: rgba(150,166,235,0.18) !important; }
          .bw-row:hover .bw-row-ico {
            background: var(--color-primary) !important;
            border-color: var(--color-primary) !important;
            transform: scale(1.04);
          }
          .bw-row:hover .bw-row-arrow { opacity: 1 !important; transform: translateX(0) !important; }
        `}</style>
        </div>
      </div>
    </div>
  );
}

/* ── shared styles ── */
const rowBase: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 15,
  width: "100%",
  textAlign: "left",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  borderRadius: 14,
  padding: "13px 14px",
  transition: "background 0.2s",
};
const icoBox: React.CSSProperties = {
  flexShrink: 0,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 44,
  height: 44,
  borderRadius: 12,
  background: "rgba(150,166,235,0.16)",
  border: "1px solid rgba(150,166,235,0.3)",
  color: "#ffffff",
  transition: "background 0.2s, border-color 0.2s, transform 0.2s cubic-bezier(0.16,1,0.3,1)",
};
const rowTitle: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-gotham), sans-serif",
  fontWeight: 700,
  fontSize: 16.5,
  color: "#ffffff",
  letterSpacing: "-0.01em",
};
const rowSub: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: 13,
  lineHeight: 1.4,
  color: "rgba(202,210,250,0.82)",
  marginTop: 2,
};
const rowArrow: React.CSSProperties = {
  flexShrink: 0,
  color: "#ffffff",
  opacity: 0,
  transform: "translateX(-6px)",
  transition: "opacity 0.2s, transform 0.2s cubic-bezier(0.16,1,0.3,1)",
};
const langRow: React.CSSProperties = {
  display: "block",
  width: "100%",
  textAlign: "left",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  borderRadius: 12,
  padding: "11px 14px",
  transition: "background 0.2s",
};
const langCode: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-gotham), sans-serif",
  fontWeight: 700,
  fontSize: 17,
  color: "#ffffff",
  letterSpacing: "0.01em",
};
const langName: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: 13.5,
  color: "rgba(202,210,250,0.82)",
  marginTop: 2,
};
const langDivider: React.CSSProperties = {
  display: "block",
  height: 1,
  margin: "4px 14px",
  background: "rgba(150,166,235,0.22)",
};
