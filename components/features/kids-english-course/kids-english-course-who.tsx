"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LuArrowUpRight, LuCircleCheck, LuTriangleAlert } from "react-icons/lu";
import { HedCursorEntry } from "@/components/core/hed-cursor-entry";
import { PageRail } from "@/components/core/page-rail";
import { Button } from "@/components/core/button";
import { LEVEL_TEST_HREF } from "@/lib/level-test-href";
import ScrollReveal from "@/components/core/scroll-reveal";
import { MissionBadge } from "@/components/features/kids-shared/kids-space-decor";
import { KidsLabelDetailReveal } from "@/components/features/kids-shared/kids-label-detail-reveal";
import { KEC_GROUP_REASONS } from "@/components/features/kids-english-course/_kids-english-course-data";
import { registerGsap, gsap, useGSAP, M, MQ, useScrollReveal } from "@/lib/motion";

registerGsap();

function FitCard({
  variant,
  play,
}: {
  variant: "best" | "less";
  play: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motionOk, () => {
        if (!play) {
          gsap.set(card, { autoAlpha: 0, x: variant === "best" ? -28 : 28, y: 20, scale: 0.96 });
          return;
        }
        gsap.fromTo(
          card,
          { autoAlpha: 0, x: variant === "best" ? -28 : 28, y: 20, scale: 0.96 },
          { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: M.dur, ease: M.ease, delay: variant === "less" ? 0.1 : 0 },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(card, { autoAlpha: 1, x: 0, y: 0, scale: 1 });
      });

      return () => mm.revert();
    },
    { scope: cardRef, dependencies: [play, variant] },
  );

  if (variant === "best") {
    return (
      <article
        ref={cardRef}
        className="relative overflow-hidden rounded-[clamp(20px,2.4vw,26px)] border border-[#60a5fa]/35 bg-[linear-gradient(150deg,#3b82f6_0%,#2563eb_52%,#1d4ed8_100%)] p-[clamp(24px,3vw,32px)] text-white shadow-[0_20px_48px_-22px_rgba(29,78,216,0.42)] will-change-transform"
      >
        <div className="mb-4 flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full border border-white/25 bg-white/15">
            <LuCircleCheck className="size-4" strokeWidth={2.25} aria-hidden />
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#dbeafe]">
            Best fit
          </span>
        </div>
        <p className="m-0 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-white/92">
          You want the main, structured Bridgeway path for your child.
        </p>
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      className="relative overflow-hidden rounded-[clamp(20px,2.4vw,26px)] border border-dashed border-[rgba(10,15,76,0.1)] bg-white/75 p-[clamp(24px,3vw,32px)] shadow-[0_12px_32px_-24px_rgba(10,15,76,0.12)] backdrop-blur-sm will-change-transform"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full border border-[rgba(10,15,76,0.08)] bg-[#f8fafc] text-[var(--color-text-muted)]">
          <LuTriangleAlert className="size-4" strokeWidth={2.25} aria-hidden />
        </span>
        <span className="font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
          Less ideal
        </span>
      </div>
      <p className="m-0 font-[family-name:var(--font-inter)] text-[clamp(15px,1.5vw,17px)] leading-[1.65] text-[var(--color-text-muted)]">
        You need one-to-one flexibility or a highly specific personal focus right now.{" "}
        <Link
          href="/kids/individual"
          className="inline-flex items-center gap-1 font-semibold text-[#2563eb] underline-offset-2 hover:underline"
        >
          Individual Kids is the better fit
          <LuArrowUpRight className="size-4" aria-hidden />
        </Link>
      </p>
    </article>
  );
}

export function KidsEnglishCourseWho() {
  const ref = useScrollReveal<HTMLElement>();
  const [subPlay, setSubPlay] = useState(false);
  const [cardsPlay, setCardsPlay] = useState(false);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] bg-[linear-gradient(180deg,#eef1f8_0%,#e6ebf6_100%)] py-[clamp(80px,10vw,120px)] text-navy"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_24%_18%,rgba(255,255,255,0.65)_0%,transparent_42%),radial-gradient(circle_at_78%_82%,rgba(219,234,254,0.55)_0%,transparent_48%)]"
        aria-hidden
      />

      <PageRail className="relative z-[1]">
        <div className="mb-[clamp(36px,5vw,52px)] max-w-[720px]">
          <div data-reveal className="mb-4">
            <MissionBadge className="!border-[#2563eb]/30 !bg-white/80 !text-[#1e3a8a] [&_.size-2]:!bg-[#2563eb]">
              Who it&apos;s for
            </MissionBadge>
          </div>

          <div data-reveal>
            <HedCursorEntry
              lead="The right small group beats"
              accent="one-to-one at the start"
              size="clamp(28px, 4vw, 46px)"
              onComplete={() => setSubPlay(true)}
            />
          </div>

          <div className="mt-5 max-w-[54ch]">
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
              For children who need a stronger foundation inside a clear, age-appropriate structure, and who grow in confidence alongside peers at a similar stage.
            </ScrollReveal>
          </div>
        </div>

        <div data-reveal className="mb-3">
          <p className="m-0 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#2563eb]">
            Why the group works
          </p>
        </div>

        <KidsLabelDetailReveal items={KEC_GROUP_REASONS} className="mb-[clamp(36px,5vw,52px)]" />

        <div className="mb-4">
          <p className="m-0 font-[family-name:var(--font-inter)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#64748b]">
            Fit
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[clamp(16px,2vw,24px)] min-[768px]:grid-cols-2">
          <FitCard variant="best" play={cardsPlay} />
          <FitCard variant="less" play={cardsPlay} />
        </div>

        <p
          data-reveal
          className="mt-[clamp(36px,5vw,52px)] max-w-[54ch] font-[family-name:var(--font-inter)] text-[clamp(16px,1.7vw,19px)] leading-[1.62] text-[var(--color-text-muted)]"
        >
          The point isn&apos;t to keep a child &quot;busy in English.&quot; It&apos;s to help English start making sense early.
        </p>

        <div data-reveal className="mt-[clamp(32px,4vw,44px)] flex flex-wrap gap-3.5">
          <Button variant="primary">Enroll Now</Button>
          <Button variant="ghost" href={LEVEL_TEST_HREF}>Take Free Level Test</Button>
        </div>
      </PageRail>
    </section>
  );
}
