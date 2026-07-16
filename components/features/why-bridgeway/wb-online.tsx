"use client";

import Image from "next/image";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbCtaRow, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import {
  gsap,
  useGSAP,
  useMotionMedia,
  pointerParallax,
  registerGsap,
  M,
  MQ,
} from "@/lib/motion";
import { useWbScrollFx, deviceScaleScrub, badgeHoverBurst } from "./wb-motion";

registerGsap();

type Chip = { label: string; active: boolean; pos: string };

const CHIPS: Chip[] = [
  { label: "Course-centered", active: true, pos: "min-[900px]:left-[38%] min-[900px]:top-[1%]" },
  { label: "Course access", active: true, pos: "min-[900px]:left-[1%] min-[900px]:top-[34%]" },
  { label: "Clearer connection", active: false, pos: "min-[900px]:right-[1%] min-[900px]:top-[52%]" },
  { label: "Follow-through", active: false, pos: "min-[900px]:left-[15%] min-[900px]:bottom-[8%]" },
];

type QuoteWord = { text: string; accent?: "royal" | "bright" | "deep" | "soft" };

const QUOTE_WORDS: QuoteWord[] = [
  { text: "A" },
  { text: "serious" },
  { text: "learning" },
  { text: "experience" },
  { text: "should" },
  { text: "feel" },
  { text: "organised", accent: "royal" },
  { text: "before", accent: "bright" },
  { text: "class,", accent: "bright" },
  { text: "during", accent: "deep" },
  { text: "class,", accent: "deep" },
  { text: "and" },
  { text: "after", accent: "soft" },
  { text: "class.", accent: "soft" },
];

const ACCENT: Record<NonNullable<QuoteWord["accent"]>, string> = {
  royal: "bg-[linear-gradient(90deg,#2563eb_0%,#1e43cf_100%)] bg-clip-text text-transparent",
  bright: "bg-[linear-gradient(90deg,#3b82f6_0%,#60a5fa_100%)] bg-clip-text text-transparent",
  deep: "bg-[linear-gradient(90deg,#1723b2_0%,#2563eb_100%)] bg-clip-text text-transparent",
  soft: "bg-[linear-gradient(90deg,#4f7cff_0%,#93b4ff_100%)] bg-clip-text text-transparent",
};

