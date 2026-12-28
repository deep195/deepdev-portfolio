import { acts, introVideo } from "@/data/portfolio";
import CareerFilm from "./CareerFilm";

/** Shows the recording once `introVideo` is set in portfolio.ts. Until then the career drawings play here. */
export default function Introduction() {
  return (
    <section id="intro">
      <div className="wide">
        <div>
          <h2>A short introduction</h2>
          <p>{introVideo?.text ?? "From an engineering degree to product manager, in four drawings."}</p>
        </div>
        {introVideo ? (
          <div className="film">
            <video
              controls
              playsInline
              preload="metadata"
              poster={introVideo.poster}
              aria-label="Introduction from Deepdev Vyas"
            >
              <source src={introVideo.src} />
              <track kind="captions" srcLang="en" label="English" src={introVideo.captions} default />
            </video>
          </div>
        ) : (
          <CareerFilm scenes={acts.map((a) => ({ years: a.years, title: a.title, text: a.points[0], pose: a.pose }))} />
        )}
      </div>
    </section>
  );
}
