"use client";

import { useState } from "react";
import Rise from "@/components/Rise";
import type { Project } from "@/data/portfolio";
import { accents, textAccent } from "./accents";
import CaseStudy from "./CaseStudy";
import ProjectHeader from "./ProjectHeader";
import ProjectThumb from "./ProjectThumb";

export default function ProjectCard({ project, i }: { project: Project; i: number }) {
  const [open, setOpen] = useState(false);
  const accent = accents[i % accents.length];

  return (
    <Rise delay={(i % 2) * 0.08} y={26} className={project.featured ? "md:col-span-2" : ""}>
      <article
        id={project.id}
        className="paper-card group flex h-full scroll-mt-20 flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-[2px]"
        style={{ boxShadow: `0 5px 0 0 ${accent}` }}
      >
        <ProjectHeader project={project} accent={accent} />
        <ProjectThumb project={project} />

        <div className={`flex flex-1 flex-col gap-5 p-5 sm:p-6 ${project.featured ? "lg:flex-row lg:gap-10" : ""}`}>
          <div className="flex-1">
            <p className="mono-label text-[12px]" style={{ color: textAccent[accent] ?? accent }}>
              {project.subtitle}
            </p>
            <h3
              className={`mt-2 font-display leading-[0.98] ${
                project.featured ? "text-[clamp(1.7rem,3.4vw,2.6rem)]" : "text-[clamp(1.4rem,2.4vw,1.8rem)]"
              }`}
            >
              {project.title}
            </h3>
            <p className={`mt-3 leading-relaxed text-ink-soft ${project.featured ? "max-w-xl text-[14.5px]" : "text-[14.5px]"}`}>
              {project.headline}
            </p>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-ink/20 px-2 py-0.5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

                    {project.metrics.length > 0 && (
            <div
              className={`flex shrink-0 flex-wrap gap-x-3 gap-y-4 sm:gap-x-4 lg:flex-nowrap ${
                project.featured
                  ? "flex-row border-t border-ink/15 pt-4 lg:w-[15rem] lg:flex-col lg:justify-center lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
                  : "border-t border-ink/15 pt-4"
              }`}
            >
              {project.metrics.map((m, k) => (
                <div key={m.label} className="flex-1">
                  <div
                    className={`whitespace-nowrap font-display leading-none ${project.featured ? "text-[1.35rem] sm:text-3xl lg:text-4xl" : "text-2xl"}`}
                    style={{ color: k === 0 ? (textAccent[accent] ?? accent) : undefined }}
                  >
                    {m.value}
                  </div>
                  <div className="mono-label mt-1.5 text-[12px] leading-relaxed text-ink-soft">{m.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${project.id}-case`}
          className="flex flex-col items-start gap-x-6 gap-y-1.5 border-t border-ink/20 px-4 py-3 text-left transition-colors hover:bg-ink/[0.04] sm:px-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <span className="mono-label flex items-center gap-2 whitespace-nowrap text-[12px]">
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              className={`transition-transform duration-200 ${open ? "rotate-45" : ""}`}
              aria-hidden
            >
              <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            {open ? "Close the case study" : "Read the case study"}
          </span>
          <span className="mono-label text-[12px] text-ink-soft">Role: {project.role}</span>
        </button>

        <CaseStudy project={project} accent={accent} open={open} />
      </article>
    </Rise>
  );
}
