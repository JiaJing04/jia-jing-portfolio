"use client";

import { useEffect, useRef, useState } from "react";
import CurtainScene from "@/components/CurtainScene";
import SocialLinks from "@/components/SocialLinks";

type Phase = "away" | "enter" | "pull" | "night";

// How long after arriving each step starts.
const STEPS: [Phase, number][] = [
  ["enter", 0],
  ["pull", 1900],
  // the eyes and cord fade out on their own about 3s after the pull
  ["night", 4700],
];

/**
 * The last page: the opening played backwards. As you arrive the curtains close in, the lamp
 * comes down and I rise into the light; then I pull the cord, the light goes out, my eyes grow
 * sleepy and close in the dark as the cord swings still, and the closing words appear.
 * Scrolling away resets it, so coming back plays it again.
 */
export default function FaceOutro() {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("away");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const reset = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6 && timers.length === 0) {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("night");
          timers = STEPS.map(([p, ms]) => setTimeout(() => setPhase(p), ms));
        } else if (!entry.isIntersecting) {
          reset();
          setPhase("away");
        }
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(el);
    return () => {
      reset();
      observer.disconnect();
    };
  }, []);

  return (
    <footer ref={ref} className={`site-footer co is-${phase}`}>
      <div className="co-stage" aria-hidden="true">
        <CurtainScene />
      </div>
      <div className="face-outro-words">
        <p className="footer-thanks">thanks for stopping by :)</p>
        <SocialLinks />
        <p className="footer-made">made by hew jia jing · 2026</p>
      </div>
    </footer>
  );
}
