import { CONTACT } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text-1)]">
            {CONTACT.name}
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--text-3)]">
            {CONTACT.role} · {CONTACT.location}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <div className="flex gap-5 font-mono text-xs text-[var(--text-2)]">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--cream)]"
            >
              LinkedIn
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--cream)]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="transition-colors hover:text-[var(--cream)]"
            >
              Email
            </a>
          </div>
          <p className="font-mono text-[11px] text-[var(--text-3)]">
            © {year} · Designed & built from scratch.
          </p>
        </div>
      </div>
    </footer>
  );
}
