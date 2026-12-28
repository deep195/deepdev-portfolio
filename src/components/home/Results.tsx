import type { IconName } from "@/data/icons";
import Icon from "./Icon";

/** `drift` is how far the card travels as it crosses the screen, in pixels. */
export const RESULTS: {
  value: string;
  text: string;
  owner: string;
  href: string;
  icon: IconName;
  look?: string;
  drift: number;
}[] = [
  {
    value: "52,000+",
    text: "bookings linked in one place, back to 2016",
    owner: "US travel agency, BeGig",
    href: "#travel-ops",
    icon: "moving-walkway-luggage-1",
    look: "sun tall",
    drift: -60,
  },
  {
    value: "150+",
    text: "counties covered, up from 4, in four months",
    owner: "US property-tax firm, BeGig",
    href: "#property-data",
    icon: "office-building-glass-window",
    drift: 70,
  },
  {
    value: "99.9%+",
    text: "of commissions matched, across 8,153 bookings",
    owner: "US travel agency, BeGig",
    href: "#travel-ops",
    icon: "task-list-clipboard-check",
    look: "ink",
    drift: -110,
  },
  {
    value: "3×",
    text: "return on investment, reported by the client after I simplified an approval journey",
    owner: "US health insurer, Adobe",
    href: "#career",
    icon: "business-deal-handshake",
    look: "tall",
    drift: 100,
  },
  {
    value: "778K+",
    text: "companies in one checked data set",
    owner: "US property-tax firm, BeGig",
    href: "#property-data",
    icon: "database-check",
    look: "ink",
    drift: 40,
  },
  {
    value: "21 of 21",
    text: "podcast episodes confirmed live over 30 days",
    owner: "Media client, BeGig",
    href: "#podcast-pipeline",
    icon: "microphone",
    look: "tall",
    drift: -80,
  },
  {
    value: "7",
    text: "web products launched on Adobe Experience Manager",
    owner: "Client work at Adobe",
    href: "#career",
    icon: "product-launch-laptop",
    look: "sun",
    drift: 90,
  },
  {
    value: "7%",
    text: "higher delivery velocity after I reworked sprint planning",
    owner: "Client work at Adobe",
    href: "#career",
    icon: "cursor-speed-1",
    drift: -50,
  },
];

export default function Results() {
  return (
    <section id="results" data-section-body>
      <div className="wide">
        <div className="heading">
          <h2>Results in numbers</h2>
          <p>Each card takes you to the work behind it.</p>
        </div>
        <ul className="results">
          {RESULTS.map((r) => (
            <li key={r.value} className={r.look} data-drift={r.drift}>
              <a href={r.href}>
                <Icon name={r.icon} />
                <strong>{r.value}</strong>
                <span>{r.text}</span>
                <em>{r.owner}</em>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
