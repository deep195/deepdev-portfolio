import type { ComponentType } from "react";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function FiveSystems() {
  const second = [30, 40, 24, 36, 28];
  const third = [40, 26, 38, 22, 34];
  return (
    <svg viewBox="92 0 716 400" role="img" aria-label="Five separate systems joining into one place">
      <g fill="none" strokeWidth="3">
        {range(5).map((i) => (
          <path key={i} d={`M${150 + i * 150} 96C${150 + i * 150} 210 450 170 450 270`} />
        ))}
      </g>
      {range(5).map((i) => (
        <g key={i} className="system">
          <rect x={104 + i * 150} y="10" width="92" height="92" rx="22" fill="#fff" />
          <rect x={126 + i * 150} y="34" width="48" height="8" rx="4" fill="var(--color-sage)" />
          <rect x={126 + i * 150} y="52" width={second[i]} height="8" rx="4" fill="var(--color-paper-3)" />
          <rect x={126 + i * 150} y="70" width={third[i]} height="8" rx="4" fill="var(--color-paper-3)" />
        </g>
      ))}
      <rect x="250" y="262" width="400" height="126" rx="30" fill="var(--color-forest)" />
      <text x="450" y="322" textAnchor="middle" fill="#fff" fontSize="38" fontWeight="600">
        52,000+ bookings
      </text>
      <text x="450" y="357" textAnchor="middle" fill="var(--color-paper-3)" fontSize="21">
        in one place, back to 2016
      </text>
    </svg>
  );
}

function Counties() {
  return (
    <div className="dots" role="img" aria-label="150 squares, one for each county. The first four are the pilot.">
      {range(150).map((i) => (
        <i key={i} className={i < 4 ? "mark-on" : undefined} />
      ))}
    </div>
  );
}

function Episodes() {
  return (
    <div className="episodes" role="img" aria-label="21 numbered episodes, all confirmed live">
      {range(21).map((i) => (
        <i key={i}>{i + 1}</i>
      ))}
    </div>
  );
}

function Console() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/recon-console.webp"
      alt="The settlement console, listing 95 payment rows that need a person"
      width={1716}
      height={922}
      loading="lazy"
    />
  );
}

function Journeys() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/google-journeys-phone.webp"
      alt="Phone showing four friends driving to Lion Point with one shared arrival time"
      width={780}
      height={1172}
      loading="lazy"
    />
  );
}

/** 19 questions: 10 about the story, 4 off-topic, 5 jailbreak attempts. */
const questionKind = (i: number) => (i < 10 ? undefined : i < 14 ? "pale" : "bright");

function Evals() {
  return (
    <div className="evals" role="img" aria-label="Five personas, 19 questions each, 95 judged answers">
      {["Child", "Adult", "Doctor", "Engineer", "Finance"].map((reader) => (
        <div key={reader}>
          <span>{reader}</span>
          {range(19).map((i) => (
            <i key={i} className={questionKind(i)} />
          ))}
        </div>
      ))}
    </div>
  );
}

function Lenders() {
  return (
    <div className="lenders" role="img" aria-label="One of seven lenders offers a true credit line">
      {range(7).map((i) => (
        <i key={i} className={i === 0 ? "mark-on" : undefined} />
      ))}
    </div>
  );
}

function Bedrolls() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/railway-linen-cover.webp"
      alt="Slide cover: 72 bedrolls went out, 69 came back. Mohan, a coach attendant, looks out of a night train."
      width={780}
      height={975}
      loading="lazy"
    />
  );
}

export const PICTURES = {
  "travel-ops": FiveSystems,
  "property-data": Counties,
  "podcast-pipeline": Episodes,
  "recon-console": Console,
  "google-journeys": Journeys,
  "rag-evals": Evals,
  "saathi-credit": Lenders,
  "railway-linen": Bedrolls,
} satisfies Record<string, ComponentType>;

export type PictureId = keyof typeof PICTURES;

export const CAPTIONS: Partial<Record<PictureId, string>> = {
  "property-data": "The 4 bright squares are the pilot counties. The dark ones were added in four months.",
  "podcast-pipeline": "Each square is one episode, checked on the public archive over 30 days.",
  "recon-console": "The console runs on made-up data.",
  "rag-evals":
    "19 questions for each of five readers. Dark dots are about the story, pale dots are off-topic and bright dots are jailbreak attempts.",
  "saathi-credit": "1 of the 7 lenders I compared offers a true credit line.",
  "railway-linen": "The first of 15 slides. Mohan is made up. The pay cuts come from press reports.",
};
