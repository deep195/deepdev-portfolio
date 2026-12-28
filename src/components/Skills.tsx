import { skillClusters } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="tile">
      <h2 className="head head-lg">Skills from BeGig, Adobe and my own projects</h2>
      <dl className="mt-8 grid gap-x-7 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {skillClusters.map((c) => (
          <div key={c.name}>
            <dt className="head head-sm">{c.name}</dt>
            <dd className="mt-2 text-ink-soft">{c.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
