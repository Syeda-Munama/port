import { specBlock } from "@/lib/data";
import Reveal from "@/components/Reveal";

export default function SpecStrip() {
  return (
    <section className="border-y border-line bg-surface">
      <div className="container-px mx-auto max-w-6xl py-16">
        <Reveal className="mx-auto max-w-2xl">
          <div className="animate-glow overflow-hidden rounded-xl border-[3px] border-accent bg-bg">
            <div className="border-b-[3px] border-accent bg-accent px-6 py-4">
              <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-bg">
                Engineer Spec
              </p>
            </div>

            <div className="divide-y divide-line">
              {specBlock.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[110px_1fr] gap-4 px-6 py-4 sm:grid-cols-[140px_1fr]"
                >
                  <span className="font-mono text-xs uppercase tracking-wide text-muted">
                    {row.label}
                  </span>
                  <span className="flex items-center gap-2 font-mono text-sm text-ink">
                    {row.live && (
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
                    )}
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
