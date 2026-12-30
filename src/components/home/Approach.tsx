import { approach, voiceNote } from "@/data/portfolio";
import VoiceNote from "./VoiceNote";

export default function Approach() {
  return (
    <section id="approach" data-section-body>
      <div className="wide">
        <div className="heading">
          <h2>How I approach a problem</h2>
          <p>A way into my mind: how I think things through, in four steps.</p>
        </div>
        <VoiceNote note={voiceNote} approach={approach} />
      </div>
    </section>
  );
}
