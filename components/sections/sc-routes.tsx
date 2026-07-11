"use client";

import { useEffect, useRef, useState } from "react";
import { LuUser, LuGraduationCap, LuBriefcase, LuBlocks, LuArrowRight } from "react-icons/lu";
import type { IconType } from "react-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageRail } from "@/components/ui/page-rail";
import { HedCursorEntry } from "@/components/patterns/hed-cursor-entry";
import ScrollReveal from "@/components/ui/scroll-reveal";
import Link from "next/link";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import { registerGsap, gsap, useGSAP, M } from "@/lib/motion";

registerGsap();

/* ============================================================
   "English built around who you are" — expandable horizontal accordion.

   Header matches the sc-placement section (eyebrow + two-tone HedCursorEntry
   headline + right-aligned ScrollReveal subtitle). Below it, a row of audience
   "route" panels: collapsed panels show a vertical-text spine, the active one
   expands to rich content (description + two school-relevant widget cards — a
   weekly-rhythm bar chart and an open-level-groups seat list).

   House reveal-safety rule: resting state IS the final visible state. On no-JS /
   reduced-motion / mobile the panels become a plain vertical stack, every one
   fully expanded and readable — never a row of unreadable closed spines.
   ============================================================ */

type WeekBar = { label: string; value: number; peak?: boolean };
type LevelSeat = { level: string; tag: string; seats: string };

type Route = {
  id: string;
  name: string;
  icon: IconType;
  blurb: string;
  // Expanded-panel widgets. Figures are representative sample data for the look.
  week: WeekBar[];
  seats: LevelSeat[];
  tint: string; // collapsed-spine gradient
};

const ROUTES: readonly Route[] = [
  {
    id: "adults",
    name: "Adults",
    icon: LuUser,
    blurb:
      "For adults who need English to stay active: structured groups, clear placement, and a weekly rhythm built around real life.",
    week: [
      { label: "Mon", value: 6 },
      { label: "Tue", value: 4 },
      { label: "Wed", value: 9, peak: true },
      { label: "Thu", value: 7 },
      { label: "Fri", value: 5 },
      { label: "Sat", value: 6 },
      { label: "Sun", value: 5 },
    ],
    seats: [
      { level: "A2", tag: "Elementary", seats: "12 seats" },
      { level: "B1", tag: "Intermediate", seats: "8 seats" },
      { level: "B2+", tag: "Upper-int.", seats: "5 seats" },
    ],
    tint: "linear-gradient(155deg,#e7edff 0%,#cdd9fb 100%)",
  },
  {
    id: "teens",
    name: "Teens",
    icon: LuGraduationCap,
    blurb:
      "Confidence and exam-readiness for teenagers, in groups matched to their level so progress feels steady, not stressful.",
    week: [
      { label: "Mon", value: 5 },
      { label: "Tue", value: 7 },
      { label: "Wed", value: 4 },
      { label: "Thu", value: 8, peak: true },
      { label: "Fri", value: 5 },
      { label: "Sat", value: 7 },
      { label: "Sun", value: 3 },
    ],
    seats: [
      { level: "A1", tag: "Starter", seats: "10 seats" },
      { level: "A2", tag: "Elementary", seats: "9 seats" },
      { level: "B1", tag: "Intermediate", seats: "6 seats" },
    ],
    tint: "linear-gradient(155deg,#e6f3ea 0%,#cfe6d6 100%)",
  },
  {
    id: "business",
    name: "Business",
    icon: LuBriefcase,
    blurb:
      "Practical workplace English for teams and professionals: meetings, email, and presentations, taught around your schedule.",
    week: [
      { label: "Mon", value: 8, peak: true },
      { label: "Tue", value: 5 },
      { label: "Wed", value: 6 },
      { label: "Thu", value: 4 },
      { label: "Fri", value: 7 },
      { label: "Sat", value: 2 },
      { label: "Sun", value: 2 },
    ],
    seats: [
      { level: "B1", tag: "Intermediate", seats: "7 seats" },
      { level: "B2", tag: "Upper-int.", seats: "6 seats" },
      { level: "C1", tag: "Advanced", seats: "4 seats" },
    ],
    tint: "linear-gradient(155deg,#eef1f6 0%,#d7deea 100%)",
  },
  {
    id: "kids",
    name: "Kids",
    icon: LuBlocks,
    blurb:
      "Playful, structured foundations that build real comprehension: small groups where younger learners stay engaged and confident.",
    week: [
      { label: "Mon", value: 4 },
      { label: "Tue", value: 6 },
      { label: "Wed", value: 5 },
      { label: "Thu", value: 7, peak: true },
      { label: "Fri", value: 4 },
      { label: "Sat", value: 6 },
      { label: "Sun", value: 3 },
    ],
    seats: [
      { level: "Pre-A1", tag: "Foundations", seats: "8 seats" },
      { level: "A1", tag: "Starter", seats: "10 seats" },
      { level: "A2", tag: "Elementary", seats: "6 seats" },
    ],
    tint: "linear-gradient(155deg,#f3eee6 0%,#e6dccd 100%)",
  },
] as const;

