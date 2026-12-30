"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/** One panel shows at a time. A link to something inside a closed panel opens that panel first. */
export default function Tabs({ label, tabs }: { label: string; tabs: { id: string; name: string; body: ReactNode }[] }) {
  const [open, setOpen] = useState(0);
  const [target, setTarget] = useState<{ id: string } | null>(null);
  const panels = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reveal = (hash: string) => {
      const el = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!el || !panels.current) return;
      const i = [...panels.current.children].findIndex((p) => p.contains(el));
      if (i < 0) return;
      setOpen(i);
      setTarget({ id: el.id });
    };
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (link) reveal(link.hash);
    };
    reveal(location.hash);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!target) return;
    // After the browser's own jump, which can stop one card short in Safari.
    const frame = requestAnimationFrame(() =>
      document.getElementById(target.id)?.scrollIntoView({ block: "start", inline: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [target]);

  const onKey = (e: KeyboardEvent) => {
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const next = (open + by + tabs.length) % tabs.length;
    setOpen(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <>
      <div className="tabs" role="tablist" aria-label={label} ref={list} onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-controls={`panel-${t.id}`}
            aria-selected={i === open}
            tabIndex={i === open ? 0 : -1}
            onClick={() => setOpen(i)}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div ref={panels}>
        {tabs.map((t, i) => (
          <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={i !== open}>
            {t.body}
          </div>
        ))}
      </div>
    </>
  );
}
