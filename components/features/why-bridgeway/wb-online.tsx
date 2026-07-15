"use client";

import Image from "next/image";
import { PageRail } from "@/components/core/page-rail";
import { CaretScrub } from "@/components/core/caret-scrub";
import { WbCtaRow, WB_SUBTITLE_STYLE, WB_SUBTITLE_SIZE } from "./wb-shared";
import { useMotionMedia, pointerParallax } from "@/lib/motion";
import { useWbScrollFx, deviceScaleScrub, badgeHoverBurst } from "./wb-motion";

type Chip = { label: string; active: boolean; pos: string };

const CHIPS: Chip[] = [
  { label: "Course-centered", active: true, pos: "min-[900px]:left-[38%] min-[900px]:top-[1%]" },
  { label: "Course access", active: true, pos: "min-[900px]:left-[1%] min-[900px]:top-[34%]" },
  { label: "Clearer connection", active: false, pos: "min-[900px]:right-[1%] min-[900px]:top-[52%]" },
  { label: "Follow-through", active: false, pos: "min-[900px]:left-[15%] min-[900px]:bottom-[8%]" },
];

export function WbOnline() {
  const ref = useWbScrollFx<HTMLElement>();

  // Device zoom (scrubbed) + cursor parallax + badges that burst on hover.
  useMotionMedia(ref, {
    desktop: () => {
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

  return (
    <section
      ref={ref}
      className="relative z-[1] overflow-hidden rounded-t-[var(--radius-section)] rounded-b-none pt-[clamp(72px,9vw,110px)] pb-[clamp(12px,2vw,28px)] text-white [background:radial-gradient(130%_85%_at_50%_10%,#3f72ff_0%,#1e43cf_38%,#c9d8ff_82%,#ffffff_100%)]"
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
          className="relative mt-[clamp(96px,14vw,180px)] w-full max-w-[1100px]"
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
      </PageRail>
    </section>
  );
}
