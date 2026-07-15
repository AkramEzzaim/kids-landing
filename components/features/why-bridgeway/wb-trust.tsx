"use client";

import Image from "next/image";
import { useRef } from "react";
import { MediaSlot } from "@/components/core/media-slot";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbSectionHead, WbCtaRow, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import { useWbScrollFx, bindPillarCardMotion } from "./wb-motion";
import { gsap, useMotionMedia, registerGsap } from "@/lib/motion";

registerGsap();

type MailCard = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

/**
 * Structural-proof cards styled like Assistantly testimonials
 * (https://www.assistantly.com/ “What Our Clients Say”).
 */
const MAIL_CARDS: MailCard[] = [
  {
    name: "CEFR structure",
    role: "Recognised levels",
    quote:
      "Levels are organised around a recognised progression framework, so the route makes more sense from the first step.",
    avatar: "Portrait of a focused adult learner reviewing a clear level plan",
  },
  {
    name: "Guided flow",
    role: "Entry without guesswork",
    quote:
      "Learners are not left alone to guess the right course or level before paying. The path is designed before commitment.",
    avatar: "Portrait of a mentor explaining the next learning step",
  },
  {
    name: "Platform continuity",
    role: "Between live sessions",
    quote:
      "Access, materials, and follow-through stay connected between live sessions, so progress does not restart every week.",
    avatar: "Portrait of a learner using a structured online learning space",
  },
  {
    name: "Organised support",
    role: "Help that feels clear",
    quote:
      "Parents and learners can see structure, not noise, when they need help. Support sits inside the same system.",
    avatar: "Portrait of a parent and learner reviewing progress together",
  },
  {
    name: "Clear product design",
    role: "Formats you can trust",
    quote:
      "Course formats, durations, group sizes, and progression logic are defined clearly before anyone enrolls.",
    avatar: "Portrait of a product designer reviewing course structure",
  },
  {
    name: "Lower friction policies",
    role: "Confidence before pay",
    quote:
      "A 14-day refund policy, clear enrollment flow, and transparent course structure create more confidence before commitment.",
    avatar: "Portrait of a calm professional deciding on a course with confidence",
  },
];

/**
 * Card skin measured off live assistantly.com `.testimonial-box` @1440:
 * 471×385 · padding 32px · radius 24px · bg white · NO shadow —
 * border 1px solid #e8e8e8 · flex column gap 32px · header row gap 20px ·
 * avatar 90×90 r16 · name 20/20 600 -0.2px #454545 · role 16/16 400 #343434 ·
 * quote 20/30 400 -0.2px #454545 (Manrope there → Inter here).
 */
const CARD_SKIN = "rounded-[24px] border border-[#e8e8e8] bg-white p-8";

/**
 * Card shape from live Assistantly (.testimonial-box @ 1440):
 * ~471×385, border-radius 24px, padding 32px, avatar 90×90 @ 16px radius.
 * Width tracks ~82% of their 576px envelope; we keep that ratio on our 720px box.
 */
// Resting deck lives DOWN inside the envelope pocket: the front card peeks a
// little above the opening, each card behind sits lower (deeper in) and is
// hidden by the front flap (z-[2]). On scroll they rise up and out.
const DECK_TUCK = 300; // front card's downward offset into the pocket (peeks at the opening)
const DECK_PEEK = 90; // each deeper card sits this much LOWER (further inside)
// Only the next-up card shows a sliver behind the front card (like Assistantly);
// deeper cards stay invisible so the opening never fills with a white slab.
const DECK_VISIBLE = 1;

function deckPose(i: number, front: number, n: number) {
  const depth = i - front;
  if (depth < 0) return null;
  // Front card peeks highest; cards behind tuck progressively deeper into the pocket.
  const tip = depth % 2 === 0 ? 1 : -1;
  const rotMag = Math.max(1.5, 5 - depth * 1.1);
  return {
    y: DECK_TUCK + Math.min(depth, DECK_VISIBLE) * DECK_PEEK,
    scale: 1 - Math.min(depth, DECK_VISIBLE) * 0.02,
    rotation: tip * rotMag,
    autoAlpha: depth > DECK_VISIBLE ? 0 : 1,
    filter: "blur(0px)",
    zIndex: n - i,
  };
}

