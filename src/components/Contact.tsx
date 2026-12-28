import Rise from "./Rise";
import { profile } from "@/data/portfolio";

const links = profile.links;
const year = new Date().getFullYear();

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-ink/20 bg-ink text-paper">
      <div className="film-strip h-4 opacity-25" aria-hidden />

      <div className="wrap relative py-16 lg:py-24">
        <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Rise>
              <span className="mono-label text-ochre">Get in touch</span>
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6.6vw,4.8rem)] leading-[0.9]">
                Hiring a product manager?
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper/70">
                I&apos;m open to product manager roles in Bangalore or anywhere in India, on operations
                or AI products. Email me the role, or the problem you&apos;re stuck on.
              </p>
            </Rise>

            <Rise delay={0.1}>
              <a
                href={`mailto:${profile.email}`}
                className="group mt-8 inline-flex items-end gap-3 border-b-2 border-paper/25 pb-2 transition-colors hover:border-[#F0A07A]"
              >
                <span className="font-display text-[clamp(1.3rem,3.4vw,2.1rem)] leading-none">
                  {profile.email}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="mb-0.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden
                >
                  <path d="M3 17L17 3M17 3H7M17 3v10" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </Rise>

            <Rise delay={0.18}>
              <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-paper/15 sm:grid-cols-3">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="group flex flex-col justify-between gap-6 bg-ink p-4 transition-colors hover:bg-paper hover:text-ink"
                  >
                    <span className="mono-label text-[12px] opacity-75">{l.label}</span>
                    <span>
                      <span className="block font-display text-base leading-tight">{l.value}</span>
                      <span className="mono-label mt-1 block text-[12px] opacity-75">{l.note}</span>
                    </span>
                  </a>
                ))}
              </div>
            </Rise>
          </div>

          <div className="hidden items-end justify-center lg:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/deepdev-pm.webp" alt="" loading="lazy" className="h-[26rem] w-auto" />
          </div>
        </div>

        {/* footer */}
        <div className="mt-16 flex flex-col gap-4 border-t border-paper/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="mono-label text-[12px] text-paper/70">
              © {year} {profile.name}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#top" className="mono-label flex items-center gap-2 text-[12px] text-paper/70 hover:text-paper">
              Back to top
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                <path d="M5 9V1M1 5l4-4 4 4" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
