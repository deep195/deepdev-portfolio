import type { IconName } from "@/data/icons";
import { acts, faqs, skillClusters } from "@/data/portfolio";
import Icon from "./Icon";
import Strip from "./Strip";

const SKILL_ICONS: Record<string, IconName> = {
  Product: "creativity-idea-bulb",
  "AI & Systems": "microprocessor-computer-chip-processor",
  Data: "analytics-graph-bar-horizontal",
  Delivery: "send-email-paper-plane-1",
};

export default function Career() {
  return (
    <section id="career" data-section-body>
      <div className="wide">
        <div className="heading">
          <h2>From engineer to product manager</h2>
        </div>
        <div className="path">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden>
            <path pathLength={1} d="M0 34C90 8 150 58 260 32S430 10 540 36s170 14 270-6 190 30 390 2" />
          </svg>
          <Strip label="Career" className="career">
            {[...acts].reverse().map((a) => (
              <li key={a.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/deepdev-${a.pose}.webp`} alt="" width={539} height={724} loading="lazy" />
                <p className="years">{a.years}</p>
                <h3>{a.title}</h3>
                <ul>
                  {a.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </Strip>
        </div>

        <h3 className="subheading">Skills</h3>
        <dl className="skills">
          {skillClusters.map((c) => (
            <div key={c.name}>
              <Icon name={SKILL_ICONS[c.name]} />
              <dt>{c.name}</dt>
              <dd>{c.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h3 className="subheading">Common questions</h3>
        <div className="faqs">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
