import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ExternalIcon, GithubIcon } from "./icons";

export default function ProjectHeader({ project, accent }: { project: Project; accent: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-ink/20 px-4 py-2">
      <div className="flex items-center gap-2.5">
        <span
          className="grid h-6 w-8 place-items-center rounded-lg font-mono text-[12px] font-bold text-paper"
          style={{ background: accent }}
        >
          {project.index}
        </span>
        <span className="mono-label text-[12px] text-ink-soft">{project.org}</span>
      </div>
      <div className="flex items-center gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="View code on GitHub"
            className="text-ink-soft transition-colors hover:text-ink"
          >
            <GithubIcon />
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="View live site"
            className="text-ink-soft transition-colors hover:text-ink"
          >
            <ExternalIcon />
          </a>
        )}
        {project.href && (
          <Link
            href={project.href}
            className="mono-label hidden items-center gap-1 text-[12px] text-flame transition-opacity hover:opacity-70 sm:flex"
          >
            Live console <ExternalIcon />
          </Link>
        )}
        <span className="mono-label text-[12px] text-ink-soft">{project.year}</span>
      </div>
    </div>
  );
}