export function WbOnline() {
  const ref = useWbScrollFx<HTMLElement>();

  // Device zoom (scrubbed) + cursor parallax + badges that burst on hover.
  // Motion-ok on any viewport (including mobile).
  useMotionMedia(ref, {
    motion: () => {
      const root = ref.current;
      if (!root) return;
      const laptop = root.querySelector<HTMLElement>("[data-device-img]");
      const stage = root.querySelector<HTMLElement>("[data-device]");
      const cleanups = [
        // Softer scrub now that the laptop is already larger in layout.
        laptop && deviceScaleScrub(laptop, { trigger: root, base: 1.04, peak: 1.14 }),
        stage && badgeHoverBurst(stage),
        // x/y only so this composes with scroll float (yPercent/rotation) + scale scrub.
        pointerParallax(root, {
          itemSelector: "[data-device-img]",
          strengthX: 40,
          strengthY: 30,
          rotate: false,
        }),
      ].filter(Boolean) as Array<() => void>;
      return () => cleanups.forEach((fn) => fn());
    },
  });

  // Quote: word-by-word blur reveal + oversized marks. Motion-ok only;
  // resting copy stays fully readable without this.
  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOk, () => {
        const quote = root.querySelector<HTMLElement>("[data-wb-quote]");
        if (!quote) return;
        const words = gsap.utils.toArray<HTMLElement>("[data-wb-q-word]", quote);
        const marks = gsap.utils.toArray<HTMLElement>("[data-wb-q-mark]", root);
        if (!words.length) return;

        const wordTween = gsap.from(words, {
          opacity: 0.1,
          filter: "blur(18px)",
          y: 32,
          duration: 0.75,
          stagger: 0.055,
          ease: M.easeOut,
          scrollTrigger: {
            trigger: quote,
            start: "top 82%",
            once: true,
          },
        });
        const markTween = gsap.from(marks, {
          opacity: 0,
          filter: "blur(14px)",
          scale: 0.86,
          duration: 0.95,
          stagger: 0.14,
          ease: M.easeOut,
          scrollTrigger: {
            trigger: quote,
            start: "top 82%",
            once: true,
          },
        });

        return () => {
          wordTween.scrollTrigger?.kill();
          wordTween.kill();
          markTween.scrollTrigger?.kill();
          markTween.kill();
          gsap.set([...words, ...marks], { clearProps: "all" });
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative z-[1] overflow-hidden rounded-[var(--radius-section)] pt-[clamp(72px,9vw,110px)] pb-[clamp(72px,9vw,120px)] text-white [background:radial-gradient(130%_85%_at_50%_10%,#3f72ff_0%,#1e43cf_38%,#c9d8ff_72%,#eef2ff_90%,#ffffff_100%)]"
    >
      <PageRail className="relative flex flex-col items-center text-center">
        <CaretScrub
          lead="The learning continues"
          once
          accent="long after class ends."
          tone="dark"
          align="center"
          size="clamp(32px,5.4vw,64px)"
          style={{ lineHeight: 1.03 }}
          className="mx-auto max-w-[900px]"
        />

        <CaretScrub
          as="p"
          align="center"
          lead="Most online courses feel complete in the lesson, then scattered everywhere else. Bridgeway keeps the whole experience connected."
          once
          size={WB_SUBTITLE_SIZE}
          color="var(--color-navy)"
          style={WB_SUBTITLE_STYLE}
          className="mx-auto mt-6 max-w-[640px]"
        />

        <div data-reveal className="mt-8">
          <WbCtaRow secondary="see-how" className="justify-center" dark />
        </div>

        {/* Floating device + labeled chips (blueprint framing) */}
        <div
          data-reveal
          data-device
          className="relative mt-[clamp(72px,10vw,140px)] w-full max-w-[1100px]"
        >
          <div
            data-fx="float"
            data-fx-amt="6"
            data-device-img
            data-depth="1"
            className="mx-auto w-full max-w-[min(92vw,920px)] will-change-transform"
          >
            {/* Floating device: transparent mockup with its own baked shadow, so
               it renders contained + unclipped (no crop, no rounded frame). */}
            <Image
              src="/why-bridgeway/laptop-mockup.png"
              alt="Floating laptop showing the Bridgeway calendar and course schedule"
              width={1025}
              height={1048}
              sizes="(max-width: 900px) 92vw, 920px"
              loading="lazy"
              className="h-auto w-full"
            />
          </div>

          <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-2.5 p-0 min-[900px]:absolute min-[900px]:inset-0 min-[900px]:mt-0 min-[900px]:block">
            {CHIPS.map((chip) => (
              <li
                key={chip.label}
                data-badge
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.1em] shadow-[0_8px_20px_-10px_rgba(10,15,76,0.5)] backdrop-blur-sm min-[900px]:absolute ${
                  chip.active ? "bg-[#e5ecff] text-navy" : "bg-white/45 text-navy/55"
                } ${chip.pos}`}
              >
                <span
                  className={`size-2.5 rounded-full ${chip.active ? "bg-[#2563eb]" : "bg-white/80"}`}
                  aria-hidden
                />
                {chip.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Pull-quote: larger, blue-accented, word blur reveal. */}
        <figure className="relative mx-auto mt-[clamp(48px,7vw,88px)] flex max-w-[min(100%,1100px)] flex-col items-center px-[clamp(12px,3vw,24px)] text-center">
          <span
            data-wb-q-mark
            className="pointer-events-none absolute left-0 top-0 font-[family-name:var(--font-gotham)] text-[clamp(96px,14vw,180px)] leading-none text-[#7b93f0]/85"
            aria-hidden
          >
            &ldquo;
          </span>
          <span
            data-wb-q-mark
            className="pointer-events-none absolute bottom-[-0.15em] right-0 font-[family-name:var(--font-gotham)] text-[clamp(96px,14vw,180px)] leading-none text-[#7b93f0]/85"
            aria-hidden
          >
            &rdquo;
          </span>
          <blockquote
            data-wb-quote
            className="relative max-w-[980px] px-[clamp(36px,6vw,96px)] font-[family-name:var(--font-gotham)] text-[clamp(34px,5.8vw,72px)] font-bold leading-[1.12] tracking-[-0.02em] text-navy"
          >
            {QUOTE_WORDS.map((w, i) => (
              <span key={`${w.text}-${i}`}>
                {i > 0 ? " " : null}
                <span
                  data-wb-q-word
                  className="inline-block will-change-[transform,filter,opacity]"
                >
                  <span className={w.accent ? ACCENT[w.accent] : "text-navy"}>{w.text}</span>
                </span>
              </span>
            ))}
          </blockquote>
        </figure>
      </PageRail>
    </section>
  );
}
