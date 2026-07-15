import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaVk,
  FaWhatsapp,
  FaTelegram,
  FaXTwitter,
} from "react-icons/fa6";
import { LuMail, LuShieldCheck, LuMessagesSquare } from "react-icons/lu";
import { PAGE_RAIL_CLASS } from "@/components/core/page-rail";

const COURSE_LINKS = [
  { label: "For your kids", href: "#" },
  { label: "For Adults", href: "#" },
  { label: "For Teens", href: "/teens" },
] as const;

const RESOURCE_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "#" },
] as const;

const BRIDGEWAY_LINKS = [{ label: "Why us?", href: "/why-bridgeway" }] as const;

const LEGAL_LINKS = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Cookies", href: "#" },
  { label: "Refund", href: "#" },
] as const;

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "TikTok", href: "#", Icon: FaTiktok },
  { label: "YouTube", href: "#", Icon: FaYoutube },
  { label: "VK", href: "#", Icon: FaVk },
  { label: "X", href: "#", Icon: FaXTwitter },
] as const;

const MESSAGE_LINKS = [
  { label: "WhatsApp", href: "#", Icon: FaWhatsapp },
  { label: "Telegram", href: "#", Icon: FaTelegram },
  { label: "Messages", href: "#", Icon: LuMessagesSquare },
] as const;

function FooterNavLinks({
  links,
}: {
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <ul className="m-0 list-none space-y-3 p-0">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="group inline-flex items-center gap-2 font-[var(--font-inter),sans-serif] text-[14px] text-[rgba(230,235,255,0.88)] transition-colors hover:text-white"
          >
            <span
              className="text-[13px] text-[rgba(180,190,230,0.45)] transition-colors group-hover:text-white"
              aria-hidden
            >
              ›
            </span>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterNavColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <div className="mb-4 h-px w-full bg-[rgba(37,99,235,0.5)]" />
      <h3 className="m-0 font-[var(--font-gotham),sans-serif] text-[15px] font-bold leading-none text-white">
        {title}
      </h3>
      <div className="mt-5">
        <FooterNavLinks links={links} />
      </div>
    </div>
  );
}

function SocialIconRow({
  label,
  items,
}: {
  label: string;
  items: ReadonlyArray<{ label: string; href: string; Icon: ComponentType<{ className?: string }> }>;
}) {
  return (
    <div className="mt-7 sm:mt-8">
      <p className="m-0 font-[var(--font-inter),sans-serif] text-[10px] font-medium uppercase tracking-[0.2em] text-[rgba(180,190,230,0.5)]">
        {label}
      </p>
      <div className="mt-3 flex flex-wrap gap-[9px]">
        {items.map((item, i) => (
          <Link
            key={`${item.label}-${i}`}
            href={item.href}
            aria-label={item.label}
            className="grid size-[36px] place-content-center rounded-full bg-white text-[#0a0f4c] transition-transform duration-200 hover:scale-105"
          >
            <item.Icon className="size-[13px]" aria-hidden />
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Bridgeway footer — pixel-matched to brand reference.
 */
export function SiteFooter() {
  return (
    <footer className="relative flex min-h-[100svh] flex-col justify-end -mx-[clamp(10px,1.5vw,16px)] -mb-[clamp(10px,1.5vw,16px)] overflow-hidden rounded-t-[var(--radius-section)] bg-[#0a0f4c] pb-0 text-white">
      {/* gradient + bottom glow behind wordmark */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "linear-gradient(180deg, #070b3d 0%, #0a0f4c 32%, #0b1150 68%, #0f1a62 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
        aria-hidden
        style={{
          background:
            "radial-gradient(70% 80% at 50% 100%, rgba(37,99,235,0.28) 0%, rgba(37,99,235,0.08) 45%, transparent 75%)",
        }}
      />

      {/* ── 4-column top ── */}
      <div className={`relative ${PAGE_RAIL_CLASS} pt-14 sm:pt-16 lg:pt-[72px]`}>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-12">
          {/* Contact + social */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="mailto:hello@bridgeway.md"
              className="flex max-w-[320px] items-center gap-3.5 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.22)] px-4 py-3.5 backdrop-blur-md transition-colors hover:border-[rgba(255,255,255,0.14)] hover:bg-[rgba(0,0,0,0.3)]"
            >
              <span className="grid size-11 shrink-0 place-content-center rounded-[11px] bg-[#2563eb] text-white">
                <LuMail className="size-[18px]" strokeWidth={2} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-[var(--font-inter),sans-serif] text-[11px] text-[rgba(180,190,230,0.55)]">
                  Contact Us
                </span>
                <span className="mt-1 block font-[var(--font-gotham),sans-serif] text-[15px] font-bold leading-tight text-white">
                  hello@bridgeway.md
                </span>
              </span>
            </Link>

            <SocialIconRow label="Follow us" items={SOCIAL_LINKS} />
            <SocialIconRow label="Message us" items={MESSAGE_LINKS} />
          </div>

          <FooterNavColumn title="English Courses" links={COURSE_LINKS} />
          <FooterNavColumn title="Resources" links={RESOURCE_LINKS} />
          <FooterNavColumn title="Bridgeway" links={BRIDGEWAY_LINKS} />
        </div>
      </div>

      {/* ── Hero wordmark ── */}
      <div className="relative mt-12 w-full sm:mt-16 lg:mt-20">
        <div
          className="relative left-1/2 w-[104vw] max-w-none -translate-x-1/2 sm:w-[102vw] lg:w-screen"
          style={{ marginBottom: "-0.02em" }}
        >
          <Image
            src="/logo-dark.svg"
            alt="Bridgeway"
            width={1600}
            height={380}
            className="block h-auto w-full select-none"
          />
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative border-t border-[rgba(255,255,255,0.07)]">
        <div className={`flex w-full flex-col items-center gap-5 py-6 sm:flex-row sm:justify-between sm:gap-4 ${PAGE_RAIL_CLASS}`}>
          <nav aria-label="Legal" className="order-2 sm:order-1">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-start">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-[var(--font-inter),sans-serif] text-[13px] text-[rgba(180,190,230,0.55)] transition-colors hover:text-[rgba(220,228,255,0.9)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="order-1 flex shrink-0 items-center gap-2 sm:order-2">
            <span className="grid size-[26px] place-content-center rounded-full bg-[rgba(34,197,94,0.12)] text-[#22c55e]">
              <LuShieldCheck className="size-[14px]" strokeWidth={2.5} aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block font-[var(--font-gotham),sans-serif] text-[12px] font-bold text-white">
                100% Secure Payment
              </span>
              <span className="block font-[var(--font-inter),sans-serif] text-[10px] text-[rgba(180,190,230,0.5)]">
                SSL Encrypted
              </span>
            </span>
          </div>

          <p className="order-3 m-0 text-center font-[var(--font-inter),sans-serif] text-[13px] text-[rgba(180,190,230,0.55)] sm:text-right">
            © 2025 Bridgeway. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
