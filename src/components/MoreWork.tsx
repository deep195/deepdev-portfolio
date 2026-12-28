import { projects, sideProjects, teardowns, type Project } from "@/data/portfolio";
import { PICTURED } from "./Work";
import Unbroken from "./Unbroken";
import CaseStudy from "./work/CaseStudy";
import Details from "./work/Details";
import Numbers from "./work/Numbers";

function MoreProject({ project }: { project: Project }) {
  const [metric] = project.metrics;
  return (
    <article id={project.id} className="tile flex flex-col items-start">
      <h3 className="head head-md">{project.title}</h3>
      <p className="mt-2 text-ink-soft">
        <Unbroken text={project.subtitle} />
      </p>
      <div className="mb-auto pb-7 pt-6">
        {metric ? (
          <p>
            <span className="figure block text-[clamp(3.25rem,7vw,6rem)]">{metric.value}</span>
            <span className="mt-2 block text-ink-soft">{metric.label}</span>
          </p>
        ) : (
          <p className="text-lg">{project.headline}</p>
        )}
      </div>
      <CaseStudy project={project} />
    </article>
  );
}

export default function MoreWork() {
  return (
    <>
      <section aria-labelledby="more-title" className="tiles lg:grid-cols-2">
        <h2 id="more-title" className="sr-only">
          More projects
        </h2>
        {projects
          .filter((p) => !PICTURED.includes(p.id))
          .map((p) => (
            <MoreProject key={p.id} project={p} />
          ))}
      </section>

      <section className="tile">
        <h2 className="head head-lg">Eight small products I built myself</h2>
        <ul className="mt-8 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {sideProjects.map((p) => (
            <li key={p.id} id={p.id} className="flex flex-col items-start">
              <h3 className="head head-sm">{p.title}</h3>
              <p className="mb-1 mt-1.5 text-ink-soft">
                <Unbroken text={`${p.tagline}.`} />
              </p>
              <div className="mt-auto flex flex-wrap gap-x-5">
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="link" aria-label={`Open it: ${p.title}`}>
                    Open it
                  </a>
                )}
                <Details id={p.id} title={p.title} className="link">
                  <p className="mt-2 text-ink-soft">{p.tagline}.</p>
                  <p className="mt-5 text-lg">{p.problem}</p>
                  <Numbers items={p.numbers} />
                  <p className="mt-6 text-ink-soft">Stack: {p.stack.join(", ")}.</p>
                  <div className="mt-3 flex flex-wrap gap-x-7">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="link">
                        Open {p.title}
                      </a>
                    )}
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noreferrer" className="link">
                        See the code
                      </a>
                    )}
                  </div>
                </Details>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function Teardowns() {
  return (
    <section className="tile">
      <h2 className="head head-lg">Product teardowns</h2>
      <p className="mt-3 text-ink-soft">One to two week exercises. Each links to its deck.</p>
      <ul className="mt-8 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {teardowns.map((t) => (
          <li key={t.name}>
            <h3 className="head head-sm">{t.name}</h3>
            <p className="mt-1.5 text-ink-soft">{t.problem}</p>
            {t.link && (
              <a href={t.link} target="_blank" rel="noreferrer" className="link" aria-label={`Open the deck: ${t.name}`}>
                Open the deck
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
