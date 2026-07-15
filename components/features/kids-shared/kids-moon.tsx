import Image from "next/image";
import { OrbitRing } from "@/components/features/kids-shared/kids-space-decor";

/** Bump when replacing the moon asset — busts Next/Image and browser cache. */
export const KIDS_MOON_VERSION = 2;

export const KIDS_MOON_SRC = `/kids/illustrations/moon_white.png?v=${KIDS_MOON_VERSION}`;

const MOON_SIZE = 512;

type KidsMoonProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  variant?: "scroll" | "hero";
};

/**
 * Shared moon asset — uses mix-blend-screen so the baked-in black matte
 * disappears on blue section backgrounds instead of showing a dark box.
 */
export function KidsMoon({
  className = "",
  imageClassName = "",
  priority = false,
  sizes = "(max-width: 899px) 22vw, 280px",
  variant = "scroll",
}: KidsMoonProps) {
  const isHero = variant === "hero";

  return (
    <div
      className={`relative ${isHero ? "flex w-full items-center justify-center" : ""} ${className}`}
    >
      {isHero ? (
        <>
          <div
            className="pointer-events-none absolute size-[min(82vw,540px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.42)_0%,rgba(191,219,254,0.22)_42%,transparent_68%)]"
            aria-hidden
          />
          <OrbitRing className="pointer-events-none absolute -right-[4%] top-[6%] h-[min(30vw,210px)] w-[min(30vw,210px)] text-white/30 max-[899px]:-right-[2%]" />
          <OrbitRing className="pointer-events-none absolute -left-[6%] bottom-[12%] h-[min(22vw,150px)] w-[min(22vw,150px)] rotate-[28deg] text-[#bfdbfe]/35 max-[899px]:hidden" />
        </>
      ) : null}

      <Image
        src={KIDS_MOON_SRC}
        alt=""
        width={MOON_SIZE}
        height={MOON_SIZE}
        priority={priority}
        sizes={sizes}
        className={`relative z-[1] h-auto w-full mix-blend-screen select-none ${
          isHero
            ? "max-h-[min(58vh,500px)] w-[min(64vw,460px)] drop-shadow-[0_0_56px_rgba(255,255,255,0.5)]"
            : "opacity-90 drop-shadow-[0_20px_40px_rgba(10,15,76,0.2)]"
        } ${imageClassName}`}
      />
    </div>
  );
}
