"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LuCheck, LuArrowUpRight, LuCircleCheck, LuTriangleAlert } from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import ScrollReveal from "@/components/core/scroll-reveal";
import { MissionBadge } from "@/components/features/kids-shared/kids-space-decor";
import { registerGsap, gsap, useGSAP, M, MQ } from "@/lib/motion";

/* Motion note: all three matchMedia scaffolds in this file are
   width-independent (motion-only work plus a reduce restore, at any width),
   so none fit useMotionMedia's width-gated {desktop, static} pair — they
   stay raw with MQ.motionOk for the exact-match query. The card hovers are
   boxShadow/borderColor lifts, not a hoverTilt shape. */

registerGsap();

const FIT_TAGS = ["Some base", "Speaking practice", "Not full course"] as const;

const SUB =
  "Best for children who already have some base and need more time using English out loud.";

function FitTag({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span
      className={`ksc-who-tag inline-flex rounded-full border px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.12em] will-change-transform ${
        active
          ? "border-[#2563eb]/35 bg-[#2563eb] text-white shadow-[0_8px_24px_-10px_rgba(37,99,235,0.55)]"
          : "border-[rgba(10,15,76,0.1)] bg-white/70 text-[#1e3a8a]/75 backdrop-blur-sm"
      }`}
    >
      {label}
    </span>
  );
}

function BestFitCard({ play }: { play: boolean }) {
  const cardRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        if (!play) {
          gsap.set(card, { autoAlpha: 0, x: -32, y: 24, scale: 0.96, filter: "blur(8px)" });
          return;
        }

        gsap.fromTo(
          card,
          { autoAlpha: 0, x: -32, y: 24, scale: 0.96, filter: "blur(8px)" },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: M.dur,
            ease: M.ease,
          },
        );

        let hoverTl: gsap.core.Timeline | null = null;
        const killHover = () => {
          hoverTl?.kill();
          hoverTl = null;
        };

        const enter = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeOut, duration: 0.42 } });
          hoverTl.to(card, {
            y: -6,
            scale: 1.015,
            boxShadow: "0 28px 64px -24px rgba(29,78,216,0.55)",
          });
        };

        const leave = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeInOut, duration: 0.38 } });
          hoverTl.to(card, {
            y: 0,
            scale: 1,
            boxShadow: "0 20px 48px -22px rgba(29,78,216,0.42)",
          });
        };

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        card.addEventListener("focusin", enter);
        card.addEventListener("focusout", leave);

        return () => {
          killHover();
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
          card.removeEventListener("focusin", enter);
          card.removeEventListener("focusout", leave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(card, { autoAlpha: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" });
      });

      return () => mm.revert();
    },
    { scope: cardRef, dependencies: [play] },
  );

  return (
    <article
      ref={cardRef}
      tabIndex={0}
      className="ksc-who-card ksc-who-card--fit relative overflow-hidden rounded-[clamp(20px,2.4vw,26px)] border border-[#60a5fa]/35 bg-[linear-gradient(150deg,#3b82f6_0%,#2563eb_52%,#1d4ed8_100%)] p-[clamp(24px,3vw,32px)] text-white shadow-[0_20px_48px_-22px_rgba(29,78,216,0.42)] outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-[#93c5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e6ebf6]"
    >
      <div
        className="pointer-events-none absolute inset-0 [background:radial-gradient(120%_80%_at_18%_0%,rgba(255,255,255,0.22)_0%,transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-white/10 blur-2xl"
        aria-hidden
      />

      <div className="relative">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm">
            <LuCircleCheck className="size-4" strokeWidth={2.25} aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#dbeafe]">
            Best fit
          </span>
        </div>
        <p className="m-0 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[rgba(255,255,255,0.92)]">
          Your child has some base and would gain from more speaking confidence. You want more speaking exposure without committing to another full course.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2 p-0 m-0 list-none">
          {["Some English base", "More speaking time", "Lighter format"].map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-[family-name:var(--font-inter)] text-[11px] font-medium text-[#eff6ff]"
            >
              <LuCheck className="size-3 shrink-0" strokeWidth={2.5} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function LessIdealCard({ play }: { play: boolean }) {
  const cardRef = useRef<HTMLElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        if (!play) {
          gsap.set(card, { autoAlpha: 0, x: 32, y: 24, scale: 0.96, filter: "blur(8px)" });
          return;
        }

        gsap.fromTo(
          card,
          { autoAlpha: 0, x: 32, y: 24, scale: 0.96, filter: "blur(8px)" },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: M.dur,
            ease: M.ease,
            delay: 0.1,
          },
        );

        let hoverTl: gsap.core.Timeline | null = null;
        const killHover = () => {
          hoverTl?.kill();
          hoverTl = null;
        };

        const enter = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeOut, duration: 0.42 } });
          hoverTl.to(card, {
            y: -4,
            borderColor: "rgba(37,99,235,0.22)",
            boxShadow: "0 22px 52px -26px rgba(30,64,175,0.18)",
          });
        };

        const leave = () => {
          killHover();
          hoverTl = gsap.timeline({ defaults: { ease: M.easeInOut, duration: 0.38 } });
          hoverTl.to(card, {
            y: 0,
            borderColor: "rgba(10,15,76,0.1)",
            boxShadow: "0 12px 32px -24px rgba(10,15,76,0.12)",
          });
        };

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);

        const link = linkRef.current;
        const onLinkEnter = () => {
          gsap.to(link, { x: 3, duration: 0.28, ease: M.easeOut });
        };
        const onLinkLeave = () => {
          gsap.to(link, { x: 0, duration: 0.28, ease: M.easeOut });
        };
        link?.addEventListener("mouseenter", onLinkEnter);
        link?.addEventListener("mouseleave", onLinkLeave);

        return () => {
          killHover();
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
          link?.removeEventListener("mouseenter", onLinkEnter);
          link?.removeEventListener("mouseleave", onLinkLeave);
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(card, { autoAlpha: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" });
      });

      return () => mm.revert();
    },
    { scope: cardRef, dependencies: [play] },
  );

  return (
    <article
      ref={cardRef}
      className="ksc-who-card ksc-who-card--alt relative overflow-hidden rounded-[clamp(20px,2.4vw,26px)] border border-dashed border-[rgba(10,15,76,0.1)] bg-white/75 p-[clamp(24px,3vw,32px)] shadow-[0_12px_32px_-24px_rgba(10,15,76,0.12)] backdrop-blur-sm will-change-transform"
    >
      <div
        className="pointer-events-none absolute inset-0 [background:radial-gradient(90%_70%_at_100%_0%,rgba(37,99,235,0.06)_0%,transparent_60%)]"
        aria-hidden
      />

      <div className="relative">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full border border-[rgba(10,15,76,0.08)] bg-[#f8fafc] text-[var(--color-text-muted)]">
            <LuTriangleAlert className="size-4" strokeWidth={2.25} aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            Less ideal
          </span>
        </div>
        <p className="m-0 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[var(--color-text-muted)]">
          Your child needs a full structured route from the start.{" "}
          <Link
            ref={linkRef}
            href="/kids/english-course"
            className="inline-flex items-center gap-1 font-semibold text-[#2563eb] underline-offset-2 hover:underline will-change-transform"
          >
            The Kids English Course is the better first step
            <LuArrowUpRight className="size-4" aria-hidden />
          </Link>
        </p>
      </div>
    </article>
  );
}

