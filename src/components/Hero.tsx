import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="tile grid !pb-0 lg:min-h-[min(40rem,calc(100svh-5.5rem))] lg:grid-cols-[1.35fr_1fr] lg:items-end"
    >
      <div className="self-center lg:pb-10">
        <h1 className="figure text-[clamp(min(3.25rem,15vw),7.4vw,6.5rem)]">{profile.name}</h1>
        <p className="mt-5 max-w-[21em] text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.28] tracking-[-0.018em]">
          Product manager for operations and AI products. At BeGig since March 2026, after three years at Adobe.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#work" className="btn">
            See the work
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-line">
            Email me
          </a>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/deepdev-pm.webp"
        fetchPriority="high"
        width={539}
        height={724}
        alt="Illustration of Deepdev Vyas holding a clipboard"
        className="mx-auto -mb-5 mt-5 h-[21rem] w-auto lg:mt-0 lg:h-[min(35rem,68svh)]"
      />
    </section>
  );
}
