import { projects, sideProjects, teardowns, type Project, type SideProject } from "@/data/portfolio";
import { buildRecon } from "@/lib/recon";
import { LEAD_IDS } from "./LeadWork";
import CaseStudy from "./work/CaseStudy";
import MoreGrid from "./work/MoreGrid";

const LEAD_ROWS = 3;
const LEAD_SIDE = 4;

const recon = projects.find((p) => p.id === "recon-console") as Project;
const others = projects.filter((p) => p !== recon && !LEAD_IDS.includes(p.id));
const { summary } = buildRecon();
const reviewShare = (summary.exceptions / summary.rows) * 100;

function Recon() {
  return (
    <article id={recon.id} className="scroll-mt-16 bg-mint py-12 lg:py-20">
      <div className="wrap">
        <CaseStudy project={recon}>
          <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-14">
            <p>
              <span className="figure block text-[clamp(4.5rem,24.5vw,8rem)] lg:text-[clamp(8rem,13.2vw,12.5rem)]">{summary.exceptions}</span>
              <span className="mt-4 block text-xl font-bold lg:text-2xl">
                of {summary.rows.toLocaleString("en-IN")} payment rows need a person
              </span>
            </p>
            <div>
              <h3 className="head head-lg">{recon.title}</h3>
              <p className="mt-4 max-w-[36em]">{recon.headline}</p>
            </div>
          </div>
          <div
            role="img"
            aria-label={`A bar showing ${reviewShare.toFixed(2)}% of rows left for a person, and the rest matched automatically.`}
            className="mt-8 flex h-12 overflow-hidden rounded-lg bg-ink lg:h-16"
          >
            <span className="ml-auto min-w-[3px] bg-coral" style={{ width: `${reviewShare}%` }} />
          </div>
          <p className="mt-3 font-bold">Dark: matched automatically. Red: left for a person. Drawn to scale, synthetic data.</p>
        </CaseStudy>
      </div>
    </article>
  );
}

function Row({ project }: { project: Project }) {
  const [metric] = project.metrics;
  return (
    <article id={project.id} className="scroll-mt-20 border-t-4 border-ink py-8">
      <CaseStudy project={project}>
        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1.1fr_1.4fr_0.7fr]">
          <div>
            <h3 className="head head-sm">{project.title}</h3>
            <p className="mt-2 font-bold">{project.subtitle}</p>
            <p>
              {project.org}, {project.year}
            </p>
          </div>
          <div>
            <p>{project.headline}</p>
            {project.image && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={project.image.src} alt={project.image.alt} loading="lazy" className="mt-5 w-full rounded-lg" />
            )}
          </div>
          {metric && (
            <p>
              <span className="figure block text-6xl text-cobalt">{metric.value}</span>
              <span className="mt-1 block">{metric.label}</span>
            </p>
          )}
        </div>
      </CaseStudy>
    </article>
  );
}

function Side({ project }: { project: SideProject }) {
  return (
    <article id={project.id} className="scroll-mt-20 border-t-4 border-ink py-6">
      <h3 className="head head-sm">{project.title}</h3>
      <p className="mt-2 font-bold">{project.tagline}</p>
      <p className="mt-2">{project.problem}</p>
      <ul className="mt-4 flex flex-wrap gap-x-9 gap-y-3">
        {project.numbers.map((n) => (
          <li key={n.label} className="max-w-[14rem]">
            <span className="figure block text-5xl">{n.value}</span>
            <span className="mt-1 block leading-snug">{n.label}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4">Stack: {project.stack.join(", ")}.</p>
      <div className="flex flex-wrap gap-x-7">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">
            Open {project.title}
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">
            See the code
          </a>
        )}
      </div>
    </article>
  );
}

export default function MoreWork() {
  const moreRows = others.slice(LEAD_ROWS);
  const moreSide = sideProjects.slice(LEAD_SIDE);
  const sideGrid = "grid gap-x-12 gap-y-4 md:grid-cols-2";

  return (
    <>
      <Recon />

      <section className="py-14 lg:py-20">
        <div className="wrap">
          <h2 className="head head-lg mb-8">More projects</h2>
          {others.slice(0, LEAD_ROWS).map((p) => (
            <Row key={p.id} project={p} />
          ))}
          <MoreGrid ids={moreRows.map((p) => p.id)} label={`Show ${moreRows.length} more projects`}>
            {moreRows.map((p) => (
              <Row key={p.id} project={p} />
            ))}
          </MoreGrid>
        </div>
      </section>

      <section className="bg-paper-2 py-14 lg:py-20">
        <div className="wrap">
          <h2 className="head head-lg mb-8">Eight small products I built myself</h2>
          <div className={sideGrid}>
            {sideProjects.slice(0, LEAD_SIDE).map((p) => (
              <Side key={p.id} project={p} />
            ))}
          </div>
          <MoreGrid ids={moreSide.map((p) => p.id)} label={`Show ${moreSide.length} more`} className={`mt-4 ${sideGrid}`}>
            {moreSide.map((p) => (
              <Side key={p.id} project={p} />
            ))}
          </MoreGrid>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="wrap">
          <h2 className="head head-lg">Product teardowns</h2>
          <p className="mb-8 mt-3">One to two week exercises. Each links to its deck.</p>
          <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {teardowns.map((t) => (
              <li key={t.name}>
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="mt-1.5">{t.problem}</p>
                {t.link && (
                  <a href={t.link} target="_blank" rel="noreferrer" className="link" aria-label={`Open the deck: ${t.name}`}>
                    Open the deck
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
