"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { LuChevronDown, LuArrowRight } from "react-icons/lu";

/**
 * Reusable glassmorphic nav dropdown. Two layouts:
 *  - "list"     → icon + title + subtitle rows (Courses, Resources)
 *  - "language" → compact code + native-name rows, hairline divided (EN)
 *
 * Opens on hover with a close delay so the pointer can cross into the panel.
 * Panel is portaled to document.body. The frost layer never gets opacity or
 * transform — Chrome skips backdrop-filter on nodes that carry those.
 */
export type ListItem = {
  icon?: ComponentType<{ size?: number }>;
  title: string;
  sub?: string;
  href?: string;
};
export type LangItem = { code: string; name: string };

type Props =
  | { label: string; variant: "list"; items: ListItem[]; width?: number; compactRight?: boolean; theme?: "dark" | "light" }
  | { label: string; variant: "language"; items: LangItem[]; width?: number; compactRight?: boolean; theme?: "dark" | "light" };

type PanelPos = { top: number; left: number };

export function NavDropdown(props: Props) {
  const { label, variant, width, compactRight } = props;
  const theme = props.theme ?? "dark";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState<PanelPos | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  const w = width ?? (variant === "language" ? 230 : 440);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("dd") === label) {
      setOpen(true);
    }
  }, [label]);

  const placePanel = () => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const top = r.bottom + 16;
    const left = compactRight ? r.right - w : r.left + r.width / 2 - w / 2;
    setPos({
      top,
      left: Math.min(Math.max(8, left), window.innerWidth - w - 8),
    });
  };

  useLayoutEffect(() => {
    if (!open) return;
    placePanel();
    const onReposition = () => placePanel();
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open, w, compactRight]);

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

  const show = open && pos !== null;

  const panel = (
    <div
      role="menu"
      aria-hidden={!show}
      data-variant={variant}
      data-theme={theme}
      className={`bw-nav-panel${show ? " is-open" : ""}`}
      style={{
        top: pos?.top ?? 0,
        left: pos?.left ?? 0,
        width: w,
      }}
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      {/* Frost only — no opacity/transform on this node (Chrome backdrop-filter). */}
      <div className="bw-nav-frost" aria-hidden />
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
              const rowStyle = { transitionDelay: show ? `${0.06 + i * 0.05}s` : "0s" };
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
                  type="button"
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
                  type="button"
                  className="bw-row bw-row--lang"
                  role="menuitem"
                  style={{ transitionDelay: show ? `${0.06 + i * 0.05}s` : "0s" }}
                >
                  <span className="bw-lang-code">{l.code}</span>
                  <span className="bw-lang-name">{l.name}</span>
                </button>
              </div>
            ))}
      </div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className="bw-nav-dropdown"
      data-variant={variant}
      data-theme={theme}
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <button type="button" className="bw-nav" aria-expanded={open} aria-haspopup="menu">
        {label}
        <LuChevronDown
          size={15}
          className={`bw-nav-chevron${open ? " is-open" : ""}`}
          aria-hidden
        />
      </button>

      {mounted ? createPortal(panel, document.body) : null}
    </div>
  );
}
