import { profile } from "@/data/portfolio";

const year = new Date().getFullYear();

export default function Contact() {
  const [, linkedin, resume] = profile.links;
  return (
    <section id="contact" className="tile grid !pb-0 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div className="self-center pb-4 lg:pb-12">
        <h2 className="figure text-[clamp(2.5rem,6vw,5rem)]">Hiring a product manager?</h2>
        <p className="mt-5 max-w-[34em] text-lg">
          I&apos;m open to roles in Bangalore or anywhere in India, on operations or AI products. Email me the role, or
          the problem you&apos;re stuck on.
        </p>
        <a href={`mailto:${profile.email}`} className="link mt-4 [overflow-wrap:anywhere] text-[clamp(1.25rem,2.4vw,1.75rem)] !font-semibold">
          {profile.email}
        </a>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={resume.href} className="btn">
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
        width={540}
        height={724}
        className="mx-auto -mb-4 h-72 w-auto lg:h-[26rem]"
      />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-4 pb-6 text-sm">
      <span>
        © {year} {profile.name}
      </span>
      <a href="#top" className="link">
        Back to top
      </a>
    </footer>
  );
}
