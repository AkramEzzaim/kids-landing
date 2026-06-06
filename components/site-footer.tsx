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
import { LuMail, LuArrowRight, LuShieldCheck } from "react-icons/lu";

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
  { label: "WhatsApp", href: "#", Icon: FaWhatsapp },
] as const;

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <div className="mb-5 h-px w-full bg-[rgba(37,99,235,0.55)]" />
      <h3 className="m-0 font-[var(--font-gotham),sans-serif] text-[15px] font-bold tracking-[-0.01em] text-white">
        {title}
      </h3>
      <ul className="mt-5 space-y-3.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2.5 font-[var(--font-inter),sans-serif] text-[14px] text-[rgba(217,228,252,0.88)] transition-colors duration-200 hover:text-white"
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
    </div>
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
    <div className="mt-8 first:mt-0">
      <p className="m-0 font-[var(--font-inter),sans-serif] text-[11px] font-medium uppercase tracking-[0.16em] text-[rgba(197,200,236,0.72)]">
        {label}
      </p>
      <div className="mt-3.5 flex flex-wrap gap-2.5">
        {items.map((item, i) => (
          <Link
            key={`${item.label}-${i}`}
            href={item.href}
            aria-label={item.label}
            className="grid size-10 place-content-center rounded-full border border-[rgba(217,228,252,0.22)] bg-[rgba(255,255,255,0.04)] text-[rgba(217,228,252,0.92)] transition-[background,border-color,transform] duration-200 hover:scale-[1.04] hover:border-[rgba(217,228,252,0.42)] hover:bg-[rgba(255,255,255,0.1)] hover:text-white"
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
 * legal bar. Matches brand footer reference (navy gradient, glass contact card).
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

      <div className="relative mx-auto max-w-[1280px] px-[clamp(24px,4vw,48px)] pt-[clamp(56px,8vw,88px)]">
        <div className="grid gap-12 lg:grid-cols-[minmax(260px,340px)_1fr] lg:gap-16">
          <div>
            <Link
              href="mailto:hello@bridgeway.md"
              className="group flex items-center gap-4 rounded-[20px] border border-[rgba(217,228,252,0.14)] bg-[rgba(0,5,62,0.42)] px-5 py-4 backdrop-blur-[8px] transition-[border-color,background] duration-200 hover:border-[rgba(217,228,252,0.28)] hover:bg-[rgba(0,5,62,0.55)]"
            >
              <span className="grid size-12 shrink-0 place-content-center rounded-[14px] bg-[var(--color-primary)] text-white shadow-[0_10px_28px_-8px_rgba(37,99,235,0.65)]">
                <LuMail className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block font-[var(--font-inter),sans-serif] text-[12px] text-[rgba(197,200,236,0.72)]">
                  Contact Us
                </span>
                <span className="mt-0.5 block font-[var(--font-gotham),sans-serif] text-[clamp(16px,1.6vw,18px)] font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#d9e4fc]">
                  hello@bridgeway.md
                </span>
              </span>
            </Link>

            <IconRow label="Follow us" items={SOCIAL_LINKS} />
            <IconRow label="Message us" items={MESSAGE_LINKS} />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <FooterLinkColumn title="English Courses" links={COURSE_LINKS} />
            <FooterLinkColumn title="Resources" links={RESOURCE_LINKS} />
            <FooterLinkColumn title="Bridgeway" links={BRIDGEWAY_LINKS} />
          </div>
        </div>

        <div className="pointer-events-none mt-[clamp(40px,6vw,72px)] select-none">
          <Image
            src="/logo-dark.svg"
            alt=""
            width={1280}
            height={305}
            className="h-auto w-full max-w-none opacity-[0.98]"
            aria-hidden
          />
        </div>
      </div>

      <div className="relative mt-[clamp(28px,4vw,40px)] border-t border-[rgba(217,228,252,0.12)]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-5 px-[clamp(24px,4vw,48px)] py-6 text-center md:flex-row md:justify-between md:gap-8 md:text-left">
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:justify-start">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-[var(--font-inter),sans-serif] text-[13px] text-[rgba(197,200,236,0.72)] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-content-center rounded-full bg-[rgba(34,197,94,0.14)] text-[#4ade80]">
              <LuShieldCheck className="size-4" aria-hidden />
            </span>
            <span className="text-left">
              <span className="block font-[var(--font-gotham),sans-serif] text-[13px] font-bold text-white">
                100% Secure Payment
              </span>
              <span className="block font-[var(--font-inter),sans-serif] text-[11px] text-[rgba(197,200,236,0.62)]">
                SSL Encrypted
              </span>
            </span>
          </div>

          <p className="m-0 font-[var(--font-inter),sans-serif] text-[13px] text-[rgba(197,200,236,0.62)]">
            © 2025 Bridgeway. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
