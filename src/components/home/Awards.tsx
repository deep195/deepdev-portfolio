import { awards, certifications } from "@/data/portfolio";
import Icon from "./Icon";

export default function Awards() {
  return (
    <section id="awards" data-section-body>
      <div className="wide">
        <div className="heading">
          <h2>Awards and certifications</h2>
        </div>
        <ul className="awards">
          {awards.map((a, i) => (
            <li key={a.title} data-drift={i % 2 ? 30 : -26}>
              <h3>{a.title}</h3>
              <p>
                <strong>{a.name}</strong>
                {a.detail}
              </p>
              <a className="btn" href={a.href} target="_blank" rel="noreferrer">
                {a.action}
              </a>
            </li>
          ))}
        </ul>
        <ul className="certificates" aria-label="Certifications">
          {certifications.map((c) => (
            <li key={c.name}>
              <Icon name="form-validation-check-square-1" />
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer">
                  {c.name}
                </a>
              ) : (
                <span>{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
