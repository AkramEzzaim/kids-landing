"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { LuChevronLeft, LuChevronRight, LuList } from "react-icons/lu";
import { registerGsap, gsap, M } from "@/lib/motion";
import { FAQ_CATEGORIES } from "./_faq-data";

registerGsap();

const CATEGORY_IDS = FAQ_CATEGORIES.map((cat) => `cat-${cat.id}`);
const SCROLL_PROBE_OFFSET_PX = 112;
// Layout breakpoint, not a motion query — matches the header's own 1024px
// nav layout line (desktop nav vs. mobile drawer), not MQ.desktop (900px).
const DESKTOP_MQ = "(min-width: 1024px)";

function useFqActiveCategory() {
  const [activeId, setActiveId] = useState(CATEGORY_IDS[0]);

  useEffect(() => {
    const update = () => {
      let current = CATEGORY_IDS[0];
      for (const id of CATEGORY_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= SCROLL_PROBE_OFFSET_PX) current = id;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return activeId;
}

function useFqNavTransition(
  navRef: RefObject<HTMLElement | null>,
  tabRef: RefObject<HTMLButtonElement | null>,
  navOpen: boolean,
  heroInView: boolean,
) {
  const wasPastHeroRef = useRef(false);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const tab = tabRef.current;
    if (!nav || !tab) return;

    const killTweens = () => {
      const n = navRef.current;
      const t = tabRef.current;
      if (n && t) gsap.killTweensOf([n, t]);
    };

    const desktopMq = window.matchMedia(DESKTOP_MQ);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!desktopMq.matches) {
      gsap.killTweensOf([nav, tab]);
      gsap.set([nav, tab], { clearProps: "all" });
      if (heroInView) wasPastHeroRef.current = false;
      return;
    }

    if (heroInView) {
      wasPastHeroRef.current = false;
      gsap.killTweensOf([nav, tab]);
      if (prefersReduced) {
        gsap.set(nav, { autoAlpha: 0, x: 0, pointerEvents: "none" });
        gsap.set(tab, { autoAlpha: 0, x: 0, pointerEvents: "none" });
      } else {
        gsap.set(nav, { autoAlpha: 0, x: -36, pointerEvents: "none" });
        gsap.set(tab, { autoAlpha: 0, x: -20, pointerEvents: "none" });
      }
      return killTweens;
    }

    const justPassedHero = !wasPastHeroRef.current;
    wasPastHeroRef.current = true;

    if (prefersReduced) {
      gsap.killTweensOf([nav, tab]);
      gsap.set(nav, {
        autoAlpha: navOpen ? 1 : 0,
        x: 0,
        pointerEvents: navOpen ? "auto" : "none",
      });
      gsap.set(tab, {
        autoAlpha: navOpen ? 0 : 1,
        x: 0,
        pointerEvents: navOpen ? "none" : "auto",
      });
      return;
    }

    gsap.killTweensOf([nav, tab]);

    if (justPassedHero) {
      if (navOpen) {
        gsap.set(tab, { autoAlpha: 0, x: -14, pointerEvents: "none" });
        gsap.fromTo(
          nav,
          { autoAlpha: 0, x: -44 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.72,
            ease: "power4.out",
            pointerEvents: "auto",
          },
        );
      } else {
        gsap.set(nav, { autoAlpha: 0, x: -32, pointerEvents: "none" });
        gsap.fromTo(
          tab,
          { autoAlpha: 0, x: -22 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.64,
            ease: "power4.out",
            pointerEvents: "auto",
          },
        );
      }
      return killTweens;
    }

    if (navOpen) {
      const tl = gsap.timeline({ defaults: { ease: M.easeOut } });
      tl.to(tab, {
        autoAlpha: 0,
        x: -14,
        duration: 0.32,
        ease: "power2.in",
      })
        .set(nav, { pointerEvents: "auto" })
        .fromTo(
          nav,
          { autoAlpha: 0, x: -38 },
          { autoAlpha: 1, x: 0, duration: 0.55 },
          "-=0.16",
        );
      tl.eventCallback("onComplete", () => {
        gsap.set(tab, { pointerEvents: "none" });
      });
    } else {
      gsap.timeline({ defaults: { ease: M.easeOut } })
        .set(nav, { pointerEvents: "none" })
        .to(nav, {
          autoAlpha: 0,
          x: -30,
          duration: 0.36,
          ease: "power2.in",
        })
        .set(tab, { pointerEvents: "auto" })
        .fromTo(
          tab,
          { autoAlpha: 0, x: -18 },
          { autoAlpha: 1, x: 0, duration: 0.5 },
          "-=0.14",
        );
    }

    return killTweens;
  }, [navOpen, heroInView]);
}

