"use client";

import { LuArrowRight } from "react-icons/lu";

/**
 * Brand button. Two variants: primary (royal-blue fill) and ghost (outlined).
 *
 * Hover effect ported from /var/www/wiammahmoudy `.btn-pill` ("Scopri di più"
 * style): a colored wipe slides UP from the bottom (::before, translateY 101%→0)
 * behind the label, plus a -3px lift, soft shadow, and a +5px arrow nudge. The
 * label colour flips as the wipe lands. Mapped onto Bridgeway's palette here
 * (wiam's terre/sable → our navy/periwinkle). Pure CSS → WP-replicable verbatim.
 *
 * Optional `dark` for use on navy bands.
 */
export function Button({
  children,
  variant = "primary",
  arrow = true,
  dark = false,
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  arrow?: boolean;
  dark?: boolean;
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
    fontSize: 15,
    fontWeight: 500,
    letterSpacing: "0.01em",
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

        /* primary: royal blue → deep navy wipe, label stays white */
        .bw-btn[data-variant="primary"]::before {
          background: var(--color-navy-deep);
        }
        .bw-btn[data-variant="primary"]:hover {
          box-shadow: 0 18px 34px -14px rgba(0, 5, 62, 0.6);
        }

        /* ghost (light bands): periwinkle wipe, label flips to navy */
        .bw-btn[data-variant="ghost"][data-dark="0"]::before {
          background: var(--color-blue-soft);
        }
        .bw-btn[data-variant="ghost"][data-dark="0"]:hover {
          box-shadow: 0 16px 30px -16px rgba(10, 15, 76, 0.4);
        }

        /* ghost (dark hero): light periwinkle wipe, label flips to navy */
        .bw-btn[data-variant="ghost"][data-dark="1"]::before {
          background: var(--color-blue-soft);
        }
        .bw-btn[data-variant="ghost"][data-dark="1"]:hover {
          color: var(--color-navy);
          border-color: var(--color-blue-soft);
          box-shadow: 0 16px 30px -16px rgba(0, 0, 0, 0.45);
        }
      `}</style>
    </button>
  );
}
