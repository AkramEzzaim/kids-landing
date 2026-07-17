"use client";

import { useEffect, useState, type ComponentType } from "react";
import Link from "next/link";
import { PiBabyBold, PiBriefcaseBold, PiBackpackBold } from "react-icons/pi";
import {
  LuMail,
  LuNewspaper,
  LuCircleHelp,
  LuMenu,
  LuX,
  LuChevronDown,
  LuArrowRight,
} from "react-icons/lu";
import { Logo } from "./logo";
import { NavDropdown, type ListItem, type LangItem } from "./nav-dropdown";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";

const COURSES: ListItem[] = [
  { icon: PiBabyBold, title: "For your kids", sub: "Fun and engaging English for kids" },
  { icon: PiBriefcaseBold, title: "For adults", sub: "Improve your English for work and everyday life" },
  { icon: PiBackpackBold, title: "For teens", sub: "Modern English for school and beyond" },
];

const RESOURCES: ListItem[] = [
  { icon: LuMail, title: "Contact", sub: "Get in touch with us" },
  { icon: LuNewspaper, title: "Blog", sub: "Articles designed to help you grow", href: "/blog" },
  { icon: LuCircleHelp, title: "FAQs", sub: "Quick answers to common questions", href: "/faq" },
];

const LANGS: LangItem[] = [
  { code: "RO", name: "Română" },
  { code: "RU", name: "Русский" },
];

type Theme = "dark" | "light";

const headerShell: Record<Theme, string> = {
  // Floating translucent navy bar over the dark hero (default, all pages).
  dark: "relative z-50 isolate mx-[clamp(12px,3vw,28px)] mt-[clamp(12px,3vw,28px)] flex h-[60px] items-center justify-between gap-3 overflow-visible rounded-[20px] border border-[rgba(197,200,236,0.16)] bg-transparent px-[clamp(14px,3vw,28px)] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[20px] before:bg-[linear-gradient(180deg,rgba(13,22,90,0.82)_0%,rgba(10,15,76,0.68)_100%)] before:backdrop-blur-[12px] before:content-[''] md:h-[74px] md:rounded-[26px] md:before:rounded-[26px]",
  // Soft frosted white pill for the light, playful kids hero.
  light: "relative z-50 isolate mx-[clamp(12px,3vw,28px)] mt-[clamp(12px,3vw,28px)] flex h-[60px] items-center justify-between gap-3 overflow-visible rounded-[24px] border border-[rgba(37,99,235,0.14)] bg-transparent px-[clamp(14px,3vw,28px)] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[24px] before:bg-[linear-gradient(180deg,rgba(255,255,255,0.86)_0%,rgba(233,240,255,0.78)_100%)] before:shadow-[0_18px_44px_-20px_rgba(37,99,235,0.4)] before:backdrop-blur-[12px] before:content-[''] md:h-[74px] md:rounded-[30px] md:before:rounded-[30px]",
};

/**
 * Bridgeway site header — desktop nav + mobile drawer.
 * `dark` (default): floating translucent navy bar over the dark hero.
 * `light`: frosted white pill for the kids hub's light hero.
 */