const PEAK = Math.max(...ROUTES.flatMap((r) => r.week.map((w) => w.value)));

/** Weekly-rhythm bar chart (study sessions across the week). */
function WeekChart({ week }: { week: WeekBar[] }) {
  const peak = week.find((w) => w.peak);
  return (
    <div className="rounded-[20px] border border-[rgba(255,255,255,0.5)] bg-[rgba(255,255,255,0.86)] p-5 shadow-[0_16px_40px_-24px_rgba(10,15,76,0.4)] backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <span className="font-[family-name:var(--font-gotham)] text-[14px] font-bold text-navy">
          Weekly rhythm
        </span>
        <span className="rounded-full bg-[rgba(10,15,76,0.06)] px-2.5 py-1 font-[family-name:var(--font-inter)] text-[11px] font-medium text-[var(--color-text-muted)]">
          Sessions
        </span>
      </div>
      <div className="mt-5 flex h-[120px] items-end justify-between gap-1.5">
        {week.map((bar) => (
          <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div className="relative flex w-full flex-1 items-end">
              {bar.peak && (
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded-md bg-navy px-1.5 py-0.5 font-[family-name:var(--font-gotham)] text-[10px] font-bold text-white">
                  {bar.value}
                </span>
              )}
              <div
                className={`w-full rounded-[6px] ${bar.peak ? "bg-primary" : "bg-[#bcd0a8]"}`}
                style={{ height: `${(bar.value / PEAK) * 100}%` }}
              />
            </div>
            <span className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--color-text-muted)]">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
      {peak && (
        <p className="mt-4 font-[family-name:var(--font-inter)] text-[12px] leading-snug text-[var(--color-text-muted)]">
          Most groups peak around{" "}
          <span className="font-semibold text-navy">{peak.label}</span>.
        </p>
      )}
    </div>
  );
}

/** Open-level-groups seat list. */
function SeatList({ seats }: { seats: LevelSeat[] }) {
  return (
    <div className="rounded-[20px] border border-[rgba(255,255,255,0.5)] bg-[rgba(255,255,255,0.86)] p-5 shadow-[0_16px_40px_-24px_rgba(10,15,76,0.4)] backdrop-blur-sm">
      <span className="font-[family-name:var(--font-gotham)] text-[14px] font-bold text-navy">
        Open level groups
      </span>
      <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
        {seats.map((s) => (
          <li key={s.level} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-3">
              <span className="grid h-9 w-11 shrink-0 place-items-center rounded-[10px] bg-blue-soft font-[family-name:var(--font-gotham)] text-[13px] font-bold text-primary">
                {s.level}
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[13px] text-[var(--color-text-muted)]">
                {s.tag}
              </span>
            </span>
            <span className="font-[family-name:var(--font-gotham)] text-[13px] font-bold text-navy">
              {s.seats}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The rich content shown inside the active (expanded) panel. */
function RouteContent({ route }: { route: Route }) {
  const Icon = route.icon;
  return (
    <div className="flex h-full flex-col gap-6 p-[clamp(24px,3vw,40px)]">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.7)] px-3 py-1.5 font-[family-name:var(--font-inter)] text-[12px] font-bold tracking-[0.08em] text-navy backdrop-blur-sm">
          <Icon size={14} /> {route.name.toUpperCase()}
        </span>
        <h3 className="mt-4 font-[family-name:var(--font-gotham)] text-[clamp(26px,3vw,38px)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
          English for {route.name.toLowerCase()}
        </h3>
        <p className="mt-3 max-w-[460px] font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.6] text-[rgba(10,15,76,0.66)]">
          {route.blurb}
        </p>
      </div>
      <div className="mt-auto grid grid-cols-1 gap-4 min-[640px]:grid-cols-2">
        <WeekChart week={route.week} />
        <SeatList seats={route.seats} />
      </div>
    </div>
  );
}

export function ScRoutes() {
  const rootRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [subtitlePlay, setSubtitlePlay] = useState(false);

  // The desktop accordion collapses 3 of 4 panels and needs JS to expand them
  // on hover — with no JS only the default route is fully readable. So we render
  // it only once mounted (JS confirmed); until then (SSR / no-JS) the readable
  // stack below is shown on every viewport, so all routes stay fully visible.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Animate flex-grow whenever the active panel changes (desktop only — the
  // mobile stack ignores flex-grow). Guarded by matchMedia so reduced-motion
  // simply snaps via the resting layout.
  useGSAP(
    () => {
      const row = rowRef.current;
      if (!row) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(".wp-route-panel", row);
        panels.forEach((panel, i) => {
          gsap.to(panel, {
            flexGrow: i === active ? 6 : 1,
            duration: 0.7,
            ease: M.ease,
          });
          const content = panel.querySelector<HTMLElement>(".wp-route-content");
          const spine = panel.querySelector<HTMLElement>(".wp-route-spine");
          if (content) gsap.to(content, { autoAlpha: i === active ? 1 : 0, duration: 0.4, ease: "power2.out" });
          if (spine) gsap.to(spine, { autoAlpha: i === active ? 0 : 1, duration: 0.3, ease: "power2.out" });
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [active] },
  );

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-white py-[clamp(96px,12vw,160px)] text-[var(--color-text)]"
    >
      {/* soft tinted field behind the header */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#fbfcfe_0%,#f4f6fb_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_55%_at_100%_0%,rgba(217,228,252,0.5)_0%,transparent_55%)]" />
      </div>

      <PageRail className="relative z-[1]">
        {/* ── Header (sc-placement style) ── */}
        <header className="w-full">
          <div className="mb-4">
            <Eyebrow tick={false}>Choose your route</Eyebrow>
          </div>

          <HedCursorEntry
            lead="English built around"
            accent="who you are"
            size="clamp(28px, 4.2vw, 48px)"
            onComplete={() => setSubtitlePlay(true)}
          />

          <div className="mt-6 flex justify-end">
            <div className="max-w-[480px]">
              <ScrollReveal
                play={subtitlePlay}
                as="div"
                enableBlur
                baseOpacity={0.1}
                baseRotation={3}
                blurStrength={4}
                size="16px"
                color="var(--color-text-muted)"
                containerClassName="w-full"
                textClassName="!font-normal !leading-[1.68] text-right max-[899px]:!text-left"
              >
                From everyday adults to teens and businesses, pick the route that
                fits, and we shape the level, group, and rhythm around it.
              </ScrollReveal>
            </div>
          </div>
        </header>

        {/* ── Desktop: horizontal expandable accordion (mounted/JS only) ── */}
        {mounted && (
        <div
          ref={rowRef}
          className="mt-[clamp(40px,5vw,72px)] hidden h-[560px] gap-3 min-[900px]:flex"
        >
          {ROUTES.map((route, i) => {
            const Icon = route.icon;
            const isActive = i === active;
            return (
              <button
                key={route.id}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className="wp-route-panel group relative flex min-w-0 cursor-pointer overflow-hidden rounded-[28px] text-left outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                style={{ flexGrow: isActive ? 6 : 1, flexBasis: 0, background: route.tint }}
              >
                {/* collapsed spine — vertical label, visible by default for inactive */}
                <span
                  className="wp-route-spine pointer-events-none absolute inset-0 flex items-end justify-center pb-8"
                  style={{ opacity: isActive ? 0 : 1 }}
                  aria-hidden={isActive}
                >
                  <span className="flex flex-col items-center gap-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[rgba(255,255,255,0.6)] text-navy">
                      <Icon size={16} />
                    </span>
                    <span
                      className="font-[family-name:var(--font-gotham)] text-[clamp(18px,1.8vw,22px)] font-bold tracking-[-0.01em] text-[rgba(10,15,76,0.6)] [writing-mode:vertical-rl] [transform:rotate(180deg)]"
                    >
                      {route.name}
                    </span>
                  </span>
                </span>

                {/* expanded content — visible by default only for the active panel */}
                <span
                  className="wp-route-content block h-full w-full min-w-[520px]"
                  style={{ opacity: isActive ? 1 : 0 }}
                  aria-hidden={!isActive}
                >
                  <RouteContent route={route} />
                </span>
              </button>
            );
          })}
        </div>
        )}

        {/* ── Readable fallback: full vertical stack, all routes expanded.
            Always on mobile; also on desktop until the accordion mounts, so no
            viewport ever leaves a route unreadable. ── */}
        <div className={`mt-12 flex flex-col gap-5 ${mounted ? "min-[900px]:hidden" : ""}`}>
          {ROUTES.map((route) => (
            <article
              key={route.id}
              className="overflow-hidden rounded-[24px] border border-[rgba(10,15,76,0.06)]"
              style={{ background: route.tint }}
            >
              <RouteContent route={route} />
            </article>
          ))}
        </div>

        {/* footer nudge */}
        <div className="mt-10 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white">
            <LuArrowRight size={18} />
          </span>
          <p className="m-0 font-[family-name:var(--font-inter)] text-[14px] text-[var(--color-text-muted)]">
            Not sure which fits?{" "}
            <Link href={LEVEL_TEST_HREF} className="font-semibold text-navy underline-offset-2 hover:underline">
              Take the free level test
            </Link>{" "}
            and we will point you to the right route.
          </p>
        </div>
      </PageRail>
    </section>
  );
}
