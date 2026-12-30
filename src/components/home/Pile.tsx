"use client";

import { useEffect, useRef, useState } from "react";
import type { Pile as PileData } from "@/data/shots";
import Icon from "./Icon";

const Arrow = ({ back = false }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden style={back ? { scale: "-1 1" } : undefined}>
    <path d="M4.5 12.4c4.6-.5 9.6-.6 14.7-.4M13.3 5.8c1.7 2.3 3.7 4.400 6.100 6.200-2.3 1.5-4.400 3.400-6 5.900" />
  </svg>
);

/** A pile of real slides or screens. The arrows move the top sheet to the back; a tap opens it large. */
export default function Pile({ name, pile, tone }: { name: string; pile: PileData; tone: string }) {
  const { sheets, ratio, phone, credit } = pile;
  const [top, setTop] = useState(0);
  const [move, setMove] = useState<"" | "next" | "back">("");
  const [open, setOpen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const many = sheets.length > 1;
  const drawn = "icon" in sheets[0];

  const turn = (by: 1 | -1) => {
    setMove(by === 1 ? "next" : "back");
    setTop((t) => (t + by + sheets.length) % sheets.length);
  };

  // The pile spreads out the first time it scrolls into view.
  useEffect(() => {
    const el = stage.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.dealt = "";
        seen.disconnect();
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    viewer.current?.showModal();
    track.current?.children[top]?.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
    // Only when the viewer opens: after that, scrolling decides which sheet is showing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const slide = (by: 1 | -1) => {
    const list = track.current;
    if (!list) return;
    const at = Math.round(list.scrollLeft / list.clientWidth);
    const to = (at + by + sheets.length) % sheets.length;
    list.scrollTo({ left: to * list.clientWidth });
  };

  const press = (i: number) => {
    if (i !== top) {
      setMove("");
      setTop(i);
    } else if (drawn) turn(1);
    else setOpen(true);
  };

  return (
    <div className="pile" role="group" aria-label={`Pictures of ${name}`}>
      <div
        ref={stage}
        className={`stage ${tone}${phone ? " phones" : ""}${drawn ? " drawn" : ""}${many ? "" : " single"}`}
        style={{ "--ratio": ratio } as React.CSSProperties}
      >
        {sheets.map((sheet, i) => {
          const at = (i - top + sheets.length) % sheets.length;
          const leaving = move === "next" && at === sheets.length - 1;
          const arriving = move === "back" && at === 0;
          return (
            <button
              key={sheet.text}
              type="button"
              className="leaf"
              data-at={at}
              data-go={leaving ? "out" : arriving ? "in" : undefined}
              tabIndex={at ? -1 : 0}
              aria-hidden={at > 0}
              aria-label={drawn ? `${sheet.text}. Next` : `See it larger: ${sheet.text}`}
              onClick={() => press(i)}
            >
              {"src" in sheet ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={sheet.src} alt="" loading="lazy" decoding="async" />
              ) : (
                <>
                  <Icon name={sheet.icon} />
                  <span>{sheet.text}</span>
                </>
              )}
            </button>
          );
        })}
        {many && (
          <div className="turn">
            <span aria-live="polite" aria-label={`${top + 1} of ${sheets.length}: ${sheets[top].text}`}>
              {top + 1}/{sheets.length}
            </span>
            <button type="button" aria-label={`Previous picture of ${name}`} onClick={() => turn(-1)}>
              <Arrow back />
            </button>
            <button type="button" aria-label={`Next picture of ${name}`} onClick={() => turn(1)}>
              <Arrow />
            </button>
          </div>
        )}
      </div>
      {open && (
        <dialog
          ref={viewer}
          className={phone || ratio < 1 ? "viewer tall" : "viewer"}
          aria-label={name}
          onClose={() => setOpen(false)}
          onClick={(e) => e.target === viewer.current && viewer.current.close()}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              slide(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <div className="viewer-bar">
            <strong>{name}</strong>
            {many && (
              <>
                <button type="button" className="round" aria-label="Previous picture" onClick={() => slide(-1)}>
                  <Arrow back />
                </button>
                <button type="button" className="round" aria-label="Next picture" onClick={() => slide(1)}>
                  <Arrow />
                </button>
              </>
            )}
            <button type="button" className="btn btn-line" onClick={() => viewer.current?.close()}>
              Close
            </button>
          </div>
          <ul ref={track}>
            {sheets.map(
              (sheet) =>
                "src" in sheet && (
                  <li key={sheet.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sheet.src} alt="" style={{ aspectRatio: ratio }} />
                    <p>
                      {sheet.text}
                      {credit && `. ${credit}`}
                    </p>
                  </li>
                ),
            )}
          </ul>
        </dialog>
      )}
      {credit && <small className="credit">{credit}</small>}
    </div>
  );
}
