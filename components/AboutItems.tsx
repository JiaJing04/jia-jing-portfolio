"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Item = {
  id: string;
  label: string;
  note: ReactNode;
  /** A coloured sketch in public/personal-sketches (transparent background), cropped tight to the object. */
  photo: { src: string; width: number; height: number };
  /** Where it sits on the scrapbook page: left/top in % of the page, width in % of the page width. */
  x: number;
  y: number;
  w: number;
  /** Tilt in degrees. */
  r: number;
  /** Which side of the item the note opens on. */
  noteAt: "below" | "above";
  /** Paint order: higher sits on top where items overlap. */
  z?: number;
};

// Two loose rows: the soufflé, Milo and chips up top; camera, AirPods and town hall below.
const items: Item[] = [
  {
    id: "coffee",
    label: "Soufflé pancakes",
    note: "cafe hopping is my favourite weekend plan",
    photo: { src: "/personal-sketches/souffle-pancakes.png", width: 590, height: 500 },
    x: 8, y: 18, w: 40, r: -3,
    noteAt: "below", z: 1,
  },
  {
    id: "milo",
    label: "Cup of Milo",
    note: "milo should sponsor me",
    photo: { src: "/personal-sketches/milo.png", width: 320, height: 550 },
    x: 55, y: 9, w: 17, r: 7,
    noteAt: "below", z: 3,
  },
  {
    id: "snacks",
    label: "Bag of chips",
    note: "i always carry snacks. want some?",
    photo: { src: "/personal-sketches/lays.png", width: 450, height: 465 },
    x: 70, y: 24, w: 26, r: 8,
    noteAt: "below", z: 2,
  },
  {
    id: "camera",
    label: "Camera",
    note: "loves capturing the little things in life",
    photo: { src: "/personal-sketches/canon-g1x.png", width: 530, height: 400 },
    x: 0, y: 62, w: 33, r: -5,
    noteAt: "above", z: 3,
  },
  {
    id: "airpods",
    label: "AirPods",
    note: "music on 24/7, there's always a song playing in my ears",
    photo: { src: "/personal-sketches/airpods.png", width: 380, height: 400 },
    x: 34, y: 66, w: 20, r: 4,
    noteAt: "above", z: 4,
  },
  {
    id: "coins",
    label: "Clash of Clans town hall",
    note: "proud owner of a town hall 19 village in Clash of Clans",
    photo: { src: "/personal-sketches/townhall-19.png", width: 460, height: 459 },
    x: 63, y: 60, w: 27, r: 0,
    noteAt: "above", z: 2,
  },
];

/** The page is 1 wide by this tall (matches .board's aspect-ratio). */
const BOARD_RATIO = 0.84;

/**
 * Where a note's tail should touch its item, in % of the page width (cqw):
 * the middle of the item's top or bottom edge, after its tilt and the lift it gets while open
 * (translateY(-6%) scale(1.06) from 50% 90%, see .board-item button in globals.css).
 */
function noteAnchor({ x, y, w, r, photo, noteAt }: Item) {
  const h = (w * photo.height) / photo.width;
  const cx = x + w / 2;
  const cy = y * BOARD_RATIO + h / 2;
  const edge = noteAt === "below" ? 0.5 : -0.5;
  const lifted = 0.4 * h + 1.06 * (edge - 0.4) * h - 0.06 * h;
  const rad = (r * Math.PI) / 180;
  return { ax: +(cx - Math.sin(rad) * lifted).toFixed(2), ay: +(cy + Math.cos(rad) * lifted).toFixed(2) };
}

export default function AboutItems() {
  const [open, setOpen] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  // Play the entrance once, when the page first scrolls into view.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!boardRef.current?.contains(event.target as Node)) setOpen(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`about-spread${shown ? " is-in" : ""}`} ref={sectionRef}>
      <h2 className="pj-title about-heading">About me</h2>

      <div className="about-copy">
        <p className="about-bio">
          hi! i&apos;m jia jing, a cs graduate from monash university.
        </p>
        <p className="about-bio">
          i&apos;m drawn to backend services, distributed systems, and the little details that make
          everything work together.
        </p>
        <p className="about-bio">side quests: café hopping and photo taking.</p>
      </div>

      <div className="board" ref={boardRef}>
        <svg className="board-doodles" viewBox="0 0 100 84" aria-hidden="true">
          {/* sparkles by the soufflé */}
          <path className="doodle-sparkle" d="M11 5q.6 3.4 4 4q-3.4.6-4 4q-.6-3.4-4-4q3.4-.6 4-4z M5.5 11.5q.3 1.8 2.2 2.2q-1.9.4-2.2 2.2q-.3-1.8-2.2-2.2q1.9-.4 2.2-2.2z" />
          {/* little "pop" marks */}
          <path className="doodle-tick" d="M52 4l1.5 2.6M49.5 7.5l2.8 1 M94 14l-1.8 2.4M97 18l-2.8 1M96.5 21.5h-3 M9.5 48.5l1.2 2.6M14 47l.2 2.8 M88 48l-1.2 2.6M92 50.5l-2.6 1.4M92.5 54.5h-3" />
        </svg>

        <ul className="board-items">
          {items.map((item, index) => (
            <li
              key={item.id}
              className={`board-item${open === item.id ? " is-open" : ""}`}
              style={
                {
                  "--x": `${item.x}%`,
                  "--y": `${item.y}%`,
                  "--w": `${item.w}%`,
                  "--r": `${item.r}deg`,
                  "--i": index,
                  zIndex: open === item.id ? 20 : item.z ?? 1,
                } as CSSProperties
              }
            >
              <button
                type="button"
                aria-label={item.label}
                aria-expanded={open === item.id}
                aria-controls={`note-${item.id}`}
                onClick={() => setOpen(open === item.id ? null : item.id)}
              >
                <Image src={item.photo.src} width={item.photo.width} height={item.photo.height} alt="" sizes="200px" />
              </button>
            </li>
          ))}
        </ul>

        {/* Notes sit on the page itself (not inside the tilted items), so they stay upright and on the page. */}
        {items.map((item) => {
          const { ax, ay } = noteAnchor(item);
          return (
            <div
              key={item.id}
              id={`note-${item.id}`}
              className={`love-note note-${item.noteAt}`}
              hidden={open !== item.id}
              style={{ "--ax": ax, "--ay": ay } as CSSProperties}
            >
              <span className="bubble-shape">{item.note}</span>
            </div>
          );
        })}

      </div>
    </div>
  );
}
