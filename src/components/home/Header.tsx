import Mark from "@/components/Mark";
import { profile } from "@/data/portfolio";
import { SECTIONS } from "./sections";

/** Every section stays one tap away at every size. Motion.tsx marks the current one and fills the line. */
export default function Header() {
  return (
    <header>
      <div className="bar">
        <a className="home-link" href="#top" aria-label="Deepdev Vyas, back to top">
          <Mark />
          <span>Deepdev Vyas</span>
        </a>
        <nav aria-label="Sections">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} data-section={s.id}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn" href={`mailto:${profile.email}`}>
          Email me
        </a>
      </div>
      <i className="page-line" />
    </header>
  );
}
