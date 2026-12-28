import type { IconName } from "@/data/icons";
import { projects, sideProjects, teardowns, type SideProject } from "@/data/portfolio";
import CaseStudy from "./CaseStudy";
import Details from "./Details";
import Icon from "./Icon";
import Numbers from "./Numbers";
import Unbroken from "./Unbroken";

const MORE: { id: string; icon: IconName; owner: string }[] = [
  { id: "email-to-payment", icon: "accounting-invoice-mail", owner: "Client work at BeGig" },
  { id: "realtor-leads", icon: "crm-lead-distribution", owner: "Client work at BeGig" },
  { id: "hotel-onboarding", icon: "moving-walkway-luggage-1", owner: "Client work at Adobe" },
  { id: "your-usual", icon: "shop-like", owner: "My own concept" },
];

const PRODUCT_ICONS: Record<string, IconName> = {
  "cook-of-the-house": "mobile-shopping-shop-basket",
  "gwalior-sawari": "mobilephone-action-navigation-map",
  chukta: "receipt",
  skillaxy: "stairs-ascend",
  "oauth-setup-guides": "lock-key-1",
  "voice-agent": "microphone",
  "project-chat": "messages-bubble-square-lock",
  "fridge-chef": "lists-numbers",
};

function Product({ product }: { product: SideProject }) {
  return (
    <li id={product.id}>
      <Icon name={PRODUCT_ICONS[product.id]} />
      <h4>{product.title}</h4>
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
        <Details id={product.id} title={product.title} className="link">
          <p className="soft">{product.tagline}.</p>
          <p className="lead-in">{product.problem}</p>
          <Numbers items={product.numbers} />
          <p className="soft">Built with {product.stack.join(", ")}.</p>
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
          <p>Four more projects, eight small products and six teardowns.</p>
        </div>

        <ul className="more-projects">
          {MORE.map(({ id, icon, owner }, i) => {
            const project = projects.find((p) => p.id === id);
            return (
              project && (
                <li key={id} id={id} data-drift={i % 2 ? 34 : -34}>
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
        </ul>

        <h3 className="subheading">Eight small products I built myself</h3>
        <ul className="products">
          {sideProjects.map((p) => (
            <Product key={p.id} product={p} />
          ))}
        </ul>

        <h3 className="subheading">Six product teardowns</h3>
        <p className="soft">Each took one to two weeks and links to its deck.</p>
        <ul className="decks">
          {teardowns.map((t) => (
            <li key={t.name}>
              <h4>{t.name}</h4>
              <p>{t.problem}</p>
              {t.link && (
                <a
                  className="link"
                  href={t.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the deck: ${t.name}`}
                >
                  Open the deck
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
