import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Mark from "@/components/Mark";
import StructuredData, { person } from "@/components/StructuredData";
import Contact, { Footer } from "@/components/home/Contact";
import Numbers from "@/components/home/Numbers";
import { CAPTIONS, PICTURES } from "@/components/home/Pictures";
import Unbroken from "@/components/home/Unbroken";
import { FEATURED } from "@/components/home/Work";
import { profile, projectPath, projects, updated } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";
import "../../home.css";
import "./case.css";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.page).map(({ id }) => ({ id }));
}

function find(id: string) {
  const project = projects.find((p) => p.id === id);
  const featured = FEATURED.find((f) => f.id === id);
  if (!project?.page || !featured) notFound();
  return { project, page: project.page, featured };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { page } = find(id);
  return {
    title: `${page.title} · ${profile.name}`,
    description: page.description,
    alternates: { canonical: `/work/${id}` },
    openGraph: {
      title: page.title,
      description: page.description,
      type: "article",
      url: `/work/${id}`,
      siteName: profile.name,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
      authors: [profile.name],
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { id } = await params;
  const { project, page, featured } = find(id);
  const Picture = PICTURES[featured.id];
  const caption = CAPTIONS[featured.id];
  const url = `${SITE_URL}/work/${id}`;
  const links = [
    { href: project.liveUrl, label: "Try the prototype" },
    { href: project.deckUrl, label: "Open the slides" },
    { href: project.githubUrl, label: "See the code" },
    { href: project.caseUrl, label: "Read the client case study on BeGig's site" },
  ];

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: page.title,
        description: page.description,
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}/opengraph-image.png`,
        dateModified: updated,
        author: { "@type": "Person", "@id": person, name: profile.name, url: SITE_URL, jobTitle: profile.role },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: page.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="home case">
      <StructuredData data={data} />
      <header>
        <div className="bar">
          <Link className="home-link" href="/">
            <Mark />
            <span>{profile.name}</span>
          </Link>
          <Link className="link" href="/#work">
            All work
          </Link>
        </div>
      </header>
      <main>
        <section id="top">
          <div className="wide">
            <h1>
              <Unbroken text={page.title} />
            </h1>
            <p className="lead">{project.headline}</p>
            <p className="who">
              {featured.owner}, {project.year}
            </p>
          </div>
        </section>

        <div className="wide story">
          <div className={`picture ${featured.ground ?? ""} of-${id}`}>
            <div>
              <Picture />
              {caption && <p className="caption">{caption}</p>}
            </div>
          </div>
          <div>
            <Numbers items={project.metrics} />
            {project.caseStudy.map((step) => (
              <section key={step.step}>
                <h2>{step.step}</h2>
                <p>{step.text}</p>
              </section>
            ))}
            {project.differently && (
              <section>
                <h2>What I&apos;d do differently</h2>
                <p>{project.differently}</p>
              </section>
            )}
            <p className="links">
              {links.map(
                ({ href, label }) =>
                  href && (
                    <a key={label} href={href} target="_blank" rel="noreferrer" className="link">
                      {label}
                    </a>
                  ),
              )}
            </p>
          </div>
        </div>

        <nav className="wide others" aria-labelledby="others">
          <h2 id="others">Other projects</h2>
          <ul>
            {FEATURED.filter((f) => f.id !== id).map((f) => {
              const other = projects.find((p) => p.id === f.id);
              const path = other && projectPath(other);
              return (
                path && (
                  <li key={f.id}>
                    <Link href={path}>{other.page?.title ?? other.subtitle}</Link>
                  </li>
                )
              );
            })}
          </ul>
        </nav>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
