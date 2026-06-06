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
import { LuMail, LuArrowRight, LuShieldCheck, LuChevronDown } from "react-icons/lu";

const COURSE_LINKS = [
  { label: "For your kids", href: "#" },
  { label: "For Adults", href: "#" },
  { label: "For Teens", href: "#" },
] as const;

const RESOURCE_LINKS = [
  { label: "Blog", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Contact", href: "#" },
] as const;

const BRIDGEWAY_LINKS = [{ label: "Why us?", href: "#" }] as const;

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
  { label: "WhatsApp Business", href: "#", Icon: FaWhatsapp },
] as const;

function FooterLinkList({
  links,
}: {
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <ul className="space-y-3 pb-1 md:space-y-3.5 md:pb-0">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="group inline-flex min-h-[44px] items-center gap-2.5 font-[var(--font-inter),sans-serif] text-[15px] text-[rgba(217,228,252,0.88)] transition-colors duration-200 active:text-white md:min-h-0 md:text-[14px] md:hover:text-white"
          >
            <LuArrowRight
              className="size-3.5 shrink-0 text-[rgba(160,178,255,0.75)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
              aria-hidden
            />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <>
      <details className="group border-b border-[rgba(217,228,252,0.1)] md:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
          <span className="font-[var(--font-gotham),sans-serif] text-[16px] font-bold tracking-[-0.01em] text-white">
            {title}
          </span>
          <LuChevronDown
            className="size-5 text-[rgba(197,200,236,0.65)] transition-transform duration-300 group-open:rotate-180"
            aria-hidden
          />
        </summary>
        <div className="pb-4">
          <FooterLinkList links={links} />
        </div>
      </details>

      <div className="hidden md:block">
        <div className="mb-5 h-px w-full bg-[rgba(37,99,235,0.55)]" />
        <h3 className="m-0 font-[var(--font-gotham),sans-serif] text-[15px] font-bold tracking-[-0.01em] text-white">
          {title}
        </h3>
        <div className="mt-5">
          <FooterLinkList links={links} />
        </div>
      </div>
    </>
  );
}

function IconRow({
  label,
  items,
}: {
  label: string;
  items: ReadonlyArray<{ label: string; href: string; Icon: ComponentType<{ className?: string }> }>;
}) {
  return (
    <div className="mt-6 md:mt-8">
      <p className="m-0 font-[var(--font-inter),sans-serif] text-[11px] font-medium uppercase tracking-[0.16em] text-[rgba(197,200,236,0.72)]">
        {label}
      </p>
      <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-2.5 sm:flex sm:flex-wrap">
        {items.map((item, i) => (
          <Link
            key={`${item.label}-${i}`}
            href={item.href}
            aria-label={item.label}
            className="grid size-11 place-content-center rounded-full border border-[rgba(217,228,252,0.22)] bg-[rgba(255,255,255,0.04)] text-[rgba(217,228,252,0.92)] transition-[background,border-color,transform] duration-200 active:scale-[0.97] active:bg-[rgba(255,255,255,0.1)] md:size-10 md:hover:scale-[1.04] md:hover:border-[rgba(217,228,252,0.42)] md:hover:bg-[rgba(255,255,255,0.1)] md:hover:text-white"
          >
            <item.Icon className="size-[15px]" aria-hidden />
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Bridgeway site footer — contact, nav columns, social, oversized wordmark,
 * legal bar. Mobile: accordions, touch targets, stacked bottom bar.
 */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#0a0f4c_0%,#0d1a6e_42%,#1a3fd6_100%)] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(90% 60% at 50% 100%, rgba(37,99,235,0.35) 0%, rgba(37,99,235,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-[clamp(16px,4vw,48px)] pt-[clamp(40px,8vw,88px)]">
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(260px,340px)_1fr] lg:gap-16">
          {/* Contact + social */}
          <div className="order-1">
            <Link
              href="mailto:hello@bridgeway.md"
              className="group flex min-h-[72px] items-center gap-4 rounded-[18px] border border-[rgba(217,228,252,0.14)] bg-[rgba(0,5,62,0.42)] px-4 py-4 backdrop-blur-[8px] transition-[border-color,background] duration-200 active:bg-[rgba(0,5,62,0.55)] md:rounded-[20px] md:px-5 md:hover:border-[rgba(217,228,252,0.28)] md:hover:bg-[rgba(0,5,62,0.55)]"
            >
              <span className="grid size-11 shrink-0 place-content-center rounded-[13px] bg-[var(--color-primary)] text-white shadow-[0_10px_28px_-8px_rgba(37,99,235,0.65)] md:size-12 md:rounded-[14px]">
                <LuMail className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block font-[var(--font-inter),sans-serif] text-[12px] text-[rgba(197,200,236,0.72)]">
                  Contact Us
                </span>
                <span className="mt-0.5 block truncate font-[var(--font-gotham),sans-serif] text-[clamp(15px,4vw,18px)] font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#d9e4fc]">
                  hello@bridgeway.md
                </span>
              </span>
            </Link>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-0">
              <IconRow label="Follow us" items={SOCIAL_LINKS} />
              <IconRow label="Message us" items={MESSAGE_LINKS} />
            </div>
          </div>

          {/* Nav columns — accordions on mobile */}
          <div className="order-2 lg:order-none">
            <div className="md:grid md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              <FooterLinkColumn title="English Courses" links={COURSE_LINKS} />
              <FooterLinkColumn title="Resources" links={RESOURCE_LINKS} />
              <FooterLinkColumn title="Bridgeway" links={BRIDGEWAY_LINKS} />
            </div>
          </div>
        </div>

        {/* Wordmark — bleed slightly on mobile for drama */}
        <div className="pointer-events-none -mx-[clamp(8px,2vw,0px)] mt-[clamp(32px,6vw,72px)] select-none md:mx-0">
          <Image
            src="/logo-dark.svg"
            alt=""
            width={1280}
            height={305}
            className="h-auto w-[108%] max-w-none opacity-[0.98] md:w-full"
            aria-hidden
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative mt-[clamp(20px,4vw,40px)] border-t border-[rgba(217,228,252,0.12)]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-[clamp(16px,4vw,48px)] py-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="order-2 flex items-center justify-center gap-2.5 md:order-none md:justify-start">
            <span className="grid size-9 shrink-0 place-content-center rounded-full bg-[rgba(34,197,94,0.14)] text-[#4ade80] md:size-8">
              <LuShieldCheck className="size-4" aria-hidden />
            </span>
            <span>
              <span className="block font-[var(--font-gotham),sans-serif] text-[13px] font-bold text-white">
                100% Secure Payment
              </span>
              <span className="block font-[var(--font-inter),sans-serif] text-[11px] text-[rgba(197,200,236,0.62)]">
                SSL Encrypted
              </span>
            </span>
          </div>

          <nav aria-label="Legal" className="order-1 md:order-none">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:justify-center md:justify-start">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center font-[var(--font-inter),sans-serif] text-[13px] text-[rgba(197,200,236,0.72)] transition-colors active:text-white md:min-h-0 md:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="order-3 m-0 text-center font-[var(--font-inter),sans-serif] text-[12px] leading-relaxed text-[rgba(197,200,236,0.62)] sm:text-[13px] md:order-none md:text-left">
            © 2025 Bridgeway. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
