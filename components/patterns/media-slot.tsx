import Image from "next/image";

/* ============================================================
   MediaSlot — a ratio-locked image slot that ANIMATES NOW, swaps photos
   LATER with zero layout shift. Until a real `src` is provided it shows a
   navy→blue gradient placeholder with a shimmer sweep + label (the house
   asset-handoff convention, richer than <Placeholder>). When `src` is set
   it renders the real image filling the same reserved box.

   Navy + blue only, no black. Reveal-safe: it's static visible content.
   ============================================================ */

export function MediaSlot({
  label,
  ratio = "4/5",
  src,
  alt,
  tone = "dark",
  rounded = 22,
  className = "",
  priority = false,
}: {
  /** Caption shown on the placeholder, e.g. "Hero — adult learner". */
  label: string;
  /** CSS aspect-ratio, e.g. "4/5", "16/10", "21/6". */
  ratio?: string;
  /** When provided, the real image renders instead of the placeholder. */
  src?: string;
  alt?: string;
  /** Placeholder gradient family. */
  tone?: "dark" | "blue";
  rounded?: number;
  className?: string;
  priority?: boolean;
}) {
  const placeholderBg =
    tone === "blue"
      ? "linear-gradient(135deg,#16245f 0%,#1d3fd6 52%,#2d5bff 100%)"
      : "linear-gradient(135deg,#0a0f4c 0%,#101a5e 48%,#1d3fd6 100%)";

  return (
    <div
      className={`media-slot relative overflow-hidden ${className}`}
      style={{ aspectRatio: ratio, borderRadius: rounded }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? label}
          fill
          sizes="(max-width: 900px) 92vw, 50vw"
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0" style={{ background: placeholderBg }} aria-hidden>
          {/* faint blueprint grid */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgba(197,200,236,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(197,200,236,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* shimmer sweep */}
          <div className="media-shimmer pointer-events-none absolute inset-0" />
          {/* label */}
          <div className="absolute inset-x-3.5 bottom-3 flex flex-wrap items-center gap-2 font-[family-name:var(--font-inter)] text-[13px] font-semibold text-[#cdd9ff]">
            <span className="inline-block size-2 rounded-full bg-[#4d7cff] shadow-[0_0_10px_2px_rgba(77,124,255,0.7)]" />
            {label}
            <small className="w-full font-medium uppercase tracking-[0.09em] text-[10px] text-[#90a6e0]">
              placeholder · {ratio}
            </small>
          </div>
        </div>
      )}

      <style>{`
        .media-shimmer {
          background: linear-gradient(110deg, transparent 30%, rgba(123,164,255,0.22) 50%, transparent 70%);
          transform: translateX(-120%);
          animation: media-sweep 2.6s ease-in-out infinite;
        }
        @keyframes media-sweep { to { transform: translateX(120%); } }
        @media (prefers-reduced-motion: reduce) {
          .media-shimmer { animation: none; }
        }
      `}</style>
    </div>
  );
}
