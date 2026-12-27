import { faqs } from "@/data/portfolio";

/** Short, self-contained answers: quick for recruiters, easy for AI assistants to quote. */
export default function Faq() {
  return (
    <section id="faq" className="relative border-t border-ink/15 bg-paper-2/40 py-16 lg:py-24">
      <div className="wrap grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
        <div>
          <span className="mono-label text-flame">Quick answers</span>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95]">
            The short
            <span className="accent text-ink-soft"> version.</span>
          </h2>
        </div>
        <div className="border-t border-ink/20">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-ink/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-lg leading-tight">{f.q}</h3>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 10 10"
                  className="shrink-0 text-flame transition-transform duration-200 group-open:rotate-45"
                  aria-hidden
                >
                  <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
