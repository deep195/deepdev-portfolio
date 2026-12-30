import { approach, voiceNote } from "@/data/portfolio";
import VoiceNote from "./VoiceNote";

export default function Approach() {
  return (
    <section id="approach" data-section-body>
      <div className="wide">
        <div className="heading">
          <h2>How I approach a problem</h2>
          <p>Five steps, in my own words.</p>
        </div>
        <VoiceNote note={voiceNote} approach={approach} />
      </div>
    </section>
  );
}
