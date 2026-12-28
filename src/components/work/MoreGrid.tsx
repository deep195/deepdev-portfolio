"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Extra cards stay in the HTML. They open on click, or when the address links to one of them. */
export default function MoreGrid({
  ids,
  label,
  className,
  children,
}: {
  ids: string[];
  label: string;
  className: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const key = ids.join(" ");

  useEffect(() => {
    const openLinkedCard = () => {
      const id = window.location.hash.slice(1);
      if (!key.split(" ").includes(id)) return;
      setOpen(true);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    openLinkedCard();
    window.addEventListener("hashchange", openLinkedCard);
    return () => window.removeEventListener("hashchange", openLinkedCard);
  }, [key]);

  // The button disappears once pressed, so move focus to the cards it revealed.
  const showMore = () => {
    setOpen(true);
    requestAnimationFrame(() => grid.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <div ref={grid} tabIndex={-1} className={`${className} outline-none`} hidden={!open}>
        {children}
      </div>
      {!open && (
        <button type="button" onClick={showMore} className="btn-ghost mt-6">
          {label}
        </button>
      )}
    </>
  );
}
