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
      <header className="fixed inset-x-0 top-0 z-50 bg-cobalt text-white">
        <div className="wrap flex h-16 items-center gap-4 md:gap-7">
          <a href="#top" className="mr-auto flex min-h-11 items-center gap-3 font-bold">
            <Mark />
            <span className="whitespace-nowrap max-[359px]:sr-only">{profile.name}</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-2.5 font-bold underline-offset-8 hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
          <a href={RESUME} className="btn btn-white !min-h-11">
            Résumé
          </a>
          <button
            ref={menuButton}
            onClick={() => setOpen(true)}
            aria-expanded={open}
            className="-mr-2 min-h-11 px-2 font-bold md:hidden"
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
          className="fixed inset-0 z-[70] flex flex-col bg-ink text-white md:hidden"
        >
          <div className="wrap flex h-16 items-center justify-end">
            <button onClick={() => setOpen(false)} className="-mr-2 min-h-11 px-2 font-bold">
              Close
            </button>
          </div>
          <nav className="wrap flex flex-1 flex-col justify-center" aria-label="Sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="figure py-3 text-7xl">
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
