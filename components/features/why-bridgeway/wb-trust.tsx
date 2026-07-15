"use client";

import Image from "next/image";
import { useRef, type ComponentType } from "react";
import { LuWorkflow, LuSun, LuBookOpen, LuBrainCircuit, LuShieldCheck } from "react-icons/lu";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbSectionHead, WbCtaRow, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import { useWbScrollFx } from "./wb-motion";
import { gsap, useMotionMedia, pinnedTimeline, registerGsap } from "@/lib/motion";

registerGsap();

type Tone = "lavender" | "outline" | "blue" | "navy" | "gradient";

const TONE: Record<Tone, string> = {
  lavender: "bg-white text-navy",
  outline: "bg-white border-2 border-[#1723b2] text-navy",
  blue: "text-white [background:linear-gradient(150deg,#2563eb_0%,#1e43cf_50%,#1723b2_100%)]",
  navy: "text-white [background:radial-gradient(140%_120%_at_15%_0%,#00239e_0%,#111982_100%)]",
  gradient:
    "text-navy [background:linear-gradient(135deg,#dbe6ff_0%,#8eb0ff_48%,#3f72ff_100%)]",
};

type MailCard = {
  title: string;
  body: string;
  tone: Tone;
  icon?: ComponentType<{ className?: string }>;
};

const MAIL_CARDS: MailCard[] = [
  {
    title: "CEFR-based structure",
    body: "Levels are organised around a recognised progression framework, so the route makes more sense.",
    tone: "lavender",
    icon: LuShieldCheck,
  },
  {
    title: "Guided flow",
    body: "Learners are not left alone to guess the right course or level before paying.",
    tone: "outline",
    icon: LuWorkflow,
  },
  {
    title: "Platform continuity",
    body: "Access, materials, and follow-through stay connected between live sessions.",
    tone: "blue",
    icon: LuSun,
  },
  {
    title: "Support that feels organised",
    body: "Parents and learners can see structure, not noise, when they need help.",
    tone: "navy",
    icon: LuBookOpen,
  },
  {
    title: "Clear product design",
    body: "Course formats, durations, group sizes, and progression logic are defined clearly.",
    tone: "gradient",
    icon: LuBrainCircuit,
  },
  {
    title: "Policies that reduce friction",
    body: "A 14-day refund policy, clear enrollment flow, and transparent course structure create more confidence before commitment.",
    tone: "outline",
    icon: LuShieldCheck,
  },
];

function MailboxCard({
  title,
  body,
  tone,
  icon: Icon,
}: MailCard) {
  const dark = tone === "blue" || tone === "navy";
  return (
    <article
      className={`wb-mail-card absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-[min(92vw,400px)] flex-col justify-between gap-5 overflow-hidden rounded-[28px] p-[clamp(24px,3vw,32px)] shadow-[0_24px_60px_-24px_rgba(10,15,76,0.35)] ${TONE[tone]}`}
    >
      <div className="flex flex-col gap-3">
        <p
          className={`font-[family-name:var(--font-gotham)] text-[clamp(22px,2.4vw,30px)] font-bold leading-[1.12] tracking-[-0.02em] ${
            dark
              ? "text-white"
              : tone === "gradient"
                ? "text-navy"
                : "bg-[linear-gradient(90deg,#0a0f4c_0%,#1723b2_100%)] bg-clip-text text-transparent"
          }`}
        >
          {title}
        </p>
        <p
          className={`font-[family-name:var(--font-inter)] text-[15px] leading-[1.45] font-medium ${
            dark ? "text-white/85" : "text-[#111982]/90"
          }`}
        >
          {body}
        </p>
      </div>
      {Icon ? (
        <div className="flex justify-end">
          <Icon
            className={`size-10 ${dark ? "text-white/80" : "text-[#1723b2]"}`}
            aria-hidden
          />
        </div>
      ) : null}
    </article>
  );
}

/**
 * Desktop mailbox rise: pin the stage, cards start tucked in the envelope
 * mouth and scrub upward one by one. Mobile / reduced-motion: static stack
 * above the envelope (fully readable without pin).
 */
