import type { Project } from "@/data/portfolio";
import { ExternalIcon } from "./icons";

export default function ProjectThumb({ project }: { project: Project }) {
  const thumbHref = project.href ?? project.liveUrl;
  if (!project.thumbnail || !thumbHref) return null;

  return (
    <a
      href={thumbHref}
      target={project.href ? undefined : "_blank"}
      rel={project.href ? undefined : "noreferrer"}
      aria-label={`Open ${project.title}`}
      className="group/thumb relative block aspect-[21/9] w-full overflow-hidden border-b border-ink/20 bg-ink"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.thumbnail}
        alt={`${project.title}, live screenshot`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/thumb:scale-[1.04]"
      />
      <div className="absolute inset-0 flex items-end justify-end bg-ink/0 p-3 opacity-0 transition-all duration-200 group-hover/thumb:bg-ink/15 group-hover/thumb:opacity-100">
        <span className="flex items-center gap-1.5 rounded-full border border-ink bg-paper px-2.5 py-1 font-mono text-[12px] uppercase tracking-wide text-ink shadow-hard-sm">
          Visit <ExternalIcon />
        </span>
      </div>
    </a>
  );
}
