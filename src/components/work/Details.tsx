"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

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

  const closeOnBackdrop = (e: MouseEvent) => {
    if (e.target === sheet.current) sheet.current.close();
  };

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
        onClick={closeOnBackdrop}
        className="m-auto max-h-[88dvh] w-[min(47.5rem,calc(100%-2rem))] max-w-none overscroll-contain rounded-tile bg-paper text-ink backdrop:bg-black/45"
      >
        <div className="p-6 md:p-12">
          <div className="sticky top-4 z-10 flex h-0 justify-end">
            <button
              type="button"
              data-closes
              onClick={() => sheet.current?.close()}
              className="h-11 rounded-full bg-paper-2 px-5 text-[15px] font-medium hover:bg-paper-3"
            >
              Close
            </button>
          </div>
          <h2 id={`${id}-title`} className="head pr-24 text-[clamp(1.75rem,4vw,2.75rem)]">
            {title}
          </h2>
          {children}
        </div>
      </dialog>
    </>
  );
}
