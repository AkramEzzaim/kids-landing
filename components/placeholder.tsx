/**
 * Labeled navy→deep-navy gradient block standing in for real imagery.
 * Never use stock photos — real images get placed in Figma. The label +
 * dimensions read as intentional and screenshot cleanly.
 */
export function Placeholder({
  label,
  w,
  h,
  radius = 24,
  className,
  style,
}: {
  label: string;
  w?: number | string;
  h?: number | string;
  radius?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        width: w ?? "100%",
        height: h ?? "100%",
        borderRadius: radius,
        background:
          "linear-gradient(150deg, #0a0f4c 0%, #00053e 100%)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      {/* faint periwinkle grid texture — quiet "blueprint" depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(197,200,236,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(197,200,236,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div style={{ textAlign: "center", position: "relative" }}>
        <div
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#c5c8ec",
          }}
        >
          {label}
        </div>
        {(w || h) && (
          <div
            style={{
              marginTop: 6,
              fontSize: 10,
              letterSpacing: "0.1em",
              color: "rgba(197,200,236,0.5)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {typeof w === "number" ? w : "auto"} ×{" "}
            {typeof h === "number" ? h : "auto"}
          </div>
        )}
      </div>
    </div>
  );
}
