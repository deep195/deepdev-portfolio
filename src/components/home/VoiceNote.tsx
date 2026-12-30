"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { approach as Approach, voiceNote } from "@/data/portfolio";
import { voiceWave } from "@/data/voice-wave";
import PlayMark from "./PlayMark";

const STOPPED = "voice-note-stopped";
const FIRST_ACTIONS = ["pointerup", "keydown", "wheel", "touchend"];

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
 * It starts from the first word on the visitor's first tap, click or key press, unless that opens another page.
 * Browsers don't count scrolling as permission to play sound, so a first scroll only starts it where they allow it.
 * Once a visitor stops it, it never starts by itself for them again.
 */
export default function VoiceNote({ note, approach }: { note: typeof voiceNote; approach: typeof Approach }) {
  const audio = useRef<HTMLAudioElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const cancelStart = useRef(() => {});
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [offered, setOffered] = useState(false);
  const [reading, setReading] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const player = audio.current;
    if (!player || !card.current) return;

    const watcher = new IntersectionObserver(([entry]) => setCardVisible(entry.isIntersecting), { threshold: 0.6 });
    watcher.observe(card.current);

    const stopWaiting = () => {
      for (const action of FIRST_ACTIONS) removeEventListener(action, onFirstAction);
    };
    const onFirstAction = (e: Event) => {
      const elsewhere = 'a:not([href^="#"]), .voice button, .voice input, .now-playing button';
      if (e.target instanceof Element && e.target.closest(elsewhere)) return;
      player.play().then(stopWaiting, () => {});
    };
    cancelStart.current = stopWaiting;

    if (!wasStopped()) {
      for (const action of FIRST_ACTIONS) addEventListener(action, onFirstAction, { passive: true });
      setOffered(true);
    }
    return () => {
      stopWaiting();
      watcher.disconnect();
      player.pause();
    };
  }, []);

  const play = () => {
    setReading(true);
    remember(false);
    audio.current?.play().catch(() => setOffered(true));
  };
  const stop = () => {
    remember(true);
    cancelStart.current();
    setOffered(false);
    audio.current?.pause();
  };

  const seek = (seconds: number) => {
    if (audio.current) audio.current.currentTime = seconds;
    setAt(seconds);
  };
  /** iPhones ignore a tap on a slider unless it hits the handle, which is invisible here. */
  const seekTo = (e: PointerEvent<HTMLInputElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const part = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    if (note) seek(part * note.seconds);
  };

  const lines = [approach.hello, ...approach.steps.flatMap((s) => s.lines), approach.goodbye];
  const spoken = playing ? lines.findLast((l) => at >= l.at) : undefined;
  const step = playing ? approach.steps.findLastIndex((s) => at >= s.lines[0].at) : -1;
  const say = (line: (typeof lines)[number]) => (
    <p key={line.at} aria-current={line === spoken || undefined}>
      <mark>{line.text}</mark>
    </p>
  );

  return (
    <div className="approach">
      {note && (
        <div className="voice" ref={card} data-opens>
          <div className="panel">
            <h3>Step inside my mind</h3>
            <p className="soft" data-step={step < 0 ? undefined : step + 1}>
              <span>This is me explaining how I approach problems. The words light up as I say them.</span>
              {step >= 0 && (
                <span>
                  Step {step + 1} of {approach.steps.length}: {approach.steps[step].title}
                </span>
              )}
            </p>
            <div className="wave">
              {voiceWave.map((height, i) => (
                <i
                  key={i}
                  className={i / voiceWave.length < at / note.seconds ? "heard" : undefined}
                  style={{ height: `${height}%` }}
                />
              ))}
              <input
                type="range"
                min={0}
                max={note.seconds}
                step={1}
                value={Math.min(at, note.seconds)}
                aria-label="Position in the voice note"
                aria-valuetext={`${clock(at)} of ${clock(note.seconds)}`}
                onChange={(e) => seek(Number(e.target.value))}
                onPointerDown={seekTo}
                onPointerMove={(e) => e.buttons && seekTo(e)}
              />
            </div>
            <button type="button" className="listen" onClick={playing ? stop : play}>
              <PlayMark playing={playing} />
              <span>
                <strong>{playing ? "Stop" : at > 0 ? "Keep listening" : "Play my voice note"}</strong>
                <span className="time">
                  {clock(at)} / {clock(note.seconds)}
                </span>
              </span>
            </button>
          </div>
          <div className={playing ? "thinker speaking" : "thinker"}>
            <i />
            <i />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/deepdev-consultant.webp" alt="" width={539} height={724} loading="lazy" />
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

      <div className={reading ? "spoken" : "spoken brief"}>
        {say(approach.hello)}
        <ol>
          {approach.steps.map((s, i) => (
            <li key={s.title} aria-current={i === step || undefined}>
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
        <button type="button" className="btn btn-line" aria-expanded={reading} onClick={() => setReading(!reading)}>
          {reading ? "Show less" : "Read all five steps"}
        </button>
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
          <button type="button" className="listen" onClick={playing ? stop : play}>
            <PlayMark playing={playing} />
            <strong>{playing ? "Stop" : "Play"}</strong>
          </button>
          <a className="btn btn-line" href="#approach" onClick={() => setReading(true)}>
            Read it
          </a>
        </div>
      )}
    </div>
  );
}