function scrollToCategory(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function FqFloatingNav() {
  const activeId = useFqActiveCategory();
  const [navOpen, setNavOpen] = useState(true);
  const [heroInView, setHeroInView] = useState(true);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const tabRef = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    setPortalTarget(document.body);
  }, []);

  useFqNavTransition(navRef, tabRef, navOpen, heroInView);

  useEffect(() => {
    const el = document.getElementById("faq-hero");
    if (!el) {
      setHeroInView(false);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.02, rootMargin: "0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const desktop = window.matchMedia(DESKTOP_MQ);
    if (!navOpen || heroInView || !desktop.matches) return;

    const onPointerDown = (e: PointerEvent) => {
      const nav = navRef.current;
      const tab = tabRef.current;
      const target = e.target as Node;
      if (nav?.contains(target)) return;
      if (tab?.contains(target)) return;
      setNavOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [navOpen, heroInView]);

  const floatingUi = (
    <>
      <nav
        ref={navRef}
        aria-label="FAQ categories"
        aria-hidden={heroInView || !navOpen}
        className="fixed left-0 top-28 z-50 hidden max-h-[min(calc(100dvh-7rem),900px)] w-[min(15.5rem,calc(100vw-1.5rem))] max-w-full overflow-y-auto border-r border-[rgba(10,15,76,0.1)] bg-white/95 py-5 pl-4 pr-5 opacity-0 shadow-[6px_0_32px_rgba(10,15,76,0.08)] backdrop-blur-md supports-[backdrop-filter]:bg-white/90 xl:w-[16rem] xl:pl-5 xl:pr-6 lg:block"
      >
        <div className="mb-4 flex items-start justify-between gap-2">
          <p className="font-[family-name:var(--font-inter)] text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            Categories
          </p>
          <button
            type="button"
            onClick={() => setNavOpen(false)}
            className="shrink-0 cursor-pointer rounded border border-[rgba(10,15,76,0.12)] bg-white p-1.5 text-[var(--color-text-muted)] transition hover:border-primary/30 hover:text-primary"
            aria-label="Hide category index"
            aria-expanded="true"
          >
            <LuChevronLeft className="size-3.5" aria-hidden strokeWidth={2.5} />
          </button>
        </div>
        <ul className="flex flex-col gap-3 border-l border-[rgba(10,15,76,0.1)] pl-4">
          {FAQ_CATEGORIES.map((cat) => {
            const sectionId = `cat-${cat.id}`;
            const active = activeId === sectionId;
            return (
              <li key={cat.id} className="flex items-center py-0.5">
                <button
                  type="button"
                  onClick={() => scrollToCategory(sectionId)}
                  aria-current={active ? "true" : undefined}
                  className={`w-full cursor-pointer text-left font-[family-name:var(--font-inter)] text-xs font-semibold uppercase tracking-[0.12em] transition-[color,opacity] duration-200 ${
                    active
                      ? "text-primary opacity-100"
                      : "text-navy opacity-50 hover:opacity-70"
                  }`}
                >
                  <span
                    className={`inline-block origin-left transition-transform duration-200 ease-out will-change-transform ${
                      active ? "scale-[1.12]" : "scale-100"
                    }`}
                  >
                    <span className="mr-1.5 tabular-nums text-[10px] opacity-70">{cat.num}</span>
                    {cat.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        ref={tabRef}
        type="button"
        onClick={() => setNavOpen(true)}
        aria-label="Show FAQ category index"
        aria-expanded="false"
        aria-hidden={heroInView || navOpen}
        className="fixed left-0 top-28 z-50 hidden max-w-full cursor-pointer items-center gap-2 rounded-r-md border border-l-0 border-[rgba(10,15,76,0.12)] bg-white/95 py-2.5 pl-2 pr-3 font-[family-name:var(--font-inter)] text-xs font-semibold uppercase tracking-[0.12em] text-primary opacity-0 shadow-[4px_4px_24px_rgba(10,15,76,0.08)] backdrop-blur-md transition-colors hover:bg-[rgba(37,99,235,0.06)] supports-[backdrop-filter]:bg-white/90 lg:flex"
      >
        <LuList className="size-3.5 shrink-0" aria-hidden strokeWidth={2.5} />
        <span>Index</span>
        <LuChevronRight className="size-3 shrink-0 opacity-70" aria-hidden strokeWidth={2.5} />
      </button>
    </>
  );

  if (!portalTarget) return null;
  return createPortal(floatingUi, portalTarget);
}