export function KidsSpeakingClubWho() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbARef = useRef<HTMLDivElement>(null);
  const orbBRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLSpanElement>(null);
  const [subPlay, setSubPlay] = useState(false);
  const [cardsPlay, setCardsPlay] = useState(false);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const orbA = orbARef.current;
      const orbB = orbBRef.current;
      const divider = dividerRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        const tags = gsap.utils.toArray<HTMLElement>(".ksc-who-tag", section);

        gsap.from(tags, {
          autoAlpha: 0,
          y: 14,
          duration: M.durFast,
          stagger: 0.07,
          ease: M.ease,
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });

        if (orbA) {
          gsap.to(orbA, {
            x: "+=18",
            y: "+=12",
            duration: 7.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
        if (orbB) {
          gsap.to(orbB, {
            x: "-=14",
            y: "-=10",
            duration: 8.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 0.8,
          });
        }

        if (divider) {
          gsap.fromTo(
            divider,
            { autoAlpha: 0, scale: 0.6 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.5,
              ease: "back.out(1.6)",
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
                once: true,
              },
              delay: 0.55,
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div
          ref={orbARef}
          className="absolute -left-[8%] top-[12%] h-[min(52vw,420px)] w-[min(52vw,420px)] rounded-full [background:radial-gradient(circle,rgba(96,165,250,0.22)_0%,transparent_68%)] blur-2xl will-change-transform"
        />
        <div
          ref={orbBRef}
          className="absolute -right-[6%] bottom-[8%] h-[min(44vw,360px)] w-[min(44vw,360px)] rounded-full [background:radial-gradient(circle,rgba(129,140,248,0.16)_0%,transparent_70%)] blur-2xl will-change-transform"
        />
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_24%_18%,rgba(255,255,255,0.65)_0%,transparent_42%),radial-gradient(circle_at_78%_82%,rgba(219,234,254,0.55)_0%,transparent_48%)]" />
      </div>

      <PageRail className="relative z-[1]">
        <div className="mb-[clamp(36px,5vw,52px)] max-w-[680px]">
          <div className="mb-4">
            <MissionBadge className="!border-[#2563eb]/30 !bg-white/80 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]">
              Who it&apos;s for
            </MissionBadge>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {FIT_TAGS.map((tag, i) => (
              <FitTag key={tag} label={tag} active={i === 0} />
            ))}
          </div>

          <HedCursorEntry
            lead="The speaking layer,"
            accent="not the foundation course"
            size="clamp(28px, 4vw, 46px)"
            onComplete={() => setSubPlay(true)}
          />

          <div className="mt-5 max-w-[52ch]">
            <ScrollReveal
              play={subPlay}
              as="div"
              enableBlur
              baseOpacity={0.15}
              blurStrength={3}
              size="clamp(16px,1.7vw,19px)"
              color="var(--color-text-muted)"
              containerClassName="w-full"
              textClassName="!font-normal !leading-[1.62]"
              onComplete={() => setCardsPlay(true)}
            >
              {SUB}
            </ScrollReveal>
          </div>
        </div>

        <div className="relative grid grid-cols-1 gap-[clamp(16px,2vw,24px)] min-[768px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] min-[768px]:items-stretch">
          <BestFitCard play={cardsPlay} />

          <span
            ref={dividerRef}
            className="ksc-who-divider mx-auto hidden min-[768px]:grid place-items-center self-center"
            aria-hidden
          >
            <span className="rounded-full border border-[rgba(10,15,76,0.08)] bg-white/80 px-3 py-1.5 font-[family-name:var(--font-inter)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#64748b] shadow-[0_8px_24px_-16px_rgba(10,15,76,0.2)] backdrop-blur-sm">
              or
            </span>
          </span>

          <LessIdealCard play={cardsPlay} />
        </div>
      </PageRail>
    </section>
  );
}
