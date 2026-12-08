import { useId } from "react";

const INK = "#0b0909";
const PAPER = "#fffaf4";
const PENCIL = "#2b2626";

type Pt = [number, number];

/**
 * A hand-drawn line from a to b: the points along it drift a little to either side, the way a
 * pencil wavers. Deterministic (the same seed draws the same line on server and client).
 * `offset` moves the whole line sideways; `from`/`to` draw only part of it.
 */
function wobble(a: Pt, b: Pt, { seed = 1, amp = 5, step = 22, offset = 0, from = 0, to = 1 } = {}): Pt[] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const n = Math.max(2, Math.round((len * (to - from)) / step));
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    // Pinned at the real ends, so the cone, the dark and the curtains always meet.
    const pin = from === 0 && to === 1 ? Math.sin(Math.PI * t) ** 0.35 : 1;
    const d = offset + amp * pin * (0.6 * Math.sin(t * 19 + seed) + 0.4 * Math.sin(t * 47 + seed * 2.3));
    pts.push([Math.round((a[0] + dx * t + nx * d) * 10) / 10, Math.round((a[1] + dy * t + ny * d) * 10) / 10]);
  }
  return pts;
}

const line = (pts: Pt[]) => pts.map(([x, y]) => `${x} ${y}`).join(" L");

// The two edges of the light: down from the lamp to just past the bottom of the scene.
const TOP_L: Pt = [760, 185];
const TOP_R: Pt = [840, 185];
const FOOT_L: Pt = [86, 1100];
const FOOT_R: Pt = [1514, 1100];
const EDGE_L = wobble(TOP_L, FOOT_L, { seed: 1 });
const EDGE_R = wobble(TOP_R, FOOT_R, { seed: 4 });

const CONE = `M${line(EDGE_L)} L${line([...EDGE_R].reverse())} Z`;
const CURTAIN_L = `M-4000 -4000 H801 V185 H${TOP_L[0]} L${line(EDGE_L)} H-4000 Z`;
const CURTAIN_R = `M5600 -4000 H799 V185 H${TOP_R[0]} L${line(EDGE_R)} H5600 Z`;

// Loose pencil passes just inside the light, along each edge (they travel with the curtains).
const SKETCH_L = [
  wobble(TOP_L, FOOT_L, { seed: 7, amp: 3, offset: -7, from: 0.04, to: 0.96 }),
  wobble(TOP_L, FOOT_L, { seed: 2, amp: 4, offset: -14, from: 0.3, to: 0.82 }),
];
const SKETCH_R = [
  wobble(TOP_R, FOOT_R, { seed: 5, amp: 3, offset: 7, from: 0.06, to: 0.97 }),
  wobble(TOP_R, FOOT_R, { seed: 9, amp: 4, offset: 14, from: 0.18, to: 0.7 }),
];

// The lampshade: a lopsided dome, drawn twice like a quick sketch.
const SHADE = "M654 189 C646 148 670 116 712 101 C750 88 792 86 830 91 C884 99 934 126 945 168 C948 179 946 186 940 189 C850 194 744 193 654 189 Z";
// The pull cord: from the middle of the shade, a little slack, down into my raised fist.
const CORD = "M800 190 C798 222 830 254 852 288";
const BEAD: Pt = [854, 294];

// My drawing (public/portfolio-animation-assets-expanded): a base without eyes or glasses, with
// eyes, glasses and an arm drawn over it. Every layer shares the base's 1155 × 1362 space, which
// is placed in the scene by ME_PLACE (bottom edge below the scene, so it never shows).
const ASSETS = "/portfolio-animation-assets-expanded";
export const ME_BASE = `${ASSETS}/girl-base.png`;
const ME_SCALE = 840 / 1362;
const ME_PLACE = `translate(444 270) scale(${ME_SCALE})`;
const EYE_AT: Pt[] = [
  [440, 480],
  [660, 480],
];

const r = (v: number) => Math.round(v * 100) / 100;
/** Lays a hand (100 × 125 asset, wrist at 45,105, fingers up) at the wrist, carrying on from `from`. */
function hand(from: Pt, wrist: Pt, size: number) {
  const angle = (Math.atan2(wrist[1] - from[1], wrist[0] - from[0]) * 180) / Math.PI + 90;
  return `translate(${wrist[0]} ${wrist[1]}) rotate(${r(angle)}) scale(${size}) translate(-45 -105)`;
}
// My arm: one long, jointless curve from the shoulder up past my hair to the cord.
const SHOULDER: Pt = [880, 920];
const BEND: Pt = [1030, 470];
const WRIST: Pt = [740, 130];
const ARM = `M${SHOULDER.join(" ")} Q${BEND.join(" ")} ${WRIST.join(" ")}`;
const ARM_W = 88;

/**
 * The lamp-lit stage shared by the opening and the last page: a lit cone between two black
 * curtains, my drawing standing in it holding the lamp's pull cord, and a dark layer that
 * hides all but my eyes and the cord. Its parts carry op-* classes; the page around it animates them.
 */
