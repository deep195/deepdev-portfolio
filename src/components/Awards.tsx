import { awards, certifications } from "@/data/portfolio";

export default function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-title" className="tiles">
      <h2 id="awards-title" className="sr-only">
        Awards
      </h2>
      <ul className="tiles lg:grid-cols-3">
        {awards.map((a) => (
          <li key={a.title} className="tile flex flex-col !bg-marigold lg:min-h-[19rem]">
            <h3 className="figure text-[clamp(2.5rem,4.6vw,4rem)]">{a.title}</h3>
            <p className="mb-6 mt-4">
              <strong className="block font-semibold">{a.name}</strong>
              {a.detail}
            </p>
            <a href={a.href} target="_blank" rel="noreferrer" className="btn mt-auto">
              {a.action}
            </a>
          </li>
        ))}
      </ul>
      <div className="tile">
        <h2 className="head head-lg">Certifications</h2>
        <ul className="mt-8 grid gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c) => (
            <li key={c} className="head text-balance text-[1.5rem] !leading-[1.18]">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
