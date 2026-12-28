"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Squares that fill in one by one. They are visible without JavaScript or with reduced motion. */
export default function Tiles({
  label,
  className,
  step,
  children,
}: {
  label: string;
  className: string;
  step: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setWaiting(true);
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWaiting(false);
        seen.disconnect();
      },
      { threshold: 0.35 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      data-waiting={waiting || undefined}
      className={`tiles ${className}`}
      style={{ "--step": `${step}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
