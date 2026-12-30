import type { IconName } from "@/data/icons";
import { courseDecks, projects, sideProjects, teardowns, type SideProject } from "@/data/portfolio";
import { piles } from "@/data/shots";
import CaseStudy from "./CaseStudy";
import Details from "./Details";
import Icon from "./Icon";
import Numbers from "./Numbers";
import Pile from "./Pile";
import Strip from "./Strip";
import Tabs from "./Tabs";
import Unbroken from "./Unbroken";

const MORE: { id: string; icon: IconName; owner: string }[] = [
  { id: "email-to-payment", icon: "accounting-invoice-mail", owner: "Client work at BeGig" },
  { id: "realtor-leads", icon: "crm-lead-distribution", owner: "Client work at BeGig" },
  { id: "hotel-onboarding", icon: "moving-walkway-luggage-1", owner: "Client work at Adobe" },
  { id: "your-usual", icon: "shop-like", owner: "My own concept" },
];

/** Neighbouring cards never share a colour, in two columns or three. */
const TONES = ["sun", "ink", "pale"];
const tone = (i: number) => TONES[(i + Math.floor(i / 3)) % 3];

function Product({ product, tone }: { product: SideProject; tone: string }) {
  return (
    <li id={product.id}>
      <Pile name={product.title} pile={piles[product.id]} tone={tone} />
      <h3>{product.title}</h3>
      <p>
        <Unbroken text={`${product.tagline}.`} />
      </p>
      <div className="links">
        {product.liveUrl && (
          <a
            className="link"
            href={product.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open it: ${product.title}`}
          >
            Open it
          </a>
        )}
        {product.postUrl && (
          <a
            className="link"
            href={product.postUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Watch the video on LinkedIn: ${product.title}`}
          >
            Watch it
          </a>
        )}
        <Details id={product.id} title={product.title} className="link">
          <p className="soft">{product.tagline}.</p>
          <p className="lead-in">{product.problem}</p>
          <Numbers items={product.numbers} />
          {product.stack.length > 0 && <p className="soft">Built with {product.stack.join(", ")}.</p>}
          <p className="links">
            {product.liveUrl && (
              <a className="link" href={product.liveUrl} target="_blank" rel="noreferrer">
                Open {product.title}
              </a>
            )}
            {product.githubUrl && (
              <a className="link" href={product.githubUrl} target="_blank" rel="noreferrer">
                See the code
              </a>
            )}
            {product.postUrl && (
              <a className="link" href={product.postUrl} target="_blank" rel="noreferrer">
                Watch the video on LinkedIn
              </a>
            )}
          </p>
        </Details>
      </div>
    </li>
  );
}

export default function MoreWork() {
  return (
    <section id="more" data-section-body>
      <div className="wide">
        <div className="heading">
          <h2>More work</h2>
          <p>Four more projects, eleven small products and ten product case studies.</p>
        </div>

        <Tabs
          label="More work"
          tabs={[
            {
              id: "products",
              name: "Small products, 11",
              body: (
                <>
        <Strip label="Small products" className="cards">
          {sideProjects.map((p, i) => (
            <Product key={p.id} product={p} tone={tone(i ? i + 1 : 0)} />
          ))}
        </Strip>
                </>
              ),
            },
            {
              id: "projects",
              name: "More projects, 4",
              body: (
                <>
        <Strip label="More projects" className="more-projects">
          {MORE.map(({ id, icon, owner }, i) => {
            const project = projects.find((p) => p.id === id);
            return (
              project && (
                <li key={id} id={id}>
                  <Icon name={icon} />
                  <h3>{project.title}</h3>
                  <p>
                    <Unbroken text={project.subtitle} />
                  </p>
                  <p className="who">
                    {owner}, {project.year}
                  </p>
                  <CaseStudy project={project} />
                </li>
              )
            );
          })}
        </Strip>
                </>
              ),
            },
            {
              id: "teardowns",
              name: "Teardowns, 6",
              body: (
                <>
        <p className="soft">Each took one to two weeks. Tap a page to see it larger.</p>
        <Strip label="Teardowns" className="cards">
          {teardowns.map((t, i) => (
            <li key={t.id}>
              <Pile name={t.name} pile={piles[t.id]} tone={tone(i + 1)} />
              <h3>{t.name}</h3>
              <p>{t.problem}</p>
              {t.link && (
                <a
                  className="link"
                  href={t.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the ${t.kind}: ${t.name}`}
                >
                  Open the {t.kind}
                </a>
              )}
            </li>
          ))}
        </Strip>
                </>
              ),
            },
            {
              id: "decks",
              name: "Course decks, 4",
              body: (
                <>
        <p className="soft">Made in The Product Folks&apos; 2024 course. Each one opens on LinkedIn.</p>
        <Strip label="Course decks" className="cards four">
          {courseDecks.map((d, i) => (
            <li key={d.id}>
              <Pile name={d.name} pile={piles[d.id]} tone={["pale", "sun", "ink", "sun"][i]} />
              <h3>{d.name}</h3>
              <p>{d.problem}</p>
              <a
                className="link"
                href={d.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open the ${d.pages}-page deck on LinkedIn: ${d.name}`}
              >
                Open the deck, {d.pages} pages
              </a>
            </li>
          ))}
        </Strip>
                </>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}
