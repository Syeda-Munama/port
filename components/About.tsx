import { about } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="about" className="container-px mx-auto max-w-6xl py-24">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="section-label mb-4">About</p>
          <h2 className="font-display text-h2 font-semibold text-ink">
            Who I am.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-base text-muted md:text-lg">{about.paragraph1}</p>
          <p className="mt-5 text-base text-muted md:text-lg">
            {about.paragraph2}
          </p>
          <p className="mt-5 text-base text-muted md:text-lg">
            {about.paragraph3}
          </p>

          <div className="mt-10 rounded-lg border border-line p-6">
            <p className="font-mono text-xs uppercase tracking-wide text-accent">
              Education
            </p>
            <p className="mt-2 font-display text-lg text-ink">
              {about.education.school}
            </p>
            <p className="mt-1 text-sm text-muted">{about.education.degree}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