function bindMailboxRise(viewport: HTMLElement) {
  const cards = gsap.utils.toArray<HTMLElement>(".wb-mail-card", viewport);
  if (!cards.length) return () => {};

  const n = cards.length;
  cards.forEach((card, i) => {
    gsap.set(card, {
      y: 28 + i * 12,
      scale: 1 - Math.min(i, 4) * 0.035,
      autoAlpha: 1,
      zIndex: n - i,
      transformOrigin: "50% 100%",
    });
  });

  return pinnedTimeline({
    trigger: viewport,
    end: `+=${Math.max(2200, n * 420)}`,
    scrub: 0.75,
    build: (tl) => {
      cards.forEach((card, i) => {
        const at = i * 0.85;
        // Rise from the pocket into full view.
        tl.to(
          card,
          {
            y: -210 - i * 18,
            scale: 1,
            ease: "none",
            duration: 0.9,
          },
          at,
        );
        // Continue upward and ease out of the frame.
        tl.to(
          card,
          {
            y: -540 - i * 24,
            scale: 0.92,
            autoAlpha: 0.15,
            ease: "none",
            duration: 0.85,
          },
          at + 0.8,
        );
      });
    },
  });
}

export function WbTrust() {
  const ref = useWbScrollFx<HTMLElement>();
  const mailbox = useRef<HTMLDivElement>(null);

  useMotionMedia(ref, {
    desktop: () => (mailbox.current ? bindMailboxRise(mailbox.current) : undefined),
    // Mobile / reduced-motion: a readable peeking stack sitting in the mouth.
    static: () => {
      const root = mailbox.current;
      if (!root) return;
      const cards = gsap.utils.toArray<HTMLElement>(".wb-mail-card", root);
      cards.forEach((card, i) => {
        gsap.set(card, {
          y: -36 - i * 16,
          scale: 1 - Math.min(i, 4) * 0.03,
          autoAlpha: i < 3 ? 1 : 0,
          zIndex: cards.length - i,
        });
      });
      return () => gsap.set(cards, { clearProps: "all" });
    },
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-[var(--radius-section)] py-[clamp(80px,10vw,120px)] text-navy [background:radial-gradient(120%_90%_at_80%_100%,#c7d0ff_0%,#eef1fb_45%,#ffffff_100%)]"
    >
      <PageRail>
        <WbSectionHead
          tagline="The system behind the learning"
          title={
            <CaretScrub
              lead="Trust should come from structure,"
              once
              accent="Not borrowed praise"
              size="clamp(36px,6.6vw,80px)"
              style={{ lineHeight: 0.98, letterSpacing: "-0.03em" }}
            />
          }
          body={
            <CaretScrub
              as="p"
              lead="Bridgeway does not depend on flashy claims or testimonial-heavy marketing to feel credible. The proof is built into the way the experience is designed."
              once
              size={WB_SUBTITLE_SIZE}
              color="var(--color-navy)"
              style={WB_SUBTITLE_STYLE}
            />
          }
          cta={<WbCtaRow secondary="test-level" />}
        />
      </PageRail>

      {/* Mailbox stage — plain block sibling so pin-spacer reserves scroll. */}
      <div
        ref={mailbox}
        className="relative mt-[clamp(48px,7vw,80px)] min-h-[min(92svh,820px)] min-[900px]:h-screen"
      >
        {/* Clip window above the envelope mouth: cards rise into view from here. */}
        <div className="absolute inset-x-0 bottom-[clamp(150px,22vw,230px)] top-[clamp(24px,4vw,48px)] z-[1] overflow-hidden">
          <div className="relative mx-auto h-full w-full max-w-[420px]">
            {MAIL_CARDS.map((card) => (
              <MailboxCard key={card.title} {...card} />
            ))}
          </div>
        </div>

        {/* Envelope front sits over the clip bottom so cards feel tucked inside. */}
        <div
          className="pointer-events-none absolute bottom-[clamp(8px,2vw,20px)] left-1/2 z-[2] w-[min(92vw,520px)] -translate-x-1/2"
          aria-hidden
        >
          <Image
            src="/why-bridgeway/mailbox-envelope.png"
            alt=""
            width={567}
            height={487}
            sizes="(max-width: 900px) 92vw, 520px"
            className="h-auto w-full select-none"
            priority={false}
          />
        </div>
      </div>
    </section>
  );
}