export function SiteHeader({ theme = "dark" }: { theme?: Theme } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const light = theme === "light";

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const close = () => setMenuOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <>
      <header className={headerShell[theme]}>
        <span className="lg:hidden">
          <Logo height={26} theme={light ? "light" : "dark"} />
        </span>
        <span className="hidden lg:inline">
          <Logo height={30} theme={light ? "light" : "dark"} />
        </span>

        <nav className="hidden items-center gap-8 overflow-visible xl:gap-10 lg:flex" aria-label="Main">
          <NavDropdown label="English Courses" variant="list" items={COURSES} theme={theme} />
          <PlainNav label="Why us?" href="/why-bridgeway" light={light} />
          <NavDropdown label="Resources" variant="list" items={RESOURCES} width={420} theme={theme} />
          <PlainNav label="Test your level" href={LEVEL_TEST_HREF} light={light} />
        </nav>

        <div className="hidden items-center lg:flex">
          <LoginLangPill light={light} />
        </div>

        <button
          type="button"
          className={
            light
              ? "grid size-10 shrink-0 place-content-center rounded-xl border border-[rgba(37,99,235,0.22)] bg-[rgba(37,99,235,0.06)] text-navy transition-colors hover:bg-[rgba(37,99,235,0.12)] lg:hidden"
              : "grid size-10 shrink-0 place-content-center rounded-xl border border-[rgba(197,200,236,0.22)] bg-[rgba(217,228,252,0.06)] text-white transition-colors hover:bg-[rgba(217,228,252,0.12)] lg:hidden"
          }
          aria-expanded={menuOpen}
          aria-controls="site-mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <LuX className="size-5" /> : <LuMenu className="size-5" />}
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={`absolute inset-0 backdrop-blur-[6px] transition-opacity duration-300 ${
            light ? "bg-[rgba(37,99,235,0.28)]" : "bg-[rgba(0,5,62,0.72)]"
          } ${menuOpen ? "opacity-100" : "opacity-0"}`}
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />

        <nav
          id="site-mobile-nav"
          className={`absolute right-0 top-0 flex h-[100dvh] w-[min(100%,360px)] flex-col overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            light
              ? "border-l border-[rgba(37,99,235,0.14)] bg-[linear-gradient(180deg,#ffffff_0%,#eef4ff_100%)] shadow-[-24px_0_60px_rgba(37,99,235,0.18)]"
              : "border-l border-[rgba(197,200,236,0.14)] bg-[linear-gradient(180deg,#0d165a_0%,#0a0f4c_100%)] shadow-[-24px_0_60px_rgba(0,0,0,0.45)]"
          } ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
          aria-label="Mobile"
        >
          <div
            className={`flex items-center justify-between border-b px-5 py-4 ${
              light ? "border-[rgba(37,99,235,0.12)]" : "border-[rgba(197,200,236,0.12)]"
            }`}
          >
            <Logo height={24} theme={light ? "light" : "dark"} />
            <button
              type="button"
              className={`grid size-10 place-content-center rounded-xl border ${
                light
                  ? "border-[rgba(37,99,235,0.22)] text-navy"
                  : "border-[rgba(197,200,236,0.22)] text-white"
              }`}
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <LuX className="size-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-1 px-3 py-4">
            <MobileAccordion title="English Courses" defaultOpen light={light}>
              {COURSES.map((item) => (
                <MobileListLink key={item.title} item={item} light={light} onNavigate={() => setMenuOpen(false)} />
              ))}
            </MobileAccordion>

            <MobilePlainLink label="Why us?" href="/why-bridgeway" light={light} onNavigate={() => setMenuOpen(false)} />

            <MobileAccordion title="Resources" light={light}>
              {RESOURCES.map((item) => (
                <MobileListLink key={item.title} item={item} light={light} onNavigate={() => setMenuOpen(false)} />
              ))}
            </MobileAccordion>

            <MobilePlainLink label="Test your level" href={LEVEL_TEST_HREF} light={light} onNavigate={() => setMenuOpen(false)} />
          </div>

          <div
            className={`mt-auto border-t p-5 ${
              light ? "border-[rgba(37,99,235,0.12)]" : "border-[rgba(197,200,236,0.12)]"
            }`}
          >
            <button
              type="button"
              className="w-full rounded-[14px] bg-primary py-3.5 font-[var(--font-gotham),sans-serif] text-[15px] font-bold text-white transition-opacity hover:opacity-90"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </button>

            <p
              className={`mb-3 mt-5 font-[var(--font-inter),sans-serif] text-[11px] font-medium uppercase tracking-[0.14em] ${
                light ? "text-[rgba(90,95,138,0.72)]" : "text-[rgba(197,200,236,0.62)]"
              }`}
            >
              Language
            </p>
            <div className="grid grid-cols-2 gap-2">
              {LANGS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`rounded-xl border px-3 py-3 text-left transition-colors ${
                    light
                      ? "border-[rgba(37,99,235,0.18)] bg-[rgba(37,99,235,0.04)] hover:border-[rgba(37,99,235,0.32)] hover:bg-[rgba(37,99,235,0.08)]"
                      : "border-[rgba(197,200,236,0.18)] bg-[rgba(217,228,252,0.05)] hover:border-[rgba(197,200,236,0.32)] hover:bg-[rgba(217,228,252,0.1)]"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span
                    className={`block font-[var(--font-gotham),sans-serif] text-[15px] font-bold ${
                      light ? "text-navy" : "text-white"
                    }`}
                  >
                    {lang.code}
                  </span>
                  <span
                    className={`block font-[var(--font-inter),sans-serif] text-[12px] ${
                      light ? "text-[rgba(90,95,138,0.82)]" : "text-[rgba(197,200,236,0.72)]"
                    }`}
                  >
                    {lang.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>

      <style>{`
        .bw-nav:hover { color: #ffffff; }
        .bw-login:hover { background: rgba(217,228,252,0.1); }
        .bw-login-light:hover { background: rgba(37,99,235,0.08); }
      `}</style>
    </>
  );
}

function LoginLangPill({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`flex items-center rounded-xl border ${
        light
          ? "border-[rgba(37,99,235,0.22)] bg-[rgba(37,99,235,0.04)]"
          : "border-[rgba(197,200,236,0.28)] bg-[rgba(217,228,252,0.05)]"
      }`}
    >
      <button
        type="button"
        className={`cursor-pointer rounded-l-xl border-none bg-transparent px-5 py-2.5 font-[var(--font-inter),sans-serif] text-[15px] transition-colors ${
          light ? "bw-login-light text-navy" : "bw-login text-white"
        }`}
      >
        Login
      </button>
      <span
        className={`w-px self-stretch ${light ? "bg-[rgba(37,99,235,0.22)]" : "bg-[rgba(197,200,236,0.28)]"}`}
      />
      <div className="px-3.5">
        <NavDropdown label="EN" variant="language" items={LANGS} theme={light ? "light" : "dark"} compactRight />
      </div>
    </div>
  );
}

function PlainNav({ label, href, light = false }: { label: string; href?: string; light?: boolean }) {
  const className = light
    ? "bw-nav cursor-pointer border-none bg-transparent p-0 font-[var(--font-inter),sans-serif] text-[15px] text-navy transition-colors hover:text-primary"
    : "bw-nav cursor-pointer border-none bg-transparent p-0 font-[var(--font-inter),sans-serif] text-[15px] text-[#dfe4ff] transition-colors hover:text-white";
  if (href) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <button type="button" className={className}>
      {label}
    </button>
  );
}

