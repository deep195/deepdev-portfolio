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
    <section id="career" className="scroll-mt-16 bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <h2 className="head head-lg mb-8">From engineer to product manager</h2>
        <ol>
          {steps.map((a) => (
            <li
              key={a.id}
              className="relative grid gap-x-12 gap-y-4 border-t-4 border-ink pt-6 md:grid-cols-[0.8fr_1.4fr_10rem] lg:grid-cols-[0.9fr_1.5fr_13rem]"
            >
              <div className="pr-28 md:pr-0">
                <p className="figure text-[clamp(3.6rem,6.6vw,6rem)]">{a.years}</p>
                <p className="mt-3 font-bold leading-snug">{a.org}</p>
              </div>
              <div className="pb-8">
                <h3 className="head head-sm">{a.title}</h3>
                <p className="mt-1 font-bold">{a.role}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5">
                  {a.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-4 flex items-baseline gap-3">
                  <span className="head head-sm shrink-0">{a.stat.value}</span>
                  <span className="leading-snug">{a.stat.label}</span>
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={POSE_IMAGE[a.pose]}
                alt=""
                loading="lazy"
                className="absolute right-0 top-5 h-32 w-auto self-end md:static md:h-auto md:w-full"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
