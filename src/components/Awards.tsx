import { awards, certifications } from "@/data/portfolio";

export default function Awards() {
  return (
    <section id="awards" className="scroll-mt-16">
      <div className="bg-marigold py-12 lg:py-16">
        <div className="wrap">
          <h2 className="head head-lg">Awards</h2>
          <ul className="mt-7">
            {awards.map((a) => (
              <li
                key={a.title}
                className="grid items-center gap-x-10 gap-y-3 border-t-4 border-ink py-5 lg:grid-cols-[1.45fr_1fr_auto]"
              >
                <h3 className="figure text-[clamp(4.4rem,8.2vw,7.4rem)]">{a.title}</h3>
                <p>
                  <strong className="block text-xl font-bold leading-snug lg:text-2xl">{a.name}</strong>
                  {a.detail}
                </p>
                <a href={a.href} target="_blank" rel="noreferrer" className="btn w-fit lg:min-w-[13rem] lg:justify-center">
                  {a.action}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="py-10 lg:py-14">
        <div className="wrap grid items-center gap-6 lg:grid-cols-[auto_1fr] lg:gap-16">
          <h2 className="head head-lg">Certifications</h2>
          <ul className="grid gap-x-12 gap-y-3 text-xl font-bold sm:grid-cols-2 lg:text-2xl">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
