import { GraduationCap, Award } from "lucide-react";
import { ABOUT } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="container-x scroll-mt-24 py-24 md:py-36">
      <SectionHeading index="01" kicker="About" title="The short version" />

      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal>
            <p className="font-display text-2xl font-medium leading-snug text-[var(--text-1)] text-balance md:text-3xl">
              {ABOUT.lead}
            </p>
          </Reveal>
          <div className="mt-8 space-y-5">
            {ABOUT.body.map((p, i) => (
              <Reveal key={i} delay={0.05 * (i + 1)}>
                <p className="max-w-2xl text-[var(--text-2)] md:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <Reveal delay={0.1}>
            <div>
              <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-3)]">
                <GraduationCap size={14} className="text-[var(--cream)]" />
                Education
              </h3>
              <ul className="space-y-4">
                {ABOUT.education.map((e) => (
                  <li
                    key={e.school}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-hover)]"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-medium text-[var(--text-1)]">
                        {e.school}
                      </p>
                      <span className="shrink-0 font-mono text-xs text-[var(--text-3)]">
                        {e.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-2)]">
                      {e.degree}
                    </p>
                    <p className="mt-1 text-xs text-[var(--cream-dim)]">
                      {e.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div>
              <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-3)]">
                <Award size={14} className="text-[var(--cream)]" />
                Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {ABOUT.certifications.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-[var(--text-2)]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
