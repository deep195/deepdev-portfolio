import { archive, certifications, teardowns } from "@/data/portfolio";
import { ExternalIcon } from "./icons";

export default function Practice() {
  return (
    <>
      {/* teardowns & practice: scoped exercises, not shipped software */}
      <div className="mt-16 border-t border-ink/20 pt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mono-label text-flame">Product practice</span>
            <h3 className="mt-2 max-w-xl font-display text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[0.95]">
              Product teardowns
            </h3>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
            One to two week exercises. Each links to the deck.
          </p>
        </div>

        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink/20 bg-ink/20 sm:grid-cols-2">
          {teardowns.map((t) => (
            <li key={t.name} className="flex flex-col gap-2 bg-paper p-4">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-display text-base leading-tight">{t.name}</h4>
                <span className="mono-label shrink-0 text-[12px] text-flame">{t.category}</span>
              </div>
              <p className="text-[14.5px] leading-relaxed text-ink-soft">{t.problem}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-1">
                <span className="mono-label text-[12px] text-ink-soft">{t.timeToComplete}</span>
                {t.link && (
                  <a
                    href={t.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mono-label flex items-center gap-1 text-[12px] text-ink underline decoration-ink/30 underline-offset-2 transition-colors hover:decoration-ink"
                  >
                    View <ExternalIcon />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* certifications */}
      <div className="mt-12 border-t border-ink/20 pt-6">
        <div className="flex items-center gap-3">
          <span className="mono-label text-[12px] text-ink-soft">Certifications</span>
          <span className="h-px flex-1 bg-ink/10" />
        </div>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {certifications.map((c) => (
            <li
              key={c}
              className="rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>

      {/* archive */}
      <div className="mt-8 border-t border-ink/20 pt-6">
        <div className="flex items-center gap-3">
          <span className="mono-label text-[12px] text-ink-soft">Awards</span>
          <span className="h-px flex-1 bg-ink/10" />
        </div>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {archive.map((a) => (
            <li key={a.title} className="group flex items-start gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40 transition-colors group-hover:bg-flame" />
              <div>
                <p className="font-display text-[15px] leading-tight">{a.title}</p>
                <p className="mono-label mt-1 text-[12px] text-ink-soft">
                  {a.detail} · {a.org}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
