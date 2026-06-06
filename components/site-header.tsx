"use client";

import { PiBabyBold, PiBriefcaseBold, PiBackpackBold } from "react-icons/pi";
import { LuMail, LuNewspaper, LuCircleHelp } from "react-icons/lu";
import { Logo } from "./ui/logo";
import { NavDropdown, type ListItem, type LangItem } from "./nav-dropdown";

/**
 * Bridgeway site header — wordmark left, nav center, Login / language pill right.
 * Floating translucent navy bar over the dark hero. Three glass dropdowns:
 * Courses, Resources, and the language switcher. Drafts only — links inert.
 */
const COURSES: ListItem[] = [
  { icon: PiBabyBold, title: "For your kids", sub: "Fun and engaging English for kids" },
  { icon: PiBriefcaseBold, title: "For adults", sub: "Improve your English for work and everyday life" },
  { icon: PiBackpackBold, title: "For teens", sub: "Modern English for school and beyond" },
];

const RESOURCES: ListItem[] = [
  { icon: LuMail, title: "Contact", sub: "Get in touch with us" },
  { icon: LuNewspaper, title: "Blog", sub: "Articles designed to help you grow" },
  { icon: LuCircleHelp, title: "FAQs", sub: "Quick answers to common questions" },
];

const LANGS: LangItem[] = [
  { code: "RO", name: "Română" },
  { code: "RU", name: "Русский" },
];

export function SiteHeader() {
  return (
    <header
      style={{
        position: "relative",
        zIndex: 5,
        margin: "28px 28px 0",
        padding: "0 28px",
        height: 74,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background:
          "linear-gradient(180deg, rgba(13,22,90,0.72) 0%, rgba(10,15,76,0.55) 100%)",
        border: "1px solid rgba(197,200,236,0.16)",
        borderRadius: 26,
        backdropFilter: "blur(10px)",
      }}
    >
      <Logo />

      {/* nav */}
      <nav style={{ display: "flex", alignItems: "center", gap: 38 }}>
        <NavDropdown label="English Courses" variant="list" items={COURSES} />
        <PlainNav label="Why us?" />
        <NavDropdown label="Resources" variant="list" items={RESOURCES} width={420} />
        <PlainNav label="Test your level" />
      </nav>

      {/* Login | language segmented pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          border: "1px solid rgba(197,200,236,0.28)",
          borderRadius: 12,
          background: "rgba(217,228,252,0.05)",
        }}
      >
        <button
          className="bw-login"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: 15.5,
            color: "#ffffff",
            padding: "10px 20px",
            borderRadius: "12px 0 0 12px",
            transition: "background 0.2s",
          }}
        >
          Login
        </button>
        <span
          style={{
            width: 1,
            alignSelf: "stretch",
            background: "rgba(197,200,236,0.28)",
          }}
        />
        <div style={{ padding: "0 14px" }}>
          <NavDropdown label="EN" variant="language" items={LANGS} compactRight />
        </div>
      </div>

      <style>{`
        .bw-nav:hover { color: #ffffff; }
        .bw-login:hover { background: rgba(217,228,252,0.1); }
      `}</style>
    </header>
  );
}

function PlainNav({ label }: { label: string }) {
  return (
    <button
      className="bw-nav"
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: 15.5,
        fontWeight: 400,
        color: "#dfe4ff",
        padding: 0,
        transition: "color 0.2s",
      }}
    >
      {label}
    </button>
  );
}
