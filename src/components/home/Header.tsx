import Mark from "@/components/Mark";
import Menu from "./Menu";
import { SECTIONS } from "./sections";

/** Motion.tsx fills the bars and the phone label as the page scrolls. */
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
                  <i />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="progress" aria-hidden>
          Start
        </p>
        <Menu sections={SECTIONS} />
      </div>
    </header>
  );
}
