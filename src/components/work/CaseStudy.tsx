"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/data/portfolio";

/** A button and the case study it opens. The text stays in the HTML so it can be indexed. */
export default function CaseStudy({ project, children }: { project: Project; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = `${project.id}-case`;

  const actions = (
    <div className="mt-4 flex flex-wrap gap-x-7">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={id} className="link">
        {open ? "Close the case study" : "Read the case study"}
      </button>
      {project.href && (
        <Link href={project.href} className="link">
          Open the live demo
        </Link>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">
          Open the prototype
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">
          See the code
        </a>
      )}
    </div>
  );

  return (
    <>
      {children}
      {actions}
      <motion.div
        id={id}
        data-case
        inert={!open}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.28 }}
        className="overflow-hidden"
      >
        <div className="grid gap-x-12 gap-y-7 pt-8 md:grid-cols-2 lg:grid-cols-3">
          {project.caseStudy.map((step) => (
            <div key={step.step}>
              <h4 className="text-xl font-bold">{step.step}</h4>
              <p className="mt-1.5">{step.text}</p>
            </div>
          ))}
          {project.differently && (
            <div>
              <h4 className="text-xl font-bold">What I&apos;d do differently</h4>
              <p className="mt-1.5">{project.differently}</p>
            </div>
          )}
        </div>
        <p className="mt-7 font-bold">
          {project.role}. {project.org}, {project.year}.
        </p>
        {project.caseUrl && (
          <a href={project.caseUrl} target="_blank" rel="noreferrer" className="link mt-2">
            Read the client case study on BeGig&apos;s site
          </a>
        )}
      </motion.div>
    </>
  );
}
