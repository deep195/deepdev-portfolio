"use client";

import { useRef } from "react";

export default function Menu({ sections }: { sections: { id: string; label: string; count: string }[] }) {
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();

  return (
    <>
      <button
        type="button"
        className="menu-button"
        data-opens
        aria-haspopup="dialog"
        onClick={() => sheet.current?.showModal()}
      >
        Menu
      </button>
      <dialog
        ref={sheet}
        id="menu"
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === sheet.current) close();
        }}
      >
        <div className="sheet">
          <div className="close-row">
            <button type="button" className="btn btn-line" onClick={close}>
              Close
            </button>
          </div>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={close}>
                  <strong>{s.label}</strong>
                  <span>{s.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