function MailboxCard({ name, role, quote, avatar }: MailCard) {
  return (
    <div className="wb-mail-card wb-mail-shell pointer-events-auto absolute inset-x-0 bottom-0 mx-auto w-full">
      <article
        data-mail-card
        className={`relative z-[1] flex min-h-[385px] flex-col gap-8 ${CARD_SKIN} will-change-transform`}
      >
        <header className="flex items-center gap-5">
          <div
            data-mail-art
            className="relative size-[90px] shrink-0 overflow-hidden rounded-[16px] will-change-transform"
          >
            <MediaSlot label={avatar} className="!absolute !inset-0 !aspect-auto !h-full !w-full" rounded={16} />
          </div>
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-inter)] text-[20px] font-semibold leading-[20px] tracking-[-0.01em] text-[#454545]">
              {name}
            </p>
            <p className="mt-2 font-[family-name:var(--font-inter)] text-[16px] font-normal leading-[16px] tracking-[-0.01em] text-[#343434]">
              {role}
            </p>
          </div>
        </header>
        <p className="flex-1 font-[family-name:var(--font-inter)] text-[20px] font-normal leading-[30px] tracking-[-0.01em] text-[#454545]">
          {quote}
        </p>
      </article>
    </div>
  );
}

function bindMailboxRise(track: HTMLElement, stage: HTMLElement) {
  const shells = gsap.utils.toArray<HTMLElement>(".wb-mail-card", stage);
  const title = stage.querySelector<HTMLElement>(".wb-mail-title");
  const box = stage.querySelector<HTMLElement>(".wb-mail-box");
  if (!shells.length || !title || !box) return () => {};

  const n = shells.length;
  shells.forEach((shell, i) => {
    const pose = deckPose(i, 0, n)!;
    gsap.set(shell, {
      ...pose,
      transformOrigin: "50% 85%",
      force3D: true,
    });
  });
  gsap.set([stage, title, box], { autoAlpha: 1, y: 0 });

  const step = 1;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.7,
      invalidateOnRefresh: true,
    },
  });

  shells.forEach((shell, i) => {
    const at = i * step;
    const tip = i % 2 === 0 ? 1 : -1;

    tl.to(
      shell,
      {
        y: -420,
        rotation: tip * -3.5,
        scale: 1.04,
        autoAlpha: 1,
        filter: "blur(0px)",
        ease: "none",
        duration: 0.7,
      },
      at,
    );
    tl.to(
      shell,
      {
        y: -900,
        rotation: tip * -8,
        scale: 0.98,
        autoAlpha: 0,
        filter: "blur(8px)",
        ease: "none",
        duration: 0.55,
      },
      at + 0.55,
    );

    for (let j = i + 1; j < n; j++) {
      const pose = deckPose(j, i + 1, n);
      if (!pose) continue;
      tl.to(shells[j], { ...pose, ease: "none", duration: 0.7 }, at);
    }
  });

  // After the last card leaves: title rises out, envelope drops away, then the
  // sticky track ends and the next section scrolls in.
  const exitAt = n * step + 0.15;
  tl.to(
    title,
    { y: -220, autoAlpha: 0, ease: "none", duration: 0.9 },
    exitAt,
  );
  tl.to(
    box,
    { y: 480, autoAlpha: 0, ease: "none", duration: 0.9 },
    exitAt,
  );
  // Short hold so the leave finishes before sticky releases.
  tl.to({}, { duration: 0.45 });

  const hoverCleanups = shells.map((shell) => bindPillarCardMotion(shell));

  return () => {
    hoverCleanups.forEach((fn) => fn());
    tl.scrollTrigger?.kill();
    tl.kill();
    gsap.set(shells, { clearProps: "all" });
    gsap.set([stage, title, box], { clearProps: "all" });
  };
}

