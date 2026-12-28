import Link from "next/link";
import type { Project } from "@/data/portfolio";
import Details from "./Details";
import Numbers from "./Numbers";

export default function CaseStudy({ project }: { project: Project }) {
  const external = [
    { href: project.liveUrl, label: "Open the prototype" },
    { href: project.githubUrl, label: "See the code" },
    { href: project.caseUrl, label: "Read the client case study on BeGig's site" },
  ];

  return (
    <Details id={project.id} title={project.title}>
      <p className="mt-2 text-ink-soft">
        {project.role}. {project.org}, {project.year}.
      </p>
      <p className="mt-5 text-lg">{project.headline}</p>
      <Numbers items={project.metrics} />
      <dl className="mt-7 space-y-6">
        {project.caseStudy.map((step) => (
          <div key={step.step}>
            <dt className="font-semibold">{step.step}</dt>
            <dd className="mt-1 text-ink-soft">{step.text}</dd>
          </div>
        ))}
        {project.differently && (
          <div>
            <dt className="font-semibold">What I&apos;d do differently</dt>
            <dd className="mt-1 text-ink-soft">{project.differently}</dd>
          </div>
        )}
      </dl>
      <div className="mt-5 flex flex-wrap gap-x-7">
        {project.href && (
          <Link href={project.href} className="link">
            Open the live demo
          </Link>
        )}
        {external.map(
          ({ href, label }) =>
            href && (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="link">
                {label}
              </a>
            ),
        )}
      </div>
    </Details>
  );
}
