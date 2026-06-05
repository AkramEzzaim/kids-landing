import Image from "next/image";

/**
 * Bridgeway wordmark — real brand SVG from public/ (white version for the dark
 * header). `logo-dark.svg` is the white wordmark + swoosh in one path set.
 */
export function Logo({ height = 30 }: { height?: number }) {
  return (
    <Image
      src="/logo-dark.svg"
      alt="Bridgeway"
      width={Math.round((323 / 77) * height)}
      height={height}
      priority
      style={{ display: "block" }}
    />
  );
}
