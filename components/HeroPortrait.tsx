"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** The hero photo, which gives a little wiggle each time the first page comes into view. */
export default function HeroPortrait() {
  const ref = useRef<HTMLImageElement>(null);
  const [wiggle, setWiggle] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    // Wiggle when most of the photo is on screen; reset once it has scrolled away,
    // so coming back to the first page plays it again.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) setWiggle(true);
        else if (!entry.isIntersecting) setWiggle(false);
      },
      { threshold: [0, 0.5] },
    );
    // Wait for the float-up entrance to finish before the first wiggle.
    const start = setTimeout(() => observer.observe(img), 1500);
    return () => {
      clearTimeout(start);
      observer.disconnect();
    };
  }, []);

  return (
    <Image
      ref={ref}
      src="/new_me.PNG"
      alt="Jia Jing smiling in a graduation gown"
      width={2244}
      height={2898}
      sizes="(max-width: 600px) 94vw, 45vw"
      priority
      className={`hero-portrait${wiggle ? " is-wiggling" : ""}`}
    />
  );
}
