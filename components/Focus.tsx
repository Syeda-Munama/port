const focusAreas = [
  {
    title: "Full-Stack Web Development",
    points: [
      "Building end-to-end apps with Node.js and MySQL",
      "Writing clean, maintainable backend logic",
      "Crafting intuitive, responsive UIs",
    ],
  },
  {
    title: "Agentic AI & Autonomous Systems",
    points: [
      "Exploring how AI agents reason, plan, and act",
      "Experimenting with tools at the AI + web intersection",
      "Learning by building small autonomous workflows",
    ],
  },
  {
    title: "Python Programming",
    points: [
      "Applying Python across scripting and backend work",
      "Building a foundation for ML and AI experimentation",
    ],
  },
  {
    title: "Scalable Systems",
    points: [
      "Studying systems design fundamentals",
      "Thinking in trade-offs, not just features",
    ],
  },
];

import Reveal from "@/components/Reveal";

export default function Focus() {
  return (
    <section id="focus" className="container-px mx-auto max-w-6xl py-24">
      <Reveal>
        <p className="section-label mb-4">What I'm building toward</p>
        <h2 className="font-display text-h2 font-semibold text-ink max-w-2xl">
          Where I'm putting my energy right now.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {focusAreas.map((area, i) => (
          <Reveal key={area.title} delay={i * 0.08} className="bg-bg p-8">
            <h3 className="font-display text-lg font-semibold text-ink">
              {area.title}
            </h3>
            <ul className="mt-4 space-y-2">
              {area.points.map((point) => (
                <li key={point} className="flex gap-2 text-sm text-muted">
                  <span className="text-accent">—</span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
