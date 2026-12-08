import type { CSSProperties } from "react";

type Glyph = { d: string; w: number };

// Hand-drawn strokes on a 150-unit tall grid.
const GLYPHS: Record<string, Glyph> = {
  J: { w: 108, d: "M44 12 L106 6 M78 10 L80 98 Q78 146 42 144 Q12 141 8 106" },
  I: { w: 22, d: "M8 8 L14 144" },
  A: { w: 104, d: "M8 145 Q24 60 48 12 Q56 2 64 14 Q84 60 98 142 M26 98 L86 94" },
  N: { w: 100, d: "M14 144 L8 10 L90 138 L94 8" },
  G: { w: 104, d: "M90 34 Q70 4 42 14 Q6 32 10 86 Q16 146 60 142 Q98 138 94 90 L62 92" },
  H: { w: 96, d: "M8 10 L16 144 M84 6 L90 140 M14 82 L86 72" },
  E: { w: 92, d: "M86 10 L12 14 L16 142 L90 136 M16 78 L72 72" },
  W: { w: 130, d: "M6 12 L34 142 L62 54 L94 142 L122 8" },
  B: { w: 92, d: "M14 8 L16 144 M14 10 Q86 2 82 40 Q78 74 18 76 Q96 72 90 112 Q84 146 16 142" },
  O: { w: 104, d: "M54 10 Q8 12 10 80 Q14 146 56 142 Q98 138 96 74 Q94 8 50 14" },
  U: { w: 96, d: "M10 8 L12 96 Q14 144 50 142 Q88 140 86 96 L88 6" },
  T: { w: 100, d: "M6 12 L96 8 M50 10 L54 144" },
  M: { w: 124, d: "M10 144 L14 10 L62 96 L108 8 L114 142" },
  C: { w: 96, d: "M88 30 Q66 4 40 14 Q6 30 10 82 Q14 144 56 142 Q80 140 92 116" },
  X: { w: 104, d: "M8 10 L96 142 M94 8 L10 144" },
  P: { w: 88, d: "M14 8 L16 144 M14 10 Q84 4 80 42 Q76 80 16 78" },
  S: { w: 92, d: "M84 26 Q66 4 40 10 Q8 18 14 46 Q20 70 50 76 Q86 84 84 112 Q80 146 44 142 Q16 140 6 116" },
  R: { w: 94, d: "M14 8 L16 144 M14 10 Q84 4 80 42 Q76 78 18 78 L88 142" },
  ".": { w: 24, d: "M10 134 L14 138" },
  "0": { w: 96, d: "M50 10 Q8 14 10 78 Q12 144 50 142 Q90 140 88 76 Q86 8 46 14" },
  "1": { w: 54, d: "M8 38 L38 8 L40 144" },
  "2": { w: 96, d: "M12 40 Q20 6 52 8 Q88 12 84 48 Q78 82 10 142 L90 138" },
  "3": { w: 92, d: "M12 24 Q40 2 70 12 Q92 26 78 52 Q66 72 40 74 Q90 74 88 108 Q84 146 44 142 Q16 140 6 118" },
  "4": { w: 100, d: "M70 144 L66 8 L8 100 L96 96" },
  "5": { w: 92, d: "M84 10 L20 12 L14 70 Q40 56 64 64 Q92 76 86 110 Q78 146 40 142 Q16 138 8 120" },
  "6": { w: 96, d: "M80 18 Q60 4 40 12 Q8 30 10 90 Q14 144 52 142 Q90 140 86 100 Q82 66 48 68 Q18 72 12 100" },
  "7": { w: 92, d: "M8 12 L86 8 Q56 60 40 144" },
  "8": { w: 92, d: "M46 72 Q12 64 14 38 Q18 8 46 8 Q78 8 78 38 Q76 64 46 72 Q8 80 10 112 Q14 144 48 142 Q86 140 84 108 Q80 78 46 72" },
  "9": { w: 94, d: "M82 52 Q76 82 46 80 Q12 76 12 44 Q14 10 48 8 Q84 8 84 50 L80 144" },
};

const TILT = [-5, 3, -3, 4, -2, 5, -4];
const DROP = [16, 4, 10, 0, 8, 4, 18];
const GAP = 58;
const SPACE = 46;

/** Pen-down strokes of a glyph: each "M" starts a new one. */
const strokes = (d: string) => d.split(/(?=M)/).map((part) => part.trim());

export default function CrayonText({
  text,
  id,
  className,
  color = "var(--crayon)",
  draw = false,
  weight = 40,
  strokeOffset = 0,
  variant = 0,
}: {
  text: string;
  id: string;
  className?: string;
  color?: string;
  /** Draw each stroke in order, as CSS plays the `crayon-draw` animation (see globals.css). */
  draw?: boolean;
  /** Stroke thickness on the 150-unit glyph grid. */
  weight?: number;
  /** Start the draw order this many strokes late (to follow another drawn word). */
  strokeOffset?: number;
  /** Shifts which tilt and drop each letter gets, so single letters drawn apart don't all lean alike. */
  variant?: number;
}) {
  let x = 40;
  let stroke = strokeOffset;
  const letters = [...text].flatMap((char, i) => {
    if (char === " ") {
      x += SPACE;
      return [];
    }
    const glyph = GLYPHS[char];
    const at = x;
    x += glyph.w + GAP;
    const tilt = TILT[(i + variant) % TILT.length];
    const transform = `translate(${at} ${40 + DROP[(i + variant) % DROP.length]}) rotate(${tilt} ${glyph.w / 2} 75)`;
    if (!draw) return [<path key={i} d={glyph.d} transform={transform} />];
    return strokes(glyph.d).map((d, j) => (
      <path
        key={`${i}-${j}`}
        d={d}
        transform={transform}
        pathLength={1}
        style={{ "--stroke": stroke++ } as CSSProperties}
      />
    ));
  });
  const width = x - GAP + 40;

  return (
    <svg
      className={`${className ?? ""}${draw ? " crayon-draw" : ""}`}
      viewBox={`0 0 ${width} 250`}
      aria-hidden="true"
      fill="none"
      stroke={color}
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <filter id={id} filterUnits="userSpaceOnUse" x="-20" y="-20" width={width + 40} height="290">
        <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="4" result="wave" />
        <feDisplacementMap in="SourceGraphic" in2="wave" scale="11" result="wobbly" />
        <feTurbulence type="fractalNoise" baseFrequency="0.2" numOctaves="4" seed="8" result="grain" />
        <feDisplacementMap in="wobbly" in2="grain" scale="12" result="rough" />
        {/* Punch paper-tooth holes through the stroke. */}
        <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 6" result="tooth" />
        <feComposite in="rough" in2="tooth" operator="in" />
      </filter>
      <g filter={`url(#${id})`}>{letters}</g>
    </svg>
  );
}
