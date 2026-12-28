"use client";

import { useEffect, useRef, useState } from "react";

/** Remote screenshots can be slow or missing. The project name shows until, or instead of, the image. */
export default function Screenshot({ src, title, className }: { src: string; title: string; className: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // The image can fail before React attaches onError.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <>
      <span
        aria-hidden
        className="absolute inset-0 grid place-items-center bg-paper-2 px-6 text-center font-display text-2xl font-extrabold text-ink-soft"
      >
        {title}
      </span>
      {!failed && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          ref={ref}
          src={src}
          alt={`Screenshot of ${title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`relative h-full w-full object-cover object-top transition-transform duration-500 ${className}`}
        />
      )}
    </>
  );
}
