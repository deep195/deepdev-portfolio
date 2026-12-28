import { faqs } from "@/data/portfolio";

/** Short, self-contained answers: quick for recruiters, easy for AI assistants to quote. */
export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-14 lg:py-20">
      <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1.5fr] lg:gap-14">
        <h2 className="head head-lg">Common questions</h2>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-t-2 border-ink last:border-b-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl font-bold leading-snug">{f.q}</h3>
                <svg viewBox="0 0 10 10" className="h-4 w-4 shrink-0 group-open:rotate-45" aria-hidden>
                  <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className="max-w-[42em] pb-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
