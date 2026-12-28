"use client";

import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/data/portfolio";
import Mark from "./Mark";

const RESUME = profile.links.find((l) => l.href.endsWith(".pdf"))?.href;

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const button = menuButton.current;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector("button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const items = dialog.current?.querySelectorAll<HTMLElement>("a, button");
      if (!items?.length) return;
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? items[items.length - 1] : items[0]).focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-paper">
        <div className="wrap flex h-14 items-center gap-4 text-sm md:gap-7">
          <a href="#top" className="mr-auto flex min-h-11 items-center gap-2.5 font-semibold">
            <Mark />
            <span className="whitespace-nowrap max-[359px]:sr-only">{profile.name}</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-3 underline-offset-4 hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
          <a href={RESUME} className="flex min-h-11 items-center underline-offset-4 hover:underline">
            Résumé
          </a>
          <button
            ref={menuButton}
            onClick={() => setOpen(true)}
            aria-expanded={open}
            className="-mr-2 min-h-11 px-2 md:hidden"
          >
            Menu
          </button>
        </div>
      </header>

      {open && (
        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[70] flex flex-col bg-paper md:hidden"
        >
          <div className="wrap flex h-14 items-center justify-end text-sm">
            <button onClick={() => setOpen(false)} className="-mr-2 min-h-11 px-2">
              Close
            </button>
          </div>
          <nav className="wrap flex flex-1 flex-col justify-center" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="head py-3 text-[2.75rem]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="wrap pb-8">
            <a href={`mailto:${profile.email}`} className="link">
              {profile.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
