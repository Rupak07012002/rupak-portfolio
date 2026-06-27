import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  title,
  kicker,
}: {
  index: string;
  title: string;
  kicker?: string;
}) {
  return (
    <Reveal>
      <div className="mb-12 md:mb-16">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-3)]">
          <span className="text-[var(--cream)]">{index}</span>
          <span className="h-px w-8 bg-[var(--border)]" />
          {kicker && <span>{kicker}</span>}
        </div>
        <h2 className="font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-1)] sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
