import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { BUILT_PAGE_GROUPS } from "@/lib/built-pages";

export const metadata: Metadata = {
  title: "Built pages | Bridgeway",
  description: "Shareable index of built pages in the design lab.",
  robots: { index: false, follow: false },
};

export default function DraftsIndexPage() {
  return (
    <main className="min-h-svh bg-[linear-gradient(180deg,#f3f6ff_0%,#eef1f8_100%)] py-[clamp(48px,8vw,88px)] text-[var(--color-navy)]">
      <PageRail>
        <header className="mb-[clamp(36px,5vw,52px)] max-w-[640px]">
          <p className="mb-3 font-[family-name:var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">
            Design lab
          </p>
          <h1 className="m-0 font-[family-name:var(--font-gotham)] text-[clamp(32px,5vw,52px)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0a0f4c]">
            Built pages
          </h1>
          <p className="mt-4 m-0 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.62] text-[var(--color-text-muted)]">
            Share this link to browse every page that is built so far. The site
            homepage still redirects to Adults Speaking Club until a real homepage
            ships.
          </p>
        </header>

        <div className="flex flex-col gap-[clamp(28px,4vw,40px)]">
          {BUILT_PAGE_GROUPS.map((group) => (
            <section key={group.label}>
              <h2 className="mb-3 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748b]">
                {group.label}
              </h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {group.pages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="group flex items-start justify-between gap-4 rounded-[20px] border border-[rgba(10,15,76,0.08)] bg-white/85 px-5 py-4 shadow-[0_12px_32px_-20px_rgba(30,64,175,0.16)] backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#2563eb]/22 hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.22)]"
                    >
                      <span className="min-w-0">
                        <span className="block font-[family-name:var(--font-gotham)] text-[clamp(17px,1.7vw,19px)] font-bold tracking-[-0.01em] text-[#1e3a8a]">
                          {page.title}
                        </span>
                        <span className="mt-1 block font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[var(--color-text-muted)]">
                          {page.description}
                        </span>
                        <span className="mt-2 block font-[family-name:var(--font-inter)] text-[12px] font-medium text-[#2563eb]/80">
                          {page.href}
                        </span>
                      </span>
                      <LuArrowUpRight
                        className="mt-1 size-5 shrink-0 text-[#2563eb] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </PageRail>
    </main>
  );
}
