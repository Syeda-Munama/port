import { experience } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section id="work" className="container-px mx-auto max-w-6xl py-24">
      <Reveal>
        <p className="section-label mb-4">Experience</p>
        <h2 className="font-display text-h2 font-semibold text-ink max-w-2xl">
          Where I've worked.
        </h2>
      </Reveal>

      <div className="mt-14 flex flex-col gap-6">
        {experience.map((job, i) => (
          <Reveal key={job.id} delay={i * 0.1}>
            <div className="group rounded-lg border border-line p-8 transition-all duration-300 hover:border-accent/40 hover:-translate-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {job.role}
                </h3>
                <span className="font-mono text-xs text-muted">{job.period}</span>
              </div>

              <p className="mt-1 font-mono text-sm text-accent">
                {job.company} · {job.location}
              </p>

              <p className="mt-4 max-w-2xl text-sm text-muted">
                {job.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
