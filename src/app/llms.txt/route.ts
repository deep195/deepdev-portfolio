import { acts, approach, faqs, profile, projectPath, projects, sideProjects } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary of the site for AI assistants, built from the same data as the page. */
export function GET() {
  const body = `# ${profile.name}

> ${profile.role} in ${profile.location}. Focus: ${profile.discipline}. ${profile.availability}.

## Questions and answers

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## How Deepdev approaches a problem

${approach.steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.lines.map((l) => l.text).join(" ")}`).join("\n")}

## Career

${acts.map((a) => `- **${a.years}, ${a.org}** (${a.role}): ${a.body}`).join("\n")}

## Selected work

${projects
  .map(
    (p) =>
      `### [${p.title}](${SITE_URL}${projectPath(p) ?? `/#${p.id}`})\n\n${p.subtitle}. ${p.org}, ${p.year}. Role: ${p.role}.\n\n${p.headline}\n\n${p.metrics
        .map((m) => `- ${m.value} ${m.label}`)
        .join("\n")}`,
  )
  .join("\n\n")}

## Side builds

${sideProjects
  .map((p) => `- [${p.title}](${p.liveUrl ?? p.githubUrl ?? p.postUrl ?? SITE_URL}): ${p.tagline}`)
  .join("\n")}

## Contact

${profile.links.map((l) => `- ${l.label}: ${l.href.startsWith("/") ? SITE_URL + l.href : l.href}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
