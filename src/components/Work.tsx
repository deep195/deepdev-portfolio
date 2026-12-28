import type { ReactNode } from "react";
import Link from "next/link";
import { projects, type Project } from "@/data/portfolio";
import CaseStudy from "./work/CaseStudy";
import { Counties, Episodes, Evals, FiveSystems, Lenders } from "./work/Pictures";

/** Projects with a picture of their own, in page order. The rest go in smaller tiles further down. */
export const PICTURED = [
  "travel-ops",
  "property-data",
  "recon-console",
  "podcast-pipeline",
  "google-journeys",
  "rag-evals",
  "saathi-credit",
];

const project = (id: string) => projects.find((p) => p.id === id) as Project;

function Title({ project }: { project: Project }) {
  return (
    <div>
      <h3 className="head head-md">{project.title}</h3>
      <p className="mt-2 max-w-[26em] opacity-75">{project.subtitle}</p>
    </div>
  );
}

function PictureTile({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  const p = project(id);
  return (
    <article id={id} className={`tile flex flex-col lg:min-h-[35rem] ${className}`}>
      <Title project={p} />
      <div className="grid flex-1 content-center py-9">{children}</div>
      <CaseStudy project={p} />
    </article>
  );
}

function Console() {
  const p = project("recon-console");
  return (
    <article id={p.id} className="tile !pb-0 lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
        <Title project={p} />
        <div className="flex flex-wrap gap-3">
          {p.href && (
            <Link href={p.href} className="btn">
              Open the live demo
            </Link>
          )}
          <CaseStudy project={p} />
        </div>
      </div>
      <div className="mt-9 max-h-[33rem] overflow-hidden rounded-t-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/recon-console.webp"
          width={1716}
          height={1095}
          loading="lazy"
          alt="The settlement console, listing payment rows that need a person. The data is synthetic."
          className="w-[47rem] max-w-none md:w-full"
        />
      </div>
    </article>
  );
}

function Journeys() {
  const p = project("google-journeys");
  return (
    <article id={p.id} className="tile grid !pb-0 sm:grid-cols-2 sm:grid-rows-[1fr_auto] sm:gap-x-6 lg:min-h-[35rem]">
      <Title project={p} />
      <div className="mt-6 sm:mb-12">
        <CaseStudy project={p} />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/google-journeys-phone.webp"
        width={780}
        height={1172}
        loading="lazy"
        alt="A phone showing four friends driving to one place, with a shared arrival time."
        className="-mb-16 mt-8 h-auto w-full max-w-[17.5rem] justify-self-center sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:self-end sm:justify-self-end"
      />
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="tiles lg:grid-cols-2">
      <h2 id="work-title" className="sr-only">
        Work
      </h2>
      <PictureTile id="travel-ops">
        <FiveSystems />
      </PictureTile>
      <PictureTile id="property-data">
        <Counties />
      </PictureTile>
      <Console />
      <PictureTile id="podcast-pipeline" className="!bg-ink text-white">
        <Episodes />
      </PictureTile>
      <Journeys />
      <PictureTile id="rag-evals">
        <Evals />
      </PictureTile>
      <PictureTile id="saathi-credit">
        <Lenders />
      </PictureTile>
    </section>
  );
}
