"use client";

import Rise from "./Rise";
import { profile } from "@/data/portfolio";

const proof = [
  { value: "52,000+", label: "travel bookings linked in one place", href: "#travel-ops" },
  { value: "4 → 150+", label: "counties covered in four months", href: "#property-data" },
  { value: "21", label: "client engagements and phases at BeGig", href: "#work" },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      {/* stage markings */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 hidden h-full w-px bg-ink/6 lg:block" />
        <div className="absolute left-0 top-[68%] h-px w-full bg-ink/6" />
        <div className="absolute right-6 top-24 hidden h-4 w-4 rounded-tr-lg border-r border-t border-ink/30 lg:block" />
        <div className="absolute left-6 top-24 hidden h-4 w-4 rounded-tl-lg border-l border-t border-ink/30 lg:block" />
      </div>

      <div className="wrap relative grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8 lg:py-16">
        {/* ── copy ─────────────────────────────────── */}
        <div className="max-w-2xl">
          <Rise inView={false} delay={0.18}>
            <h1 className="font-display text-[clamp(3.4rem,9vw,6.6rem)] font-extrabold leading-[0.86] tracking-[-0.045em]">
              Deepdev
              <span className="accent block font-medium text-flame">Vyas</span>
            </h1>
          </Rise>

          <Rise inView={false} delay={0.26}>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-ink" />
              <p className="mono-label text-ink-soft">
                Product Manager · <span className="text-ink">{profile.discipline}</span>
              </p>
            </div>
          </Rise>

          <Rise inView={false} delay={0.34}>
            <p className="mt-6 max-w-lg font-display text-[clamp(1.35rem,2.4vw,1.75rem)] leading-snug">
              {profile.tagline}
            </p>
          </Rise>

          <Rise inView={false} delay={0.42}>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">{profile.subline}</p>
          </Rise>

          <Rise inView={false} delay={0.5}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-hard">
                See the work
              </a>
              <a href="/Deepdev_Vyas_PM_Resume.pdf" className="btn-ghost">
                Résumé (PDF)
              </a>
            </div>
          </Rise>

          <Rise inView={false} delay={0.58}>
            <ul className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-ink/15 pt-5 sm:grid-cols-3">
              {proof.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="group block">
                    <span className="block font-display text-2xl font-extrabold leading-none">{item.value}</span>
                    <span className="mt-1.5 block text-sm leading-snug text-ink-soft underline decoration-ink/25 underline-offset-4 group-hover:decoration-ink">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Rise>
        </div>

        {/* ── the stage ────────────────────────────── */}
        <Rise inView={false} delay={0.3} y={30} className="relative">
          <div className="relative mx-auto w-full max-w-[460px] rotate-[1deg]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/deepdev-hero-stage.webp"
              fetchPriority="high"
              alt="Deepdev Vyas, illustrated, speaking into a microphone, surrounded by labels for the tools he works with: RAG, LLMs, Voice Agents, n8n, Automation, Integrations, Stakeholders, MVPs, Delivery, Discovery, Strategy, and PRD. Captioned Fig. 01, The PM, mid-sentence, with a 'Open to work' tag."
              className="h-auto w-full drop-shadow-[0_18px_40px_-16px_rgba(23,21,15,0.35)]"
            />
          </div>
        </Rise>
      </div>

    </section>
  );
}
