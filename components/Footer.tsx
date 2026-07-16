import { contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-px mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          Syeda Munama Hassan · Karachi, Pakistan · © {new Date().getFullYear()}
        </p>
        <div className="flex gap-6">
          <a
            href={`mailto:${contact.email}`}
            className="font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            Email
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="#top"
            className="font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
