import { skillClusters } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-peach py-14 lg:py-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/deepdev-many-hands.webp"
          loading="lazy"
          width={1573}
          height={1000}
          alt="Illustration of Deepdev Vyas with ten arms, each holding a tool: strategy, discovery, RICE, RAG, LLM eval, prompt engineering, SQL, guardrails, PRDs and stakeholders."
          className="h-auto w-full"
        />
        <div>
          <h2 className="head head-lg">Skills from BeGig, Adobe and my own projects</h2>
          <dl className="mt-6">
            {skillClusters.map((c) => (
              <div key={c.name} className="border-t-2 border-ink py-3.5">
                <dt className="text-xl font-bold">{c.name}</dt>
                <dd>{c.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
