"use client";

import Image from "next/image";
import {
  KidsStarShineStyles,
  PlayfulStar,
  SpaceStarfield,
} from "@/components/features/kids-shared/kids-space-decor";

/** Playful space layer for the kids quiz path — reuses kids hub decor. */
export function LtKidsDecor({ cornerMascot = true }: { cornerMascot?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <KidsStarShineStyles />
      <SpaceStarfield density={1.35} sparkles shine palette="blue" />
      <PlayfulStar className="lt-kids-star absolute left-[8%] top-[12%] size-5 text-[#fde047] opacity-80" />
      <PlayfulStar className="lt-kids-star absolute right-[10%] top-[18%] size-4 text-[#93c5fd] opacity-70 [animation-delay:0.4s]" />
      <PlayfulStar className="lt-kids-star absolute bottom-[16%] left-[14%] size-6 text-[#bfdbfe] opacity-60 [animation-delay:0.9s]" />
      {cornerMascot ? (
        <div className="pointer-events-none absolute bottom-[8%] right-[6%] hidden w-[clamp(88px,14vw,128px)] min-[700px]:block">
          <Image
            src="/small-astronaut.png"
            alt=""
            width={128}
            height={128}
            className="h-auto w-full drop-shadow-[0_12px_28px_rgba(37,99,235,0.35)]"
          />
        </div>
      ) : null}
      <style>{`.lt-kids-star { animation: kids-star-shine 2.8s ease-in-out infinite; }`}</style>
    </div>
  );
}
