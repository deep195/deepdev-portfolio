"use client";

import { useRef, type ReactNode } from "react";

/** A button and the sheet it opens. The text stays in the HTML so it can be indexed. */
export default function Details({
  id,
  title,
  className = "btn btn-line",
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const sheet = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        data-opens
        aria-haspopup="dialog"
        aria-label={`Read more: ${title}`}
        onClick={() => sheet.current?.showModal()}
        className={className}
      >
        Read more
      </button>
      <dialog
        ref={sheet}
        data-case
        aria-labelledby={`${id}-title`}
        onClick={(e) => {
          if (e.target === sheet.current) sheet.current.close();
        }}
      >
        <div className="sheet">
          <div className="close-row">
            <button type="button" className="btn btn-line" data-closes onClick={() => sheet.current?.close()}>
              Close
            </button>
          </div>
          <h2 id={`${id}-title`}>{title}</h2>
          {children}
        </div>
      </dialog>
    </>
  );
}
