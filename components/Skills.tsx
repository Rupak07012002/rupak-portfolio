import { SKILLS } from "@/lib/data";
import Reveal, { RevealGroup, RevealItem } from "./Reveal";

// Flat marquee list of headline tools
const MARQUEE = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "SQL",
  "AWS SageMaker",
  "KNIME",
  "Tableau",
  "Power BI",
  "scikit-learn",
  "YOLOv8",
  "OpenAI",
  "Redshift",
  "Docker-ready ETL",
  "R",
];

export default function Skills() {
  return (
    <section className="scroll-mt-24 py-24 md:py-36">
      {/* Marquee */}
      <div className="marquee relative overflow-hidden border-y border-[var(--border)] py-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent"
        />
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((s, i) => (
            <span
              key={i}
              className="font-display text-2xl font-medium text-[var(--text-3)] md:text-3xl"
            >
              {s}
              <span className="ml-10 text-[var(--cream)]">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container-x mt-20">
        <Reveal>
          <div className="mb-12 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-3)]">
            <span className="text-[var(--cream)]">04</span>
            <span className="h-px w-8 bg-[var(--border)]" />
            <span>Toolkit</span>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {SKILLS.map((group) => (
            <RevealItem key={group.label}>
              <div className="h-full bg-[var(--surface)] p-7 md:p-8">
                <h3 className="mb-5 font-display text-lg font-semibold text-[var(--text-1)]">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-sm text-[var(--text-2)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-1)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
