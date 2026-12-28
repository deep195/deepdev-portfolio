import { awards, faqs, profile, projectPath, projects, updated } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

export const person = `${SITE_URL}/#person`;

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": person,
      name: profile.name,
      url: SITE_URL,
      mainEntityOfPage: { "@id": `${SITE_URL}/#page` },
      worksFor: { "@type": "Organization", name: "BeGig", url: "https://www.begigstudio.com" },
      award: awards.map((a) => `${a.title}, ${a.name}`),
      image: `${SITE_URL}/deepdev-pm.webp`,
      jobTitle: profile.role,
      description: `${profile.role} in ${profile.location}. ${profile.subline}`,
      alumniOf: { "@type": "CollegeOrUniversity", name: "VIT Vellore" },
      address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
      knowsAbout: [
        "Product management",
        "Operations products",
        "AI products",
        "LLM evaluation",
        "Retrieval-augmented generation",
        "AI guardrails",
        "Product discovery",
        "SQL",
      ],
      sameAs: ["https://www.linkedin.com/in/deepdev-vyas/", "https://github.com/deep195"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: profile.name,
      inLanguage: "en",
      publisher: { "@id": person },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#page`,
      url: SITE_URL,
      dateModified: updated,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": person },
    },
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          alternativeHeadline: p.subtitle,
          description: p.headline,
          url: `${SITE_URL}${projectPath(p) ?? `/#${p.id}`}`,
          creator: { "@id": person },
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

/** Without a graph of its own, a page gets the homepage's. */
export default function StructuredData({ data = graph }: { data?: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
