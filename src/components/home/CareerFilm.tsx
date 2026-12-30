"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import PlayMark from "./PlayMark";

const SCENE_MS = 4500;

type Scene = { years: string; title: string; text: string; pose: string };

/** The four career drawings, played like a short film. It pauses off screen and starts paused with reduced motion. */
export default function CareerFilm({ scenes }: { scenes: Scene[] }) {
  const film = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const spent = useRef(0);

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    if (film.current) watcher.observe(film.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const bar = film.current?.querySelectorAll<HTMLElement>(".segment")[current];
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      spent.current += Math.min(100, now - last);
      last = now;
      if (spent.current >= SCENE_MS) {
        spent.current = 0;
        setCurrent((current + 1) % scenes.length);
        return;
      }
      bar?.style.setProperty("--p", String(spent.current / SCENE_MS));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, current, scenes.length]);

  const show = (i: number) => {
    spent.current = 0;
    setPlaying(false);
    setCurrent(i);
  };

  const filled = (i: number) => {
    if (i === current) return playing ? spent.current / SCENE_MS : 1;
    return i < current ? 1 : 0;
  };

  return (
    <div className="film" data-film ref={film}>
      <ol>
        {scenes.map((s, i) => (
          <li key={s.title} className={i === current ? "scene on" : "scene"}>
            <span className="pose">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/deepdev-${s.pose}.webp`} alt="" width={539} height={724} />
            </span>
            <div>
              <p>{s.years}</p>
              <h3>{s.title}</h3>
              <p className="point">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="controls" data-opens>
        <button
          type="button"
          className="play"
          aria-label={playing ? "Pause the drawings" : "Play the drawings"}
          onClick={() => setPlaying(!playing)}
        >
          <PlayMark playing={playing} />
        </button>
        {scenes.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className="segment"
            aria-label={`${s.years}: show ${s.title}`}
            aria-current={i === current || undefined}
            onClick={() => show(i)}
            style={{ "--p": filled(i) } as CSSProperties}
          >
            <i />
            <span>{s.years}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
