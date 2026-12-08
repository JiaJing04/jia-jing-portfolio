"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";

/**
 * Remounts the hero as the opening's curtains part, so its float-up and typing entrance
 * play as the page is revealed rather than hidden under the opening.
 */
export default function HeroReplay({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);

  useEffect(() => {
    if ((window as unknown as { __opRevealed?: boolean }).__opRevealed) return;
    const play = () => setRun(1);
    window.addEventListener("opening:reveal", play, { once: true });
    return () => window.removeEventListener("opening:reveal", play);
  }, []);

  return <Fragment key={run}>{children}</Fragment>;
}
