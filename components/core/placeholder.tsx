import { LuImage } from "react-icons/lu";

/** Simple blue block with a centered image icon — stands in for real photography. */
export function Placeholder({
  className = "",
  iconSize = 32,
  style,
}: {
  className?: string;
  iconSize?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-primary ${className}`}
      style={style}
      aria-hidden
    >
      <LuImage size={iconSize} className="text-white/55" />
    </div>
  );
}
