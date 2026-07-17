import Image from "next/image";

/**
 * Bridgeway wordmark — real brand SVG from public/.
 * `dark` theme → white wordmark for dark headers (logo-dark.svg).
 * `light` theme → navy wordmark for light headers (logo-light.png).
 */
export function Logo({
  height = 30,
  theme = "dark",
}: {
  height?: number;
  theme?: "dark" | "light";
}) {
  const src = theme === "light" ? "/logo-light.png" : "/logo-dark.svg";
  return (
    <Image
      src={src}
      alt="Bridgeway"
      width={Math.round((323 / 77) * height)}
      height={height}
      priority
      style={{ display: "block" }}
    />
  );
}
