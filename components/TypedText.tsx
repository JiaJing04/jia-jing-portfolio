"use client";

import { useEffect, useState } from "react";

const SPEED = 75; // ms per character

// Types its text out once on first load, with a blinking caret.
// The untyped remainder is kept in the layout (invisible) so nothing shifts.
export default function TypedText({
  text,
  delay = 0,
  keepCaret = false,
  decorative = false,
  className,
}: {
  text: string;
  delay?: number;
  keepCaret?: boolean;
  /** Hide from screen readers entirely (when the text is already said elsewhere). */
  decorative?: boolean;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    const tick = (n: number) => {
      setCount(n);
      if (n < text.length) timer = setTimeout(() => tick(n + 1), SPEED + Math.random() * 60);
    };
    timer = setTimeout(() => {
      setStarted(true);
      tick(1);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  const done = count >= text.length;
  const showCaret = started && (!done || keepCaret);

  return (
    <p className={className} aria-hidden={decorative || undefined}>
      {!decorative && <span className="sr-only">{text}</span>}
      <span aria-hidden="true">
        {text.slice(0, count)}
        {showCaret && <span className={`typed-caret${done ? " is-idle" : ""}`} />}
        <span className="typed-rest">{text.slice(count)}</span>
      </span>
    </p>
  );
}
