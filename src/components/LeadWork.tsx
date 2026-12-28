import type { ReactNode } from "react";
import { projects, type Project } from "@/data/portfolio";
import CaseStudy from "./work/CaseStudy";
import Tiles from "./work/Tiles";

export const LEAD_IDS = ["travel-ops", "property-data", "podcast-pipeline"];

const PILOT_COUNTIES = 4;
const COUNTIES = 150;
const EPISODES = 21;

const project = (id: string) => projects.find((p) => p.id === id) as Project;

function Text({ project }: { project: Project }) {
  const [, ...rest] = project.metrics;
  return (
    <div>
      <h3 className="head head-lg">{project.title}</h3>
      <p className="mt-4 max-w-[36em]">{project.headline}</p>
      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
        {rest.map((m) => (
          <div key={m.label} className="flex max-w-[15rem] flex-col-reverse justify-end">
            <dt>{m.label}</dt>
            <dd className="head head-sm">{m.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Band({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  return (
    <article id={id} className={`scroll-mt-16 py-12 lg:py-20 ${className}`}>
      <div className="wrap">
        <CaseStudy project={project(id)}>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">{children}</div>
        </CaseStudy>
      </div>
    </article>
  );
}

export default function LeadWork() {
  const travel = project("travel-ops");
  const property = project("property-data");
  const podcast = project("podcast-pipeline");

  return (
    <section id="work" className="scroll-mt-16" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        Client work
      </h2>

      <Band id={travel.id} className="bg-sun">
        <p>
          <span className="figure block text-[clamp(4.5rem,24.5vw,8rem)] lg:text-[clamp(8rem,13.2vw,12.5rem)]">{travel.metrics[0].value}</span>
          <span className="mt-5 block text-xl font-bold lg:mt-7 lg:text-2xl">{travel.metrics[0].label}</span>
        </p>
        <Text project={travel} />
      </Band>

      <Band id={property.id} className="bg-paper">
        <Text project={property} />
        <div>
          <Tiles
            label={`${COUNTIES} squares, one for each county covered. The first ${PILOT_COUNTIES} are the pilot.`}
            className="grid grid-cols-[repeat(15,1fr)] gap-1 lg:gap-1.5"
            step={7}
          >
            {Array.from({ length: COUNTIES }, (_, i) => (
              <i
                key={i}
                className={`aspect-square rounded-[3px] ${i < PILOT_COUNTIES ? "bg-coral" : "bg-cobalt"}`}
                style={{ "--i": i } as React.CSSProperties}
              />
            ))}
          </Tiles>
          <p className="mt-4 font-bold">
            <span className="text-flame">Red: the {PILOT_COUNTIES} pilot counties.</span>{" "}
            <span className="text-cobalt">Blue: added in four months.</span>
          </p>
        </div>
      </Band>

      <Band id={podcast.id} className="bg-ink text-white">
        <Tiles
          label={`${EPISODES} numbered tiles, one for each episode confirmed live.`}
          className="order-last grid grid-cols-7 gap-1.5 lg:order-first lg:gap-2.5"
          step={45}
        >
          {Array.from({ length: EPISODES }, (_, i) => (
            <i
              key={i}
              className="grid aspect-[1.25] place-items-center rounded-lg bg-mint text-lg font-bold not-italic text-ink lg:text-2xl"
              style={{ "--i": i } as React.CSSProperties}
            >
              {i + 1}
            </i>
          ))}
        </Tiles>
        <Text project={podcast} />
      </Band>
    </section>
  );
}
