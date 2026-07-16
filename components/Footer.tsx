import { contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-px mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="max-w-xs text-center font-mono text-xs leading-6 text-muted sm:max-w-none sm:text-left">
          Syeda Munama Hassan
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> · </span>
          Karachi, Pakistan
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> · </span>©{" "}
          {new Date().getFullYear()}
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 sm:justify-end">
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
            href={contact.github}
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
            ↑ Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