export function WbTrust() {
  const ref = useWbScrollFx<HTMLElement>();
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useMotionMedia(ref, {
    desktop: () =>
      track.current && stage.current ? bindMailboxRise(track.current, stage.current) : undefined,
    static: () => {
      const root = stage.current;
      if (!root) return;
      const shells = gsap.utils.toArray<HTMLElement>(".wb-mail-card", root);
      const title = root.querySelector<HTMLElement>(".wb-mail-title");
      const box = root.querySelector<HTMLElement>(".wb-mail-box");
      shells.forEach((shell, i) => {
        const pose = deckPose(i, 0, shells.length);
        if (pose) gsap.set(shell, { ...pose, transformOrigin: "50% 85%" });
      });
      gsap.set([root, title, box].filter(Boolean), { autoAlpha: 1, y: 0 });
      return () => {
        gsap.set(shells, { clearProps: "all" });
        gsap.set([root, title, box].filter(Boolean), { clearProps: "all" });
      };
    },
  });

  return (
    <section
      ref={ref}
      className="relative z-0 rounded-[var(--radius-section)] bg-[#f6f7f9] py-[clamp(80px,10vw,120px)] text-navy"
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

      <div
        ref={track}
        className="relative mt-[clamp(56px,8vw,96px)] hidden min-[900px]:block"
        style={{ height: `${Math.max(340, MAIL_CARDS.length * 70 + 90)}vh` }}
      >
        <div ref={stage} className="sticky top-0 z-0 h-screen overflow-hidden bg-[#f6f7f9]">
          {/* Dark large title behind, same role as Assistantly “What Our Clients Say”. */}
          <p
            className="wb-mail-title pointer-events-none absolute top-[12%] left-1/2 z-0 w-[min(92%,920px)] -translate-x-1/2 select-none text-center font-[family-name:var(--font-gotham)] text-[clamp(56px,7.5vw,96px)] font-bold leading-[0.95] tracking-[-0.04em] text-[#2a2e33]/[0.92] will-change-transform"
            aria-hidden
          >
            Trust from
            <br />
            structure
          </p>

          {/*
            Envelope layers from Assistantly assets: full back (house) → cards →
            front pocket flaps. Soft bottom fade on the paper only (not cards).
            After the deck empties, this whole box drops out while the title rises.
          */}
          <div className="wb-mail-box pointer-events-none absolute bottom-[-10%] left-1/2 z-[1] w-[min(92vw,720px)] -translate-x-1/2 will-change-transform">
            {/* Back: full open envelope (triangle + body). Solid — the paper is
               simply cut by the viewport bottom (like Assistantly), never faded,
               so tucked cards can never ghost through it. */}
            <div className="relative z-0" aria-hidden>
              <Image
                src="/why-bridgeway/mailbox-base.png"
                alt=""
                width={567}
                height={487}
                sizes="(max-width: 900px) 92vw, 720px"
                className="h-auto w-full select-none"
                priority={false}
              />
            </div>

            <div className="absolute inset-0 z-[1] overflow-visible">
              <div className="absolute bottom-[46%] left-1/2 w-[min(82%,471px)] -translate-x-1/2">
                <div className="relative h-[min(58svh,480px)] w-full overflow-visible">
                  {MAIL_CARDS.map((card) => (
                    <MailboxCard key={card.name} {...card} />
                  ))}
                </div>
              </div>
            </div>

            {/* Front: pocket flaps only, above the cards. Fully opaque so the
               pocket completely hides whatever is tucked behind it. */}
            <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden>
              <Image
                src="/why-bridgeway/mailbox-front.png"
                alt=""
                width={567}
                height={487}
                sizes="(max-width: 900px) 92vw, 720px"
                className="h-auto w-full select-none"
                priority={false}
              />
            </div>
          </div>

          <style>{`
            .wb-mail-shell {
              position: absolute;
              overflow: visible;
              --pillar-glow-x: 0px;
              --pillar-glow-y: 0px;
              --pillar-glow-opacity: 0;
              --pillar-glow-rotate: 0deg;
            }
            .wb-mail-shell::after {
              content: "";
              position: absolute;
              inset: -48px;
              z-index: 0;
              pointer-events: none;
              border-radius: 40px;
              opacity: var(--pillar-glow-opacity);
              background: conic-gradient(
                from 200deg at 50% 50%,
                rgba(168, 85, 247, 0.62) 0deg,
                rgba(236, 72, 153, 0.56) 72deg,
                rgba(251, 146, 60, 0.5) 148deg,
                rgba(59, 130, 246, 0.54) 228deg,
                rgba(129, 140, 248, 0.58) 300deg,
                rgba(168, 85, 247, 0.62) 360deg
              );
              filter: blur(56px);
              transform: translate(var(--pillar-glow-x), var(--pillar-glow-y))
                rotate(var(--pillar-glow-rotate))
                scale(1.08);
              will-change: transform, opacity;
            }
            @media (prefers-reduced-motion: reduce) {
              .wb-mail-shell::after {
                display: none;
              }
            }
          `}</style>
        </div>
      </div>

      <PageRail className="mt-10 min-[900px]:hidden">
        <div className="flex flex-col gap-4">
          {MAIL_CARDS.map((card) => (
            <article
              key={`static-${card.name}`}
              className={`flex flex-col gap-8 ${CARD_SKIN}`}
            >
              <header className="flex items-center gap-5">
                <div className="relative size-[90px] shrink-0 overflow-hidden rounded-[16px]">
                  <MediaSlot
                    label={card.avatar}
                    className="!absolute !inset-0 !aspect-auto !h-full !w-full"
                    rounded={16}
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-inter)] text-[20px] font-semibold leading-[20px] tracking-[-0.01em] text-[#454545]">
                    {card.name}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-inter)] text-[16px] font-normal leading-[16px] tracking-[-0.01em] text-[#343434]">
                    {card.role}
                  </p>
                </div>
              </header>
              <p className="font-[family-name:var(--font-inter)] text-[20px] font-normal leading-[30px] tracking-[-0.01em] text-[#454545]">
                {card.quote}
              </p>
            </article>
          ))}
        </div>
      </PageRail>
    </section>
  );
}
