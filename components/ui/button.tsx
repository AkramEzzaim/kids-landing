"use client";

import { LuArrowRight } from "react-icons/lu";

/**
 * Brand button. Two variants: primary (royal-blue fill) and ghost (outlined).
 *
 * Hover effect ported from /var/www/wiammahmoudy `.btn-pill` ("Scopri di più"
 * style): a colored wipe slides UP from the bottom (::before, translateY 101%→0)
 * behind the label, plus a -3px lift, soft shadow, and a +5px arrow nudge. The
 * label/border brightens as the wipe lands. The MECHANIC is wiam's; the colours
 * are adapted to read well on our DARK hero — primary lights up to a brighter
 * azure (never goes dark), ghost-on-dark fills with a luminous periwinkle glass
 * tint and stays in the dark mood (no jarring flip to a light chip). Pure CSS →
 * WP-replicable verbatim.
 *
 * Optional `dark` for use on navy bands.
 */
export function Button({
  children,
  variant = "primary",
  arrow = true,
  dark = false,
  noLift = false,
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  arrow?: boolean;
  dark?: boolean;
  /** Disable the hover translate (the -3px lift + arrow nudge). */
  noLift?: boolean;
}) {
  const isPrimary = variant === "primary";

  const base: React.CSSProperties = {
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontFamily: "var(--font-inter), sans-serif",
    fontSize: 14,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    padding: "14px 26px",
    borderRadius: 999,
    cursor: "pointer",
    border: "1px solid transparent",
    transition:
      "transform 0.45s cubic-bezier(0.16,1,0.3,1), box-shadow 0.45s cubic-bezier(0.16,1,0.3,1), color 0.3s ease",
    whiteSpace: "nowrap",
  };

  const styles: React.CSSProperties = isPrimary
    ? {
        ...base,
        background: "var(--color-primary)",
        color: "#fff",
        boxShadow: "0 14px 30px -12px rgba(37,99,235,0.5)",
      }
    : {
        ...base,
        background: "transparent",
        color: dark ? "#e8ecff" : "var(--color-navy)",
        borderColor: dark ? "rgba(197,200,236,0.45)" : "var(--color-blue-muted)",
      };

  return (
    <button
      className="bw-btn"
      data-variant={variant}
      data-dark={dark ? "1" : "0"}
      data-nolift={noLift ? "1" : "0"}
      style={styles}
    >
      <span className="bw-btn-label">{children}</span>
      {arrow && (
        <span className="bw-btn-arrow" style={{ display: "inline-flex" }}>
          <LuArrowRight size={17} strokeWidth={2} />
        </span>
      )}
      <style jsx>{`
        /* the wipe: a fill that slides up from the bottom on hover */
        .bw-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          transform: translateY(101%);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .bw-btn:hover::before {
          transform: translateY(0);
        }
        .bw-btn:hover {
          transform: translateY(-3px);
        }
        .bw-btn-arrow {
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .bw-btn:hover .bw-btn-arrow {
          transform: translateX(5px);
        }
        /* noLift: never translate — no button lift, no arrow nudge. */
        .bw-btn[data-nolift="1"]:hover {
          transform: none;
        }
        .bw-btn[data-nolift="1"]:hover .bw-btn-arrow {
          transform: none;
        }

        /* primary: royal blue button that LIGHTS UP on hover — the wipe is a
           brighter azure so it gains energy, never goes dark. Glow deepens. */
        .bw-btn[data-variant="primary"]::before {
          background: linear-gradient(180deg, #4f8bff 0%, #2f6df0 100%);
        }
        .bw-btn[data-variant="primary"]:hover {
          box-shadow: 0 20px 40px -12px rgba(37, 99, 235, 0.62);
        }

        /* ghost (light bands): fills with the soft brand tint, navy text stays */
        .bw-btn[data-variant="ghost"][data-dark="0"]::before {
          background: var(--color-blue-soft);
        }
        .bw-btn[data-variant="ghost"][data-dark="0"]:hover {
          border-color: var(--color-blue-soft);
          box-shadow: 0 16px 30px -16px rgba(10, 15, 76, 0.4);
        }

        /* ghost (dark hero): stays in the dark mood — fills with a luminous
           periwinkle glass tint, border + label brighten to white. No jarring
           flip to a light chip. */
        .bw-btn[data-variant="ghost"][data-dark="1"]::before {
          background: rgba(120, 143, 214, 0.22);
        }
        .bw-btn[data-variant="ghost"][data-dark="1"]:hover {
          color: #ffffff;
          border-color: rgba(217, 228, 252, 0.7);
          box-shadow: 0 16px 32px -16px rgba(0, 0, 0, 0.5);
        }
      `}</style>
    </button>
  );
}
