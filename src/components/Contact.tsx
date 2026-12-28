import { profile } from "@/data/portfolio";

const year = new Date().getFullYear();

export default function Contact() {
  const [, linkedin, resume] = profile.links;
  return (
    <section id="contact" className="scroll-mt-16 overflow-hidden bg-cobalt text-white">
      <div className="wrap relative pb-6 pt-14 lg:pt-20">
        <h2 className="figure max-w-[8em] text-[clamp(4.6rem,11vw,10rem)]">Hiring a product manager?</h2>
        <div className="relative z-10 mt-8 max-w-xl">
          <p className="text-xl font-medium leading-snug md:text-2xl">
            I&apos;m open to roles in Bangalore or anywhere in India, on operations or AI products. Email me the
            role, or the problem you&apos;re stuck on.
          </p>
          <a href={`mailto:${profile.email}`} className="link mt-6 text-2xl md:text-3xl">
            {profile.email}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={resume.href} className="btn btn-white">
              Download résumé (PDF)
            </a>
            <a href={linkedin.href} target="_blank" rel="noreferrer" className="btn btn-line">
              LinkedIn
            </a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/deepdev-consultant.webp"
          alt=""
          loading="lazy"
          className="absolute bottom-16 right-14 hidden h-[34rem] w-auto lg:block"
        />
        <footer className="relative mt-16 flex flex-wrap justify-between gap-4 border-t-2 border-white pt-4">
          <span className="py-2.5">
            © {year} {profile.name}
          </span>
          <a href="#top" className="link">
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
