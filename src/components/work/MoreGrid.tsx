"use client";

import { useEffect, useState, type ReactNode } from "react";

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

  return (
    <>
      <div className={className} hidden={!open}>
        {children}
      </div>
      {!open && (
        <button type="button" onClick={() => setOpen(true)} className="btn-ghost mt-6">
          {label}
        </button>
      )}
    </>
  );
}
