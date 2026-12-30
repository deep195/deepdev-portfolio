import type { IconName } from "@/data/icons";
import { profile } from "@/data/portfolio";
import Icon from "./Icon";
import { SECTIONS } from "./sections";

/** Each card says what was measured and for whom, and links to it. `sway` is how far it follows the pointer. */
const CARDS: { value: string; text: string; link: string; href: string; icon: IconName; sway: number }[] = [
  {
    value: "3×",
    text: "return reported by a US health insurer, Adobe client",
    link: "See my career",
    href: "#career",
    icon: "business-deal-handshake",
    sway: 1,
  },
  {
    value: "4 to 150+",
    text: "counties of property data for a US property-tax firm",
    link: "See the project",
    href: "#property-data",
    icon: "office-building-outdoors",
    sway: 1.7,
  },
  {
    value: "3rd place",
    text: "at the Product Folks × Descope hackathon, 2024",
    link: "See my awards",
    href: "#awards",
    icon: "creativity-idea-bulb",
    sway: -1.4,
  },
  {
    value: "$345K+",
    text: "in unused air tickets tracked for a US travel agency",
    link: "See the project",
    href: "#travel-ops",
    icon: "receipt",
    sway: -1.1,
  },
];

/** Client industries, each linked to the work done there. */
const INDUSTRIES = [
  { name: "Property tax", href: "#property-data" },
  { name: "Health insurance", href: "#career" },
  { name: "Media", href: "#podcast-pipeline" },
  { name: "Travel", href: "#travel-ops" },
  { name: "Hotels", href: "#hotel-onboarding" },
  { name: "Manufacturing", href: "#email-to-payment" },
  { name: "Real estate", href: "#realtor-leads" },
];

export default function Hero() {
  const [, , resume] = profile.links;
  return (
    <section id="top" aria-label="Introduction">
      <div className="wide hero">
        <div className="intro">
          <h1>{profile.name}</h1>
          <p className="lead">
            I&apos;m a product manager. I find where a business gets stuck, ship the smallest release that fixes it,
            and check that it works.
          </p>
          <div className="industries">
            <p id="industries">I&apos;ve done this for clients in seven industries:</p>
            <ul aria-labelledby="industries">
              {INDUSTRIES.map((i) => (
                <li key={i.name}>
                  <a href={i.href}>{i.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <p>Open to roles in Bangalore or anywhere in India.</p>
          <div className="btns">
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn btn-line" href={resume.href} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
        </div>

        <div className="cast">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/deepdev-pm.webp"
            alt="Illustration of Deepdev Vyas holding a clipboard"
            width={539}
            height={724}
            fetchPriority="high"
          />
          {CARDS.map((c, i) => (
            <div key={c.href} className={`float float-${i + 1}`} data-sway={c.sway}>
              <a href={c.href}>
                <Icon name={c.icon} />
                <span>
                  <strong>{c.value}</strong>
                  {c.text}
                  <em>{c.link}</em>
                </span>
              </a>
            </div>
          ))}
        </div>

        <nav className="page-map" aria-label="On this page">
          <h2>On this page</h2>
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <strong>{s.label}</strong>
                  <span>{s.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
