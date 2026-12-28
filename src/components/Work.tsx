import { projects, sideProjects } from "@/data/portfolio";
import MoreGrid from "./work/MoreGrid";
import Practice from "./work/Practice";
import ProjectCard from "./work/ProjectCard";
import SideProjectCard from "./work/SideProjectCard";

const LEAD_PROJECTS = 6;
const LEAD_SIDE_PROJECTS = 3;
const moreProjects = projects.slice(LEAD_PROJECTS);
const moreSideProjects = sideProjects.slice(LEAD_SIDE_PROJECTS);

export default function Work() {
  return (
    <section id="work" className="relative border-t border-ink/15 py-16 lg:py-24">
      <div className="wrap">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mono-label text-flame">Selected work</span>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(2.2rem,5.4vw,4rem)] leading-[0.92]">
              Client work and products I built
            </h2>
          </div>
          <p className="max-w-xs text-base leading-relaxed text-ink-soft">
            Each card opens to the problem, what I decided and the result.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.slice(0, LEAD_PROJECTS).map((p, i) => (
            <ProjectCard key={p.id} project={p} i={i} />
          ))}
        </div>
        <MoreGrid
          ids={moreProjects.map((p) => p.id)}
          label={`Show ${moreProjects.length} more projects`}
          className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {moreProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} i={i + LEAD_PROJECTS} />
          ))}
        </MoreGrid>

        {/* side projects: things built and shipped on my own, code and demo public */}
        <div className="mt-16 border-t border-ink/20 pt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mono-label text-flame">Side builds</span>
              <h3 className="mt-2 max-w-xl font-display text-[clamp(1.6rem,3.2vw,2.2rem)] leading-[0.95]">
                Eight small products, built solo
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              Every card links to a live demo or the code.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sideProjects.slice(0, LEAD_SIDE_PROJECTS).map((p, i) => (
              <SideProjectCard key={p.id} project={p} i={i} />
            ))}
          </div>
          <MoreGrid
            ids={moreSideProjects.map((p) => p.id)}
            label={`Show ${moreSideProjects.length} more side builds`}
            className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {moreSideProjects.map((p, i) => (
              <SideProjectCard key={p.id} project={p} i={i + LEAD_SIDE_PROJECTS} />
            ))}
          </MoreGrid>
        </div>

        <Practice />
      </div>
    </section>
  );
}
