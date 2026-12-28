import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/data/portfolio";
import { textAccent } from "./accents";

/** Always in the HTML so the full case study can be indexed; inert while closed. */
export default function CaseStudy({ project, accent, open }: { project: Project; accent: string; open: boolean }) {
  return (
    <motion.div
          id={`${project.id}-case`}
          data-case
          inert={!open}
          initial={false}
          animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
          className="overflow-hidden bg-paper-2/50"
        >
          <div className="border-t border-ink/15 grid gap-x-8 gap-y-5 p-5 sm:grid-cols-2 sm:p-6">
            {project.caseStudy.map((step, idx) => (
              <div key={step.step} className="relative pl-7">
                <span
                  className="absolute left-0 top-0 grid h-5 w-5 place-items-center rounded-full font-mono text-[12px] font-bold text-paper"
                  style={{ background: textAccent[accent] ?? accent }}
                >
                  {idx + 1}
                </span>
                <h4 className="mono-label text-[12px] text-ink">{step.step}</h4>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">{step.text}</p>
              </div>
            ))}

            {project.differently && (
            <div className="sm:col-span-2">
              <div className="dashed-ink mb-3" />
              <h4 className="mono-label flex items-center gap-2 text-[12px] text-ink">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                What I&apos;d do differently
              </h4>
              <p className="mt-1.5 text-base leading-relaxed text-ink">
                {project.differently}
              </p>
            </div>
            )}

            {project.caseUrl && (
              <div className="sm:col-span-2">
                <a href={project.caseUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                  Read the client case study
                </a>
              </div>
            )}

            {project.href && (
              <div className="sm:col-span-2">
                <Link href={project.href} className="btn-hard">
                  Open the live demo
                </Link>
              </div>
            )}
          </div>
    </motion.div>
  );
}