export default function CurtainScene() {
  const id = useId().replace(/:/g, "");
  const pencil = `pencil-${id}`;
  const beam = `beam-${id}`;
  const sketch = (pts: Pt[], i: number) => (
    <path key={i} d={`M${line(pts)}`} fill="none" stroke={PENCIL} strokeWidth={i ? 1.6 : 2.4} strokeLinecap="round" opacity={i ? 0.35 : 0.6} />
  );

  return (
    <svg className="op-scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax meet">
      <defs>
        {/* roughens line art so it reads as pencil rather than vector; the wide region leaves room for
            thick strokes, which reach well past the outline of the shape they are drawn along */}
        <filter id={pencil} x="-60%" y="-25%" width="220%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </defs>

      {/* the lit cone between the curtains, the same paper as the page beneath */}
      <path className="op-cone" d={CONE} fill={PAPER} />

      {/* me, shown only where the light falls */}
      <clipPath id={beam}>
        <path d={CONE} />
      </clipPath>
      <g clipPath={`url(#${beam})`}>
        <g className="op-sink">
          <g transform={ME_PLACE}>
            <image href={ME_BASE} width="1155" height="1362" />
            {/* glasses */}
            <path d="M305 468 Q305 407 399 406 Q490 402 497 473 Q499 568 404 570 Q309 567 305 468Z M550 473 Q550 405 648 405 Q745 404 747 470 Q745 568 649 570 Q551 568 550 473Z M497 458 Q523 441 550 458 M305 462 L286 459 M747 459 L770 454" fill="none" stroke="#555" strokeWidth="4" />
          </g>
          {/* the long arm reaching up for the cord (pulled down with it) */}
          <g className="op-pull" filter={`url(#${pencil})`}>
            <g transform={ME_PLACE} fill={PAPER} stroke={INK} strokeLinecap="round" strokeLinejoin="round">
              <path d={ARM} fill="none" stroke={INK} strokeWidth={ARM_W + 16} />
              <path d={ARM} fill="none" stroke={PAPER} strokeWidth={ARM_W} />
              <g transform={hand(BEND, WRIST, 2.6)} strokeWidth="2.5">
                <path d="M30 105 L27 82 Q13 70 20 52 L29 39 Q36 33 42 40 Q48 30 55 39 Q64 32 69 43 Q80 40 80 55 L76 78 Q70 94 61 105Z" />
                <path d="M30 52 Q47 43 54 56 Q57 65 39 68 M43 40 L43 49 M56 40 L56 52 M69 45 L69 58" fill="none" />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* pencil passes along the edges of the light, under the dark so the room is fully black */}
      <g className="op-curtain op-curtain-l">{SKETCH_L.map(sketch)}</g>
      <g className="op-curtain op-curtain-r">{SKETCH_R.map(sketch)}</g>

      {/* the dark: lifts when the cord is pulled */}
      <path className="op-dark" d={CONE} fill={INK} stroke={INK} strokeWidth="6" />

      {/* the curtains: plain black, with hand-drawn edges */}
      <g className="op-curtain op-curtain-l">
        <path d={CURTAIN_L} fill={INK} />
      </g>
      <g className="op-curtain op-curtain-r">
        <path d={CURTAIN_R} fill={INK} />
      </g>

      {/* my eyes: above the dark, so in the dark room they are all that shows */}
      <g className="op-sink">
        <g transform={ME_PLACE}>
          <g className="op-eyes">
            {EYE_AT.map(([x, y]) => (
              <g key={x}>
                {/* the whites only show against the dark; in the light they match my face */}
                <ellipse cx={x} cy={y + 2} rx="50" ry="56" fill={PAPER} />
                {/* upper lid line and lashes */}
                <g transform={`translate(${x} ${y})`} fill="none" stroke="#252525" strokeLinecap="round">
                  <path d="M-76 25 Q-58 -54 0 -53 Q57 -55 76 20" strokeWidth="6" />
                  <path d="M-57 -23 l-15 -13 M-39 -40 l-10 -16 M-15 -50 l-4 -17" strokeWidth="5" />
                </g>
              </g>
            ))}
            <g className="op-pupils">
              {EYE_AT.map(([x, y]) => (
                <g key={x}>
                  <ellipse cx={x} cy={y} rx="42" ry="48" fill="#252525" />
                  <circle cx={x + 14} cy={y - 18} r="10" fill={PAPER} />
                </g>
              ))}
            </g>
          </g>
          {/* closed: the lids from the asset pack, shown instead of the open eyes for a blink */}
          <g className="op-lids" fill="none" stroke="#252525" strokeWidth="6" strokeLinecap="round">
            {EYE_AT.map(([x, y]) => (
              <path key={x} transform={`translate(${x} ${y})`} d="M-76 0 Q0 48 76 0 M-55 14 l-10 15 M-30 25 l-5 15" />
            ))}
          </g>
        </g>
      </g>

      {/* the lamp and its pull cord */}
      <g className="op-rise">
        {/* black above the lamp, so the light only ever opens downwards */}
        <rect x="-4000" y="-4000" width="9600" height="4150" fill={INK} />
        <g className="op-lamp" filter={`url(#${pencil})`}>
          <path d="M801 90 C797 40 803 -20 800 -4000" fill="none" stroke={PAPER} strokeWidth="3" />
          <path d={SHADE} fill={INK} stroke={PAPER} strokeWidth="4.5" strokeLinejoin="round" />
          <path d={SHADE} fill="none" stroke={PAPER} strokeWidth="1.6" opacity=".6" transform="translate(3 -2.5) rotate(-.6 800 140)" />
        </g>
        <g className="op-pull">
          <g className="op-cord" filter={`url(#${pencil})`}>
            <path d={CORD} fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d={CORD} fill="none" stroke={PAPER} strokeWidth="3" strokeLinecap="round" />
            <circle cx={BEAD[0]} cy={BEAD[1]} r="10" fill={INK} stroke={PAPER} strokeWidth="3.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}
