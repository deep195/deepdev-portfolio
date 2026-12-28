import { profile } from "@/data/portfolio";

export default function Contact() {
  const [, linkedin, resume] = profile.links;
  return (
    <section id="contact" data-section-body>
      <div className="wide end">
        <div>
          <h2>Hiring a product manager?</h2>
          <p className="lead">
            I&apos;m open to roles in Bangalore or anywhere in India, on operations or AI products. Email me the role,
            or the problem you&apos;re stuck on.
          </p>
          <p>
            <a className="email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          <div className="btns">
            <a className="btn" href={resume.href} target="_blank" rel="noreferrer">
              See my résumé
            </a>
            <a className="btn btn-line" href={linkedin.href} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/deepdev-consultant.webp" alt="" width={540} height={724} loading="lazy" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wide">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        {/* The free icons' licence asks for this link. */}
        <a className="link" href="https://www.streamlinehq.com" target="_blank" rel="noopener">
          Free icons from Streamline
        </a>
        <a className="link" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
