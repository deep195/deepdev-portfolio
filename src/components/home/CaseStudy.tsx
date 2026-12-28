import Link from "next/link";
import type { Project } from "@/data/portfolio";
import Details from "./Details";
import Numbers from "./Numbers";

export default function CaseStudy({ project, className }: { project: Project; className?: string }) {
  const external = [
    { href: project.liveUrl, label: "Try the prototype" },
    { href: project.githubUrl, label: "See the code" },
    { href: project.caseUrl, label: "Read the client case study on BeGig's site" },
  ];
  const credit = `${project.role}. ${project.org}, ${project.year}.`.replaceAll(" · ", ", ");

  return (
    <Details id={project.id} title={project.title} className={className}>
      <p className="soft">{credit}</p>
      <p className="lead-in">{project.headline}</p>
      <Numbers items={project.metrics} />
      <dl className="steps">
        {project.caseStudy.map((step) => (
          <div key={step.step}>
            <dt>{step.step}</dt>
            <dd>{step.text}</dd>
          </div>
        ))}
        {project.differently && (
          <div>
            <dt>What I&apos;d do differently</dt>
            <dd>{project.differently}</dd>
          </div>
        )}
      </dl>
      <p className="links">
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
      </p>
    </Details>
  );
}
