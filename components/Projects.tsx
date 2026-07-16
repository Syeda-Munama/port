import { projects } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function Projects() {
  return (
    <section className="container-px mx-auto max-w-6xl py-24">
      <Reveal>
        <p className="section-label mb-4">Selected Projects</p>
        <h2 className="font-display text-h2 font-semibold text-ink max-w-2xl">
          Things I've built.
        </h2>
        <p className="mt-4 max-w-lg text-sm text-muted">
          Placeholder cards below — swap these for your real projects in{" "}
          <code className="font-mono text-accent">lib/data.ts</code>.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.1}>
            <a
              href={project.link}
              className="group flex h-full flex-col justify-between rounded-lg border border-line p-8 transition-all duration-300 hover:border-accent/40 hover:-translate-y-1"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-muted">{project.description}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
