import Link from "next/link";
import { nav } from "@/lib/data";

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <div className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
        <Link
          href="#top"
          className="font-display text-sm font-semibold tracking-tight text-ink"
        >
          SMH<span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-wide text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-accent/40 px-4 py-2 font-mono text-xs uppercase tracking-wide text-accent transition-colors hover:bg-accent hover:text-bg"
        >
          Let's connect
        </a>
      </div>
    </header>
  );
}
