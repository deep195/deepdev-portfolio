import Link from "next/link";
import type { IconName } from "@/data/icons";
import { projects, type Project } from "@/data/portfolio";
import CaseStudy from "./CaseStudy";
import Icon from "./Icon";
import { CAPTIONS, PICTURES, type PictureId } from "./Pictures";
import Unbroken from "./Unbroken";

export type Featured = {
  id: PictureId;
  /** Short name for the project list. */
  name: string;
  icon: IconName;
  owner: string;
  ground?: "sun" | "ink";
  /** Which of the project's metrics to show large. */
  metric: number;
};

/** The projects with a picture, in order. The rest are listed in MoreWork.tsx. */
export const FEATURED: Featured[] = [
  {
    id: "travel-ops",
    name: "Travel bookings",
    icon: "database-hierarchy",
    owner: "Client work at BeGig",
    ground: "sun",
    metric: 1,
  },
  {
    id: "property-data",
    name: "Property data",
    icon: "office-building-outdoors",
    owner: "Client work at BeGig",
    metric: 1,
  },
  {
    id: "podcast-pipeline",
    name: "Podcast checks",
    icon: "podcast-microphone-international-1",
    owner: "Client work at BeGig",
    ground: "ink",
    metric: 2,
  },
  {
    id: "recon-console",
    name: "Payments console",
    icon: "business-cash-scale-balance",
    owner: "My own demo, on made-up data",
    metric: 0,
  },
  {
    id: "google-journeys",
    name: "Google Journeys",
    icon: "worldwide-web-location-pin",
    owner: "My own concept, not made for Google",
    ground: "sun",
    metric: 0,
  },
  { id: "rag-evals", name: "Chatbot tests", icon: "security-shield-wall", owner: "My own project", metric: 0 },
  { id: "saathi-credit", name: "Credit with consent", icon: "saving-bank", owner: "My own concept", metric: 0 },
  {
    id: "railway-linen",
    name: "Railway linen",
    icon: "moving-walkway-luggage-1",
    owner: "My own concept, not made for Indian Railways",
    ground: "sun",
    metric: 0,
  },
];

function Job({ project, featured }: { project: Project; featured: Featured }) {
  const Picture = PICTURES[featured.id];
  const metric = project.metrics[featured.metric];
  const caption = CAPTIONS[featured.id];
  return (
    <article id={project.id} className="job">
      <div className="say">
        <div>
          <Icon name={featured.icon} />
          <h3>{project.title}</h3>
          <p>
            <Unbroken text={project.subtitle} />
          </p>
          <p className="who">
            {featured.owner}, {project.year}
          </p>
          <p className="figure-line">
            <strong>{metric.value}</strong>
            {metric.label}
          </p>
          <div className="btns">
            <CaseStudy project={project} className="btn" />
            {project.href && (
              <Link className="btn btn-line" href={project.href}>
                Open the demo
              </Link>
            )}
            {project.liveUrl && (
              <a
                className="btn btn-line"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Try the prototype: ${project.title}`}
              >
                Try the prototype
              </a>
            )}
            {project.deckUrl && (
              <a
                className="btn btn-line"
                href={project.deckUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open the slides: ${project.title}`}
              >
                Open the slides
              </a>
            )}
          </div>
        </div>
      </div>
      <div className={`picture ${featured.ground ?? ""} of-${project.id}`}>
        <div>
          <Picture />
          {caption && <p className="caption">{caption}</p>}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" data-section-body>
      <div className="wide">
        <div className="heading">
          <h2>Eight projects</h2>
          <p>Three were for clients. Five are my own.</p>
        </div>
        <div className="jobs">
          <nav className="rail" aria-label="Projects">
            <p>
              <b>1</b> of {FEATURED.length}
            </p>
            <ol>
              {FEATURED.map((f) => (
                <li key={f.id}>
                  <a href={`#${f.id}`}>
                    <Icon name={f.icon} />
                    <span>{f.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div>
            {FEATURED.map((f) => {
              const project = projects.find((p) => p.id === f.id);
              return project && <Job key={f.id} project={project} featured={f} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
