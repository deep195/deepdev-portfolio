"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Extra projects stay in the HTML. They open on click, or when the address links to one of them. */
export default function MoreGrid({
  ids,
  label,
  className,
  children,
}: {
  ids: string[];
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const key = ids.join(" ");

  useEffect(() => {
    const openLinked = () => {
      const id = window.location.hash.slice(1);
      if (!key.split(" ").includes(id)) return;
      setOpen(true);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, [key]);

  // The button disappears once pressed, so move focus to what it revealed.
  const showMore = () => {
    setOpen(true);
    requestAnimationFrame(() => grid.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <div ref={grid} tabIndex={-1} className={`${className ?? ""} outline-none`} hidden={!open}>
        {children}
      </div>
      {!open && (
        <button type="button" onClick={showMore} className="btn mt-8">
          {label}
        </button>
      )}
    </>
  );
}
