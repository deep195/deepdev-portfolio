import { faqs } from "@/data/portfolio";

/** Short, self-contained answers: quick for recruiters, easy for AI assistants to quote. */
export default function Faq() {
  return (
    <section id="faq" className="tile">
      <h2 className="head head-lg">Common questions</h2>
      <div className="mt-7">
        {faqs.map((f) => (
          <details key={f.q} className="group border-t border-ink/20">
            <summary className="flex list-none items-center justify-between gap-5 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-lg font-medium leading-snug">{f.q}</h3>
              <svg viewBox="0 0 10 10" className="h-3.5 w-3.5 shrink-0 group-open:rotate-45" aria-hidden>
                <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </summary>
            <p className="max-w-[64ch] pb-5 text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
