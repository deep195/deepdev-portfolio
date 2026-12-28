import { acts, type Pose } from "@/data/portfolio";

const POSE_IMAGE: Record<Pose, string> = {
  student: "/deepdev-student.webp",
  engineer: "/deepdev-engineer.webp",
  consultant: "/deepdev-consultant.webp",
  pm: "/deepdev-pm.webp",
};

/** Newest first, the way a recruiter reads a resume. */
const steps = [...acts].reverse();

export default function Career() {
  return (
    <section id="career" className="tile">
      <h2 className="head head-lg">From engineer to product manager</h2>
      <ol className="mt-8 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((a) => (
          <li key={a.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={POSE_IMAGE[a.pose]}
              alt=""
              loading="lazy"
              width={539}
              height={724}
              className="mb-5 h-[14.5rem] w-auto"
            />
            <p className="font-medium">{a.years}</p>
            <h3 className="head head-sm mt-1.5">{a.title}</h3>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {a.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
