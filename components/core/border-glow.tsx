"use client";

import {
  useRef,
  useCallback,
  useState,
  useEffect,
  type CSSProperties,
  type ReactNode,
  type PointerEvent,
} from "react";

export interface BorderGlowProps {
  children?: ReactNode;
  className?: string;
  /** Light surfaces (frosted cards); dark is the original demo look. */
  tone?: "light" | "dark";
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
}

function parseHSL(hslStr: string): { h: number; s: number; l: number } {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 40, s: 80, l: 80 };
  return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
}

function buildBoxShadow(glowColor: string, intensity: number): string {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const layers: [number, number, number, number, number, boolean][] = [
    [0, 0, 0, 1, 100, true],
    [0, 0, 1, 0, 60, true],
    [0, 0, 3, 0, 50, true],
    [0, 0, 6, 0, 40, true],
    [0, 0, 15, 0, 30, true],
    [0, 0, 25, 2, 20, true],
    [0, 0, 50, 2, 10, true],
    [0, 0, 1, 0, 60, false],
    [0, 0, 3, 0, 50, false],
    [0, 0, 6, 0, 40, false],
    [0, 0, 15, 0, 30, false],
    [0, 0, 25, 2, 20, false],
    [0, 0, 50, 2, 10, false],
  ];
  return layers
    .map(([x, y, blur, spread, alpha, inset]) => {
      const a = Math.min(alpha * intensity, 100);
      return `${inset ? "inset " : ""}${x}px ${y}px ${blur}px ${spread}px hsl(${base} / ${a}%)`;
    })
    .join(", ");
}

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInCubic(x: number) {
  return x * x * x;
}

interface AnimateOpts {
  start?: number;
  end?: number;
  duration?: number;
  delay?: number;
  ease?: (t: number) => number;
  onUpdate: (v: number) => void;
  onEnd?: () => void;
}

