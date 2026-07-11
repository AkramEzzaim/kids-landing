"use client";

import { useRef, type KeyboardEvent } from "react";
import type { IconType } from "react-icons";
import {
  LuCalendarDays,
  LuClipboardCheck,
  LuCompass,
  LuCreditCard,
  LuLayers,
  LuMessagesSquare,
  LuMonitor,
  LuRuler,
  LuTrendingUp,
} from "react-icons/lu";
import { registerGsap, gsap, useGSAP, ScrollTrigger } from "@/lib/motion";
import { DarkBandStars } from "@/components/patterns/dark-band-stars";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FAQ_CATEGORIES } from "./_faq-data";
import { LABEL, useCursorDrift } from "./fq-ui";

registerGsap();

const ICONS: Record<string, IconType> = {
  "getting-started": LuCompass,
  "levels-placement": LuRuler,
  "courses-formats": LuLayers,
  "classes-schedule": LuCalendarDays,
  "prices-payments-refunds": LuCreditCard,
  enrollment: LuClipboardCheck,
  "platform-technology": LuMonitor,
  "progress-teaching-quality": LuTrendingUp,
  "parents-support": LuMessagesSquare,
};

/** Pinned horizontal category catalog. Desktop + motion only (jump list is the fallback). */
export function FqIndexTrack() {
  const root = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const section = root.current!;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const track = section.querySelector<HTMLElement>(".fq-track");
        if (!track) return;
        const pinEl = section.querySelector<HTMLElement>(".fq-pin");
        if (!pinEl) return;
        const panels = gsap.utils.toArray<HTMLElement>(".fq-panel", section);
        const ticks = gsap.utils.toArray<HTMLElement>(".fq-tick", section);
        const amount = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -amount(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            pin: pinEl,
            start: "top top",
            end: () => "+=" + amount(),
            scrub: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (panels.length - 1),
              duration: 0.3,
              ease: "power1.inOut",
            },
            onUpdate: (self) => {
              const active = Math.round(self.progress * (panels.length - 1));
              ticks.forEach((tick, i) => {
                tick.classList.toggle("!text-primary", i === active);
                tick.classList.toggle("!border-primary", i === active);
              });
            },
          },
        });

        // Line-mask title reveals fired on horizontal position.
        panels.forEach((panel) => {
          const line = panel.querySelector<HTMLElement>("[data-panel-line]");
          if (!line) return;
          gsap.from(line, {
            yPercent: 115,
            duration: 0.8,
            ease: "lux",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 82%",
              once: true,
            },
          });
        });

        // Depth parallax — different layers, different rates.
        gsap.to(".fq-dotgrid", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: section, scrub: true },
        });
        gsap.to(".fq-accent", {
          yPercent: -24,
          ease: "none",
          scrollTrigger: { trigger: section, scrub: true },
        });

        // Rail click → scrub to that panel's progress.
        const st = tween.scrollTrigger!;
        stRef.current = st;
        const onTick = (event: Event) => {
          const i = Number((event.currentTarget as HTMLElement).dataset.index);
          gsap.to(window, {
            duration: 0.8,
            ease: "power2.inOut",
            scrollTo: st.start + ((st.end - st.start) * i) / (panels.length - 1),
            autoKill: true,
          });
        };
        ticks.forEach((tick) => tick.addEventListener("click", onTick));
        return () => {
          ticks.forEach((tick) => tick.removeEventListener("click", onTick));
          stRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );
  useCursorDrift(root);

  const scrubToPanel = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    gsap.to(window, {
      duration: 0.5,
      ease: "power2.inOut",
      scrollTo: st.start + ((st.end - st.start) * i) / (FAQ_CATEGORIES.length - 1),
      autoKill: true,
    });
  };

  const onPanelKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, i: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? Math.min(i + 1, FAQ_CATEGORIES.length - 1)
        : Math.max(i - 1, 0);
    const target = document.getElementById(`fq-panel-link-${next}`);
    target?.focus({ preventScroll: true });
    scrubToPanel(next);
  };

  return (
    <section
      ref={root}
      id="faq-index"
      aria-label="Category index"
      className="relative hidden overflow-clip rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#0a0f4c_0%,#00053e_100%)] text-white min-[900px]:motion-safe:block"
    >
      <div className="fq-pin relative flex min-h-[100svh] flex-col justify-center">
        <DarkBandStars density={0.8} />

        {/* depth layers */}
        <div
          aria-hidden
          className="fq-dotgrid absolute inset-[-15%] [background-image:radial-gradient(rgba(197,200,236,0.13)_1px,transparent_1px)] [background-size:26px_26px]"
        />
        <div
          aria-hidden
          className="fq-accent pointer-events-none absolute right-[4%] top-[6%] select-none font-[family-name:var(--font-gotham)] text-[clamp(140px,20vw,260px)] font-bold leading-none tracking-[-0.04em] text-white/5"
        >
          09
        </div>

        <div className="absolute left-[max(48px,calc((100vw-1280px)/2+48px))] top-10 z-[3]">
          <Eyebrow dark>Browse the index</Eyebrow>
        </div>

        <div className="fq-track flex w-max items-stretch gap-4 py-[14vh] pl-[max(48px,calc((100vw-1280px)/2+48px))] pr-[20vw]">
          {FAQ_CATEGORIES.map((cat, i) => {
            const Icon = ICONS[cat.id] ?? LuCompass;
            return (
              <a
                key={cat.id}
                id={`fq-panel-link-${i}`}
                href={`#cat-${cat.id}`}
                onKeyDown={(event) => onPanelKeyDown(event, i)}
                onFocus={() => scrubToPanel(i)}
                className="fq-panel group relative flex min-h-[52vh] w-[clamp(340px,32vw,440px)] shrink-0 flex-col justify-between rounded-[24px] border border-[rgba(160,178,255,0.16)] bg-[rgba(217,228,252,0.06)] p-8 backdrop-blur-[6px] transition-colors hover:border-[rgba(160,178,255,0.45)] focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="flex items-start justify-between">
                  <span className={`${LABEL} text-[#7da0ff] tabular-nums`}>{cat.num}</span>
                  <span
                    data-drift
                    className="grid h-10 w-10 place-content-center rounded-lg border border-[rgba(160,178,255,0.35)] bg-[rgba(120,140,255,0.14)] text-[#cdd8ff]"
                  >
                    <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                  </span>
                </div>
                <div>
                  <div className="overflow-hidden">
                    <span
                      data-panel-line
                      className="block font-[family-name:var(--font-gotham)] text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#f3f6ff]"
                    >
                      {cat.title}
                    </span>
                  </div>
                  <p className={`${LABEL} mt-4 text-[#9fb0e8] tabular-nums`}>{cat.questions.length} questions</p>
                  <p
                    className={`${LABEL} mt-6 text-[#c5d4f5] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100`}
                  >
                    Open category
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* progress rail — 9 label ticks */}
        <div className="absolute bottom-10 left-1/2 z-[3] flex -translate-x-1/2 items-center gap-5">
          {FAQ_CATEGORIES.map((cat, i) => (
            <button
              key={cat.id}
              type="button"
              data-index={i}
              aria-label={`Go to ${cat.title}`}
              className={`fq-tick ${LABEL} border-b-2 border-transparent pb-1 text-[#9aa0d8] tabular-nums transition-colors hover:text-[#c5c8ec] focus-visible:outline-2 focus-visible:outline-primary`}
            >
              {cat.num}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
