import type { ReactNode } from "react";

const PILOT_COUNTIES = 4;
const COUNTIES = 150;
const EPISODES = 21;
const LENDERS = 7;
const READERS = ["Child", "Adult", "Doctor", "Engineer", "Finance"];

/** The benchmark: questions about the story, off-topic probes, then jailbreak attempts. */
const QUESTIONS = [
  { count: 10, color: "bg-ink" },
  { count: 4, color: "bg-[#b4b4ba]" },
  { count: 5, color: "bg-marigold" },
].flatMap(({ count, color }) => Array<string>(count).fill(color));

const times = (n: number) => Array.from({ length: n }, (_, i) => i);

function Caption({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-sm text-ink-soft">{children}</p>;
}

/** Widths of the grey lines drawn inside each system. */
const SYSTEMS = [
  [48, 30, 40],
  [48, 40, 26],
  [48, 24, 38],
  [48, 36, 22],
  [48, 28, 34],
];

const flow = (x: number) => `M${x} 96C${x} 210 450 170 450 270`;

export function FiveSystems() {
  return (
    <svg viewBox="92 0 716 400" role="img" aria-label="Five separate systems joining into one place" className="w-full">
      {SYSTEMS.map((widths, i) => {
        const x = 150 + i * 150;
        return (
          <g key={x}>
            <path className="flow-line" d={flow(x)} pathLength={1} fill="none" stroke="#c4c4c9" strokeWidth="3" style={{ animationDelay: `${i * 90}ms` }} />
            <path className="flow-pulse" d={flow(x)} pathLength={1} fill="none" stroke="#ffb921" strokeWidth="7" strokeLinecap="round" style={{ animationDelay: `${250 + i * 90}ms` }} />
            <rect x={x - 46} y="10" width="92" height="92" rx="22" fill="#fff" stroke="#d2d2d7" strokeWidth="2" />
            {widths.map((w, n) => (
              <rect key={n} x={x - 24} y={34 + n * 18} width={w} height="8" rx="4" fill={n ? "#dcdce0" : "#b8b8be"} />
            ))}
          </g>
        );
      })}
      <rect className="flow-end" x="250" y="262" width="400" height="126" rx="30" fill="#1d1d1f" />
      <text x="450" y="322" textAnchor="middle" fill="#fff" fontSize="38" fontWeight="600" letterSpacing="-1">
        52,000+ bookings
      </text>
      <text x="450" y="357" textAnchor="middle" fill="#c7c7cc" fontSize="21">
        in one place, back to 2016
      </text>
    </svg>
  );
}

export function Counties() {
  return (
    <div>
      <div
        role="img"
        aria-label={`${COUNTIES} squares, one for each county covered. The first ${PILOT_COUNTIES} are the pilot.`}
        className="grid grid-cols-[repeat(15,1fr)] gap-[clamp(3px,0.6vw,8px)]"
      >
        {times(COUNTIES).map((i) => (
          <i
            key={i}
            className={`aspect-square rounded-[22%] ${i < PILOT_COUNTIES ? "bg-marigold" : "county bg-ink"}`}
            style={i < PILOT_COUNTIES ? undefined : { animationDelay: `${300 + i * 9}ms` }}
          />
        ))}
      </div>
      <Caption>Yellow: the {PILOT_COUNTIES} pilot counties. Black: added in four months.</Caption>
    </div>
  );
}

export function Episodes() {
  return (
    <div
      role="img"
      aria-label={`${EPISODES} numbered episodes, all confirmed live.`}
      className="grid grid-cols-7 gap-[clamp(6px,1vw,12px)]"
    >
      {times(EPISODES).map((i) => (
        <i
          key={i}
          className="grid aspect-[1.5] place-items-center rounded-[clamp(8px,1.2vw,16px)] bg-paper-2 text-[clamp(0.9375rem,1.6vw,1.375rem)] font-semibold not-italic text-ink"
        >
          {i + 1}
        </i>
      ))}
    </div>
  );
}

export function Evals() {
  return (
    <div>
      <div
        role="img"
        aria-label={`${READERS.length} readers with ${QUESTIONS.length} questions each, ${READERS.length * QUESTIONS.length} judged answers.`}
        className="grid gap-[clamp(8px,1.2vw,14px)]"
      >
        {READERS.map((reader) => (
          <div
            key={reader}
            className="grid grid-cols-[3.9rem_repeat(19,1fr)] items-center gap-[clamp(2px,0.5vw,7px)] text-[13px] md:grid-cols-[4.75rem_repeat(19,1fr)] md:text-sm"
          >
            <span>{reader}</span>
            {QUESTIONS.map((color, i) => (
              <i key={i} className={`aspect-square rounded-full ${color}`} />
            ))}
          </div>
        ))}
      </div>
      <Caption>
        {QUESTIONS.length} questions for each of five readers. Black: about the story. Grey: off-topic. Yellow: jailbreak
        attempts.
      </Caption>
    </div>
  );
}

export function Lenders() {
  return (
    <div>
      <div
        role="img"
        aria-label={`One of ${LENDERS} lenders offers a true credit line.`}
        className="grid grid-cols-7 gap-[clamp(8px,1.6vw,20px)]"
      >
        {times(LENDERS).map((i) => (
          <i key={i} className={`aspect-square rounded-full ${i ? "bg-paper-3" : "bg-marigold"}`} />
        ))}
      </div>
      <Caption>1 of the {LENDERS} lenders I compared offers a true credit line.</Caption>
    </div>
  );
}
