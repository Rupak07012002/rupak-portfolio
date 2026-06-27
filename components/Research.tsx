import { FileText, BadgeCheck } from "lucide-react";
import { PUBLICATIONS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Research() {
  return (
    <section id="research" className="container-x scroll-mt-24 py-24 md:py-36">
      <SectionHeading
        index="05"
        kicker="Research"
        title="Published & peer-reviewed"
      />

      <div className="grid gap-5 md:grid-cols-2">
        {PUBLICATIONS.map((pub, i) => (
          <Reveal key={pub.title} delay={i * 0.08}>
            <article className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-colors hover:border-[var(--border-hover)] md:p-8">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--cream)]">
                  <FileText size={18} />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[11px] text-[var(--cream-dim)]">
                  <BadgeCheck size={13} /> {pub.venue}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold leading-snug text-[var(--text-1)] text-balance md:text-xl">
                {pub.title}
              </h3>
              <p className="mt-3 text-sm text-[var(--text-2)]">{pub.note}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
