"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import CurtainScene, { ME_BASE } from "@/components/CurtainScene";

/** When the curtains start to part, and when the overlay is gone (ms from load). */
const LEAVE_AT = 5000;
const LEAVE_FOR = 1400;

/** Tells the first page to play its entrance: the curtains are parting. */
function reveal() {
  (window as unknown as { __opRevealed?: boolean }).__opRevealed = true;
  window.dispatchEvent(new Event("opening:reveal"));
}

/**
 * The opening, laid over the first page: a dark room where a pair of eyes looks left and
 * right, a light cord is pulled, and the light comes on over me between two black curtains.
 * Then I sink, the curtains part, the lamp rises, and the first page is underneath.
 * Click, tap or any key skips ahead.
 */
export default function Opening() {
  const [phase, setPhase] = useState<"play" | "leave" | "gone">("play");
  const leaving = useRef(false);
  // Fetch my drawing straight away, so it is there when the light comes on.
  preload(ME_BASE, { as: "image" });

  useEffect(() => {
    const root = document.documentElement;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      reveal();
      return;
    }

    // Always start on the first page, with the page held still under the overlay.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    root.style.overflow = "hidden";

    const timers: number[] = [];
    const leave = () => {
      if (leaving.current) return;
      leaving.current = true;
      setPhase("leave");
      reveal();
      timers.push(
        window.setTimeout(() => {
          setPhase("gone");
          root.style.overflow = "";
        }, LEAVE_FOR),
      );
    };

    timers.push(window.setTimeout(leave, LEAVE_AT));
    window.addEventListener("pointerdown", leave);
    window.addEventListener("keydown", leave);
    window.addEventListener("wheel", leave, { passive: true });

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", leave);
      window.removeEventListener("keydown", leave);
      window.removeEventListener("wheel", leave);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={`op${phase === "leave" ? " is-leaving" : ""}`} aria-hidden="true">
      <CurtainScene />
    </div>
  );
}
