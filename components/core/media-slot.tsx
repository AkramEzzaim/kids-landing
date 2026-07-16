import Image from "next/image";
import { Placeholder } from "@/components/core/placeholder";

/* ============================================================
   MediaSlot — ratio-locked image slot. Until a real `src` is
   provided it shows a simple blue placeholder with an image icon.
   When `src` is set it renders the real image in the same box.
   ============================================================ */

export function MediaSlot({
  label,
  ratio = "4/5",
  src,
  alt,
  rounded = 22,
  className = "",
  priority = false,
}: {
  /** Used for alt text when `src` is provided. */
  label: string;
  /** CSS aspect-ratio, e.g. "4/5", "16/10", "21/6". */
  ratio?: string;
  /** When provided, the real image renders instead of the placeholder. */
  src?: string;
  alt?: string;
  rounded?: number;
  className?: string;
  priority?: boolean;
}) {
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
          loading={priority ? "eager" : "lazy"}
          className="object-cover"
        />
      ) : (
        <Placeholder className="absolute inset-0" iconSize={ratio === "21/8" ? 40 : 32} />
      )}
    </div>
  );
}
