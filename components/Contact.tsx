import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="container-px mx-auto max-w-6xl py-28 text-center">
        <p className="section-label mb-4">Let's talk</p>
        <h2 className="font-display text-h2 font-semibold text-ink">
          Open to opportunities and collaborations.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base text-muted">
          I'm always happy to connect over an idea, an opportunity, or just to
          talk about web dev and AI agents.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <a
            href={`mailto:${contact.email}`}
            className="rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-wide text-bg transition-opacity hover:opacity-90"
          >
            Email me →
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-wide text-muted transition-colors hover:text-ink"
          >
            Connect on LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
