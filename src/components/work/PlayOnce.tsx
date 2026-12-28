"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Plays the picture's motion once, the first time it is half in view.
 * The finished picture is what the server sends, so nothing is hidden without JavaScript.
 */
export default function PlayOnce({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.intersectionRatio >= 0.5;
        if (first && !inView) el.dataset.motion = "ready";
        if (inView) {
          if (!first) el.dataset.motion = "play";
          observer.disconnect();
        }
        first = false;
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.motion;
    };
  }, []);

  return <div ref={box}>{children}</div>;
}
