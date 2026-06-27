import { EXPERIENCE } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="container-x scroll-mt-24 py-24 md:py-36"
    >
      <SectionHeading index="03" kicker="Experience" title="Where I've worked" />

      <ol className="relative border-l border-[var(--border)] pl-6 md:pl-10">
        {EXPERIENCE.map((job, i) => (
          <li key={job.company} className="relative pb-14 last:pb-0">
            {/* Node */}
            <span
              className="absolute -left-[31px] top-1.5 grid h-3 w-3 place-items-center rounded-full bg-[var(--cream)] ring-4 ring-[var(--bg)] md:-left-[47px]"
              aria-hidden
            />
            <Reveal delay={i * 0.05}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-xl font-semibold text-[var(--text-1)] md:text-2xl">
                  {job.role}{" "}
                  <span className="text-[var(--cream)]">· {job.company}</span>
                </h3>
                <span className="font-mono text-xs text-[var(--text-3)]">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[var(--text-3)]">
                {job.location}
              </p>
              <ul className="mt-5 space-y-3">
                {job.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="flex gap-3 text-[var(--text-2)] md:text-[15px]"
                  >
                    <span
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--cream-dim)]"
                      aria-hidden
                    />
                    <span className="max-w-2xl">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
