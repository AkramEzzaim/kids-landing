"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { LuChevronDown, LuArrowRight } from "react-icons/lu";

/**
 * Reusable glassmorphic nav dropdown. Two layouts:
 *  - "list"     → icon + title + subtitle rows (Courses, Resources)
 *  - "language" → compact code + native-name rows, hairline divided (EN)
 *
 * Opens on hover with a close delay so the pointer can cross into the panel.
 * CSS-driven open/close — no GSAP, so React state never fights inline styles.
 */
export type ListItem = {
  icon?: ComponentType<{ size?: number }>;
  title: string;
  sub?: string;
  href?: string;
};
export type LangItem = { code: string; name: string };

type Props =
  | { label: string; variant: "list"; items: ListItem[]; width?: number; compactRight?: boolean }
  | { label: string; variant: "language"; items: LangItem[]; width?: number; compactRight?: boolean };

export function NavDropdown(props: Props) {
  const { label, variant, width, compactRight } = props;
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("dd") === label) {
      setOpen(true);
    }
  }, [label]);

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
      className="bw-nav-dropdown"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <button
        type="button"
        className="bw-nav"
        aria-expanded={open}
      >
        {label}
        <LuChevronDown
          size={15}
          className={`bw-nav-chevron ${open ? "is-open" : ""}`}
          aria-hidden
        />
      </button>

      <div
        role="menu"
        aria-hidden={!open}
        className={`bw-nav-panel ${open ? "is-open" : ""}`}
        style={{
          ...(compactRight ? { right: 0 } : { left: "50%", marginLeft: -(w / 2) }),
          width: w,
        }}
      >
        <span className="bw-nav-notch" data-align={compactRight ? "right" : "center"} />

        <div className="bw-glass">
          {variant === "list"
            ? props.items.map((c, i) => {
                const Icon = c.icon;
                const row = (
                  <>
                    {Icon && (
                      <span className="bw-row-ico">
                        <Icon size={21} />
                      </span>
                    )}
                    <span className="bw-row-copy">
                      <span className="bw-row-title">{c.title}</span>
                      {c.sub && <span className="bw-row-sub">{c.sub}</span>}
                    </span>
                    <LuArrowRight className="bw-row-arrow" size={18} />
                  </>
                );
                const rowClass = "bw-row";
                const rowStyle = { transitionDelay: open ? `${0.06 + i * 0.05}s` : "0s" };
                return c.href ? (
                  <Link
                    key={c.title}
                    href={c.href}
                    className={rowClass}
                    role="menuitem"
                    style={rowStyle}
                  >
                    {row}
                  </Link>
                ) : (
                  <button
                    key={c.title}
                    className={rowClass}
                    role="menuitem"
                    style={rowStyle}
                  >
                    {row}
                  </button>
                );
              })
            : props.items.map((l, i) => (
                <div key={l.code}>
                  {i > 0 && <span className="bw-lang-divider" />}
                  <button
                    className="bw-row bw-row--lang"
                    role="menuitem"
                    style={{ transitionDelay: open ? `${0.06 + i * 0.05}s` : "0s" }}
                  >
                    <span className="bw-lang-code">{l.code}</span>
                    <span className="bw-lang-name">{l.name}</span>
                  </button>
                </div>
              ))}
        </div>
      </div>

      <style>{`
        .bw-nav-dropdown {
          position: relative;
        }
        .bw-nav-dropdown::after {
          content: "";
          position: absolute;
          left: -16px;
          right: -16px;
          top: 100%;
          height: 22px;
          display: none;
        }
        .bw-nav-dropdown:has(.bw-nav-panel.is-open)::after {
          display: block;
        }

        .bw-nav {
          display: inline-flex;
          align-items: center;
          gap: ${variant === "language" ? "5px" : "6px"};
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-inter), sans-serif;
          font-size: 15.5px;
          font-weight: 400;
          color: ${open || variant === "language" ? "#ffffff" : "#dfe4ff"};
          padding: 0;
          transition: color 0.2s;
        }
        .bw-nav:hover { color: #ffffff; }

        .bw-nav-chevron {
          opacity: 0.85;
          margin-top: 1px;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .bw-nav-chevron.is-open {
          transform: rotate(180deg);
        }

        .bw-nav-panel {
          position: absolute;
          top: calc(100% + 16px);
          z-index: 100;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translateY(-10px) scale(0.98);
          transition:
            opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            visibility 0.35s;
        }
        .bw-nav-panel.is-open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translateY(0) scale(1);
        }

        .bw-nav-notch {
          position: absolute;
          top: -5px;
          width: 12px;
          height: 12px;
          transform: rotate(45deg);
          background: rgba(30, 42, 110, 0.82);
          backdrop-filter: blur(28px) saturate(160%);
          -webkit-backdrop-filter: blur(28px) saturate(160%);
          border-left: 1px solid rgba(200, 212, 255, 0.55);
          border-top: 1px solid rgba(200, 212, 255, 0.55);
          border-radius: 2px;
        }
        .bw-nav-notch[data-align="center"] {
          left: 50%;
          margin-left: -6px;
        }
        .bw-nav-notch[data-align="right"] {
          right: 24px;
        }

        .bw-glass {
          position: relative;
          padding: ${variant === "language" ? "10px" : "12px"};
          border-radius: 20px;
          background: linear-gradient(165deg, rgba(30, 42, 110, 0.78) 0%, rgba(16, 24, 78, 0.72) 100%);
          border: 1px solid rgba(200, 212, 255, 0.5);
          box-shadow:
            0 28px 50px rgba(0, 0, 0, 0.55),
            inset 0 1px 0 rgba(255, 255, 255, 0.22);
          backdrop-filter: blur(28px) saturate(160%);
          -webkit-backdrop-filter: blur(28px) saturate(160%);
          overflow: hidden;
        }

        .bw-row {
          display: flex;
          align-items: center;
          gap: 15px;
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          cursor: pointer;
          border-radius: 14px;
          padding: 13px 14px;
          transition: background 0.2s, opacity 0.3s, transform 0.3s;
          opacity: 0;
          transform: translateY(8px);
        }
        .bw-nav-panel.is-open .bw-row {
          opacity: 1;
          transform: translateY(0);
        }
        .bw-row:hover { background: rgba(150, 166, 235, 0.18); }
        .bw-row:hover .bw-row-ico {
          background: var(--color-primary);
          border-color: var(--color-primary);
          transform: scale(1.04);
        }
        .bw-row:hover .bw-row-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .bw-row-ico {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(150, 166, 235, 0.16);
          border: 1px solid rgba(150, 166, 235, 0.3);
          color: #ffffff;
          transition: background 0.2s, border-color 0.2s, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .bw-row-copy { flex: 1; min-width: 0; }
        .bw-row-title {
          display: block;
          font-family: var(--font-gotham), sans-serif;
          font-weight: 700;
          font-size: 16.5px;
          color: #ffffff;
          letter-spacing: -0.01em;
        }
        .bw-row-sub {
          display: block;
          font-family: var(--font-inter), sans-serif;
          font-size: 13px;
          line-height: 1.4;
          color: rgba(202, 210, 250, 0.82);
          margin-top: 2px;
        }
        .bw-row-arrow {
          flex-shrink: 0;
          color: #ffffff;
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.2s, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .bw-row--lang {
          display: block;
          border-radius: 12px;
          padding: 11px 14px;
        }
        .bw-lang-code {
          display: block;
          font-family: var(--font-gotham), sans-serif;
          font-weight: 700;
          font-size: 17px;
          color: #ffffff;
          letter-spacing: 0.01em;
        }
        .bw-lang-name {
          display: block;
          font-family: var(--font-inter), sans-serif;
          font-size: 13.5px;
          color: rgba(202, 210, 250, 0.82);
          margin-top: 2px;
        }
        .bw-lang-divider {
          display: block;
          height: 1px;
          margin: 4px 14px;
          background: rgba(150, 166, 235, 0.22);
        }

        @media (prefers-reduced-motion: reduce) {
          .bw-nav-panel,
          .bw-row,
          .bw-nav-chevron {
            transition: none;
          }
          .bw-nav-panel { opacity: 1; visibility: visible; transform: none; }
          .bw-row { opacity: 1; transform: none; }
        }
      `}</style>
    </div>
  );
}