function MobileAccordion({
  title,
  children,
  defaultOpen = false,
  light = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  light?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`overflow-hidden rounded-[14px] border border-transparent transition-colors ${
        light ? "hover:border-[rgba(37,99,235,0.12)]" : "hover:border-[rgba(197,200,236,0.1)]"
      }`}
    >
      <button
        type="button"
        className="flex w-full items-center justify-between px-3 py-3.5 text-left"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className={`font-[var(--font-inter),sans-serif] text-[16px] ${light ? "text-navy" : "text-white"}`}
        >
          {title}
        </span>
        <LuChevronDown
          className={`size-5 shrink-0 transition-transform duration-300 ${
            light ? "text-[rgba(90,95,138,0.72)]" : "text-[rgba(197,200,236,0.72)]"
          } ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 px-2 pb-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

function MobilePlainLink({
  label,
  href,
  onNavigate,
  light = false,
}: {
  label: string;
  href?: string;
  onNavigate: () => void;
  light?: boolean;
}) {
  const className = `flex w-full items-center justify-between rounded-[14px] px-3 py-3.5 text-left font-[var(--font-inter),sans-serif] text-[16px] transition-colors ${
    light ? "text-navy hover:bg-[rgba(37,99,235,0.06)]" : "text-white hover:bg-[rgba(217,228,252,0.06)]"
  }`;
  const inner = (
    <>
      {label}
      <LuArrowRight
        className={`size-4 ${light ? "text-[rgba(90,95,138,0.55)]" : "text-[rgba(197,200,236,0.55)]"}`}
        aria-hidden
      />
    </>
  );
  if (href) {
    return (
      <Link href={href} className={className} onClick={onNavigate}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" className={className} onClick={onNavigate}>
      {inner}
    </button>
  );
}

function MobileListLink({
  item,
  onNavigate,
  light = false,
}: {
  item: ListItem;
  onNavigate: () => void;
  light?: boolean;
}) {
  const Icon = item.icon as ComponentType<{ size?: number }> | undefined;

  const inner = (
    <>
      {Icon && (
        <span
          className={`grid size-10 shrink-0 place-content-center rounded-[11px] border ${
            light
              ? "border-[rgba(37,99,235,0.22)] bg-[rgba(37,99,235,0.1)] text-primary"
              : "border-[rgba(150,166,235,0.3)] bg-[rgba(150,166,235,0.16)] text-white"
          }`}
        >
          <Icon size={18} />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span
          className={`block font-[var(--font-gotham),sans-serif] text-[14px] font-bold ${
            light ? "text-navy" : "text-white"
          }`}
        >
          {item.title}
        </span>
        {item.sub && (
          <span
            className={`mt-0.5 block font-[var(--font-inter),sans-serif] text-[12px] leading-snug ${
              light ? "text-[rgba(90,95,138,0.85)]" : "text-[rgba(202,210,250,0.78)]"
            }`}
          >
            {item.sub}
          </span>
        )}
      </span>
      <LuArrowRight
        className={`size-4 shrink-0 ${light ? "text-[rgba(37,99,235,0.45)]" : "text-[rgba(197,200,236,0.45)]"}`}
        aria-hidden
      />
    </>
  );

  const className = `flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition-colors ${
    light ? "hover:bg-[rgba(37,99,235,0.07)]" : "hover:bg-[rgba(217,228,252,0.08)]"
  }`;

  if (item.href) {
    return (
      <Link href={item.href} className={className} onClick={onNavigate}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onNavigate}>
      {inner}
    </button>
  );
}
