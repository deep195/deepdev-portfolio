import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-cobalt pt-16 text-white">
      <div className="wrap relative flex min-h-[calc(100svh-4rem)] flex-col pb-10 lg:max-h-[60rem] lg:min-h-[40rem]">
        <h1 className="figure pt-5 text-[clamp(4.5rem,25.5vw,9.5rem)] leading-[0.84] md:text-[min(18.4vw,31svh,19rem)]">
          Deepdev
          <br />
          Vyas
        </h1>
        <div className="relative z-10 mt-10 max-w-xl md:mt-[min(4.6vw,4.5rem)]">
          <p className="text-xl font-medium leading-snug md:text-2xl">
            Product manager for operations and AI products. {profile.tagline}
          </p>
          <p className="mt-3 max-w-lg">At BeGig since March 2026, after three years at Adobe.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-white">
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
          alt="Illustration of Deepdev Vyas holding a clipboard"
          className="-mb-14 ml-auto mt-4 h-[21rem] w-auto md:absolute md:-bottom-3 md:right-8 md:mb-0 md:h-[min(74%,40rem)] lg:right-14"
        />
      </div>
    </section>
  );
}
