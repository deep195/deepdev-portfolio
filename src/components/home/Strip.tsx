"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Arrow from "./Arrow";

/** A list in one row that moves sideways: swipe it on phones, use the arrows on computers. */
export default function Strip({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const check = () =>
      setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    check();
    const resized = new ResizeObserver(check);
    resized.observe(el);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      resized.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, []);

  const go = (by: 1 | -1) => row.current?.scrollBy({ left: by * row.current.clientWidth * 0.8 });

  return (
    <div className="strip" role="group" aria-label={label} data-more={ends.end ? undefined : ""}>
      <ul ref={row} className={`row ${className}`}>
        {children}
      </ul>
      {!(ends.start && ends.end) && (
        <div className="strip-nav">
          <button type="button" className="round" aria-label={`Back: ${label}`} disabled={ends.start} onClick={() => go(-1)}>
            <Arrow back />
          </button>
          <button type="button" className="round" aria-label={`More: ${label}`} disabled={ends.end} onClick={() => go(1)}>
            <Arrow />
          </button>
        </div>
      )}
    </div>
  );
}
