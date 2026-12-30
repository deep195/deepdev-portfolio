"use client";

import { useEffect, useRef, useState } from "react";
import type { approach as Approach, voiceNote } from "@/data/portfolio";

const STOPPED = "voice-note-stopped";

const clock = (seconds: number) => {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

/** Storage can be blocked. Then the note simply starts again on the next visit. */
const remember = (stopped: boolean) => {
  try {
    if (stopped) localStorage.setItem(STOPPED, "1");
    else localStorage.removeItem(STOPPED);
  } catch {}
};
const wasStopped = () => {
  try {
    return localStorage.getItem(STOPPED) !== null;
  } catch {
    return false;
  }
};

/**
 * The steps, and the voice note that reads them.
 * It tries to start with the page. Most browsers refuse sound before the visitor does something, so it then
 * starts on the first tap, click or key press that isn't meant for a button or a link to another page.
 * Once a visitor stops it, it never starts by itself for them again.
 */
export default function VoiceNote({ note, approach }: { note: typeof voiceNote; approach: typeof Approach }) {
  const audio = useRef<HTMLAudioElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const cancelStart = useRef(() => {});
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [offered, setOffered] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const player = audio.current;
    if (!player || !card.current) return;

    const watcher = new IntersectionObserver(([entry]) => setCardVisible(entry.isIntersecting), { threshold: 0.6 });
    watcher.observe(card.current);

    const stopWaiting = () => {
      removeEventListener("pointerup", onFirstAction);
      removeEventListener("keydown", onFirstAction);
    };
    const start = () => player.play().then(stopWaiting, () => setOffered(true));
    const onFirstAction = (e: Event) => {
      const control = e.target instanceof Element && e.target.closest("a, button, input, summary, dialog");
      if (control && !control.matches('a[href^="#"]')) return;
      start();
    };
    cancelStart.current = stopWaiting;

    if (!wasStopped()) {
      addEventListener("pointerup", onFirstAction);
      addEventListener("keydown", onFirstAction);
      start();
    }
    return () => {
      stopWaiting();
      watcher.disconnect();
      player.pause();
    };
  }, []);

  const play = () => {
    remember(false);
    audio.current?.play().catch(() => setOffered(true));
  };
  const stop = () => {
    remember(true);
    cancelStart.current();
    setOffered(false);
    audio.current?.pause();
  };

  const lines = [approach.hello, ...approach.steps.flatMap((s) => s.lines), approach.goodbye];
  const spoken = playing ? lines.findLast((l) => at >= l.at) : undefined;
  const say = (line: (typeof lines)[number]) => (
    <p key={line.at} aria-current={line === spoken || undefined}>
      <mark>{line.text}</mark>
    </p>
  );

  return (
    <div className="approach">
      {note && (
        <div className="voice" ref={card} data-opens>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/deepdev-consultant.webp" alt="" width={539} height={724} loading="lazy" />
          <div className="panel">
            <h3>Step inside my mind</h3>
            <p className="soft">This is me explaining how I approach problems. The words light up as I say them.</p>
            <input
              type="range"
              min={0}
              max={note.seconds}
              step={1}
              value={Math.min(at, note.seconds)}
              aria-label="Position in the voice note"
              aria-valuetext={`${clock(at)} of ${clock(note.seconds)}`}
              onChange={(e) => {
                if (audio.current) audio.current.currentTime = Number(e.target.value);
              }}
            />
            <div className="row">
              <button type="button" className="btn" onClick={playing ? stop : play}>
                {playing ? "Stop" : "Play"}
              </button>
              <span className="time">
                {clock(at)} / {clock(note.seconds)}
              </span>
            </div>
          </div>
          <audio
            ref={audio}
            src={note.src}
            preload="metadata"
            onPlay={() => {
              setPlaying(true);
              setOffered(false);
              cancelStart.current();
            }}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
          />
        </div>
      )}

      <div className="spoken">
        {say(approach.hello)}
        <ol>
          {approach.steps.map((s, i) => (
            <li key={s.title}>
              <b aria-hidden>{i + 1}</b>
              <div>
                <h3>{s.title}</h3>
                {s.lines.map(say)}
                {s.link && (
                  <a className="link" href={s.link.href}>
                    {s.link.label}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
        {say(approach.goodbye)}
      </div>

      {note && (playing || offered) && !cardVisible && (
        <div className="now-playing" role="region" aria-label="Voice note">
          <p>
            Inside my mind
            <span className="time">
              <span>How I approach problems, </span>
              {clock(at)} / {clock(note.seconds)}
            </span>
          </p>
          <button type="button" className="btn" onClick={playing ? stop : play}>
            {playing ? "Stop" : "Play"}
          </button>
          <a className="btn btn-line" href="#approach">
            Read it
          </a>
        </div>
      )}
    </div>
  );
}