function animateValue({
  start = 0,
  end = 100,
  duration = 1000,
  delay = 0,
  ease = easeOutCubic,
  onUpdate,
  onEnd,
}: AnimateOpts) {
  const t0 = performance.now() + delay;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(elapsed / duration, 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  setTimeout(() => requestAnimationFrame(tick), delay);
}

const GRADIENT_POSITIONS = [
  "80% 55%",
  "69% 34%",
  "8% 6%",
  "41% 38%",
  "86% 85%",
  "82% 18%",
  "51% 4%",
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildMeshGradients(colors: string[]): string[] {
  const gradients: string[] = [];
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    gradients.push(`radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`);
  }
  gradients.push(`linear-gradient(${colors[0]} 0 100%)`);
  return gradients;
}

export function BorderGlow({
  children,
  className = "",
  tone = "dark",
  edgeSensitivity,
  glowColor,
  backgroundColor,
  borderRadius = 28,
  glowRadius,
  glowIntensity,
  coneSpread,
  animated = false,
  colors,
  fillOpacity,
}: BorderGlowProps) {
  const isLight = tone === "light";
  const resolvedEdgeSensitivity = edgeSensitivity ?? (isLight ? 22 : 30);
  const resolvedGlowColor = glowColor ?? (isLight ? "221 83 58" : "40 80 80");
  const resolvedBackground = backgroundColor ?? (isLight ? "transparent" : "#120F17");
  const resolvedGlowRadius = glowRadius ?? (isLight ? 28 : 40);
  const resolvedGlowIntensity = glowIntensity ?? (isLight ? 1.35 : 1);
  const resolvedConeSpread = coneSpread ?? (isLight ? 32 : 25);
  const resolvedColors =
    colors ?? (isLight ? ["#2563eb", "#7da0ff", "#d9e4fc"] : ["#c084fc", "#f472b6", "#38bdf8"]);
  const resolvedFillOpacity = fillOpacity ?? (isLight ? 0.65 : 0.5);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorAngle, setCursorAngle] = useState(45);
  const [edgeProximity, setEdgeProximity] = useState(0);
  const [sweepActive, setSweepActive] = useState(false);

  const getCenterOfElement = useCallback((el: HTMLElement) => {
    const { width, height } = el.getBoundingClientRect();
    return [width / 2, height / 2] as const;
  }, []);

  const getEdgeProximity = useCallback(
    (el: HTMLElement, x: number, y: number) => {
      const [cx, cy] = getCenterOfElement(el);
      const dx = x - cx;
      const dy = y - cy;
      let kx = Infinity;
      let ky = Infinity;
      if (dx !== 0) kx = cx / Math.abs(dx);
      if (dy !== 0) ky = cy / Math.abs(dy);
      return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
    },
    [getCenterOfElement],
  );

  const getCursorAngle = useCallback(
    (el: HTMLElement, x: number, y: number) => {
      const [cx, cy] = getCenterOfElement(el);
      const dx = x - cx;
      const dy = y - cy;
      if (dx === 0 && dy === 0) return 0;
      const radians = Math.atan2(dy, dx);
      let degrees = radians * (180 / Math.PI) + 90;
      if (degrees < 0) degrees += 360;
      return degrees;
    },
    [getCenterOfElement],
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setEdgeProximity(getEdgeProximity(card, x, y));
      setCursorAngle(getCursorAngle(card, x, y));
    },
    [getEdgeProximity, getCursorAngle],
  );

  useEffect(() => {
    if (!animated) return;
    const angleStart = 110;
    const angleEnd = 465;
    setSweepActive(true);
    setCursorAngle(angleStart);

    animateValue({ duration: 500, onUpdate: (v) => setEdgeProximity(v / 100) });
    animateValue({
      ease: easeInCubic,
      duration: 1500,
      end: 50,
      onUpdate: (v) => {
        setCursorAngle((angleEnd - angleStart) * (v / 100) + angleStart);
      },
    });
    animateValue({
      ease: easeOutCubic,
      delay: 1500,
      duration: 2250,
      start: 50,
      end: 100,
      onUpdate: (v) => {
        setCursorAngle((angleEnd - angleStart) * (v / 100) + angleStart);
      },
    });
    animateValue({
      ease: easeInCubic,
      delay: 2500,
      duration: 1500,
      start: 100,
      end: 0,
      onUpdate: (v) => setEdgeProximity(v / 100),
      onEnd: () => setSweepActive(false),
    });
  }, [animated]);

  const colorSensitivity = resolvedEdgeSensitivity + 20;
  const isVisible = isHovered || sweepActive;
  const borderOpacity = isVisible
    ? Math.max(0, (edgeProximity * 100 - colorSensitivity) / (100 - colorSensitivity))
    : isLight
      ? 0.22
      : 0;
  const glowOpacity = isVisible
    ? Math.max(0, (edgeProximity * 100 - resolvedEdgeSensitivity) / (100 - resolvedEdgeSensitivity))
    : 0;

  const meshGradients = buildMeshGradients(resolvedColors);
  const borderBg = meshGradients.map((g) => `${g} border-box`);
  const fillBg = meshGradients.map((g) => `${g} padding-box`);
  const angleDeg = `${cursorAngle.toFixed(3)}deg`;

  const fillMaskStyle: CSSProperties = {
    maskImage: [
      "linear-gradient(to bottom, black, black)",
      "radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)",
      "radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)",
      "radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)",
      "radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)",
      "radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)",
      `conic-gradient(from ${angleDeg} at center, transparent 5%, black 15%, black 85%, transparent 95%)`,
    ].join(", "),
    WebkitMaskImage: [
      "linear-gradient(to bottom, black, black)",
      "radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)",
      "radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)",
      "radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)",
      "radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)",
      "radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)",
      `conic-gradient(from ${angleDeg} at center, transparent 5%, black 15%, black 85%, transparent 95%)`,
    ].join(", "),
    maskComposite: "subtract, add, add, add, add, add",
    WebkitMaskComposite: "source-out, source-over, source-over, source-over, source-over, source-over",
  };

  const fillBlendMode = isLight ? "normal" : "soft-light";
  const glowBlendMode = isLight ? "normal" : "plus-lighter";

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className={`relative isolate grid ${
        isLight ? "border border-[rgba(123,164,255,0.28)]" : "border border-white/15"
      } ${className}`}
      style={{
        background: resolvedBackground,
        borderRadius: `${borderRadius}px`,
        transform: "translate3d(0, 0, 0.01px)",
        boxShadow: isLight
          ? undefined
          : "rgba(0,0,0,0.1) 0 1px 2px, rgba(0,0,0,0.1) 0 2px 4px, rgba(0,0,0,0.1) 0 4px 8px, rgba(0,0,0,0.1) 0 8px 16px, rgba(0,0,0,0.1) 0 16px 32px, rgba(0,0,0,0.1) 0 32px 64px",
      }}
    >
      <div
        className="absolute inset-0 -z-[1] rounded-[inherit]"
        style={{
          border: "1px solid transparent",
          background: [
            `linear-gradient(${isLight ? "transparent" : resolvedBackground} 0 100%) padding-box`,
            "linear-gradient(rgb(255 255 255 / 0%) 0% 100%) border-box",
            ...borderBg,
          ].join(", "),
          opacity: borderOpacity,
          maskImage: `conic-gradient(from ${angleDeg} at center, black ${resolvedConeSpread}%, transparent ${resolvedConeSpread + 15}%, transparent ${100 - resolvedConeSpread - 15}%, black ${100 - resolvedConeSpread}%)`,
          WebkitMaskImage: `conic-gradient(from ${angleDeg} at center, black ${resolvedConeSpread}%, transparent ${resolvedConeSpread + 15}%, transparent ${100 - resolvedConeSpread - 15}%, black ${100 - resolvedConeSpread}%)`,
          transition: isVisible ? "opacity 0.25s ease-out" : "opacity 0.75s ease-in-out",
        }}
      />

      <div
        className="absolute inset-0 -z-[1] rounded-[inherit]"
        style={{
          border: "1px solid transparent",
          background: fillBg.join(", "),
          ...fillMaskStyle,
          opacity: borderOpacity * resolvedFillOpacity,
          mixBlendMode: fillBlendMode,
          transition: isVisible ? "opacity 0.25s ease-out" : "opacity 0.75s ease-in-out",
        }}
      />

      <span
        className="pointer-events-none absolute z-[1] rounded-[inherit]"
        style={{
          inset: `${-resolvedGlowRadius}px`,
          maskImage: `conic-gradient(from ${angleDeg} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,
          WebkitMaskImage: `conic-gradient(from ${angleDeg} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,
          opacity: glowOpacity,
          mixBlendMode: glowBlendMode,
          transition: isVisible ? "opacity 0.25s ease-out" : "opacity 0.75s ease-in-out",
        }}
      >
        <span
          className="absolute rounded-[inherit]"
          style={{
            inset: `${resolvedGlowRadius}px`,
            boxShadow: buildBoxShadow(resolvedGlowColor, resolvedGlowIntensity),
          }}
        />
      </span>

      <div className="relative z-[1] flex flex-col overflow-auto">{children}</div>
    </div>
  );
}

export default BorderGlow;
