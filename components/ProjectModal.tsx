"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, Maximize2, Loader2 } from "lucide-react";
import { CONTACT, type Project } from "@/lib/data";
import { GithubIcon } from "./BrandIcons";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [project?.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = project ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const demoUrl = project ? `/demos/${project.slug}.html` : "";
  const repoUrl = project?.repo ?? CONTACT.github;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Scrim */}
          <button
            type="button"
            aria-label="Close demo"
            onClick={onClose}
            className="absolute inset-0 bg-[rgba(5,5,5,0.82)] backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} live demo`}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden gap-1.5 sm:flex" aria-hidden>
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[var(--text-1)]">
                    {project.title}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--text-3)]">
                    {project.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-2)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-1)]"
                >
                  <GithubIcon size={14} /> <span className="hidden sm:inline">Code</span>
                </a>
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-2)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-1)]"
                >
                  <Maximize2 size={14} />{" "}
                  <span className="hidden sm:inline">New tab</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="grid h-8 w-8 place-items-center rounded-full border border-[var(--border)] text-[var(--text-1)] transition-colors hover:border-[var(--cream)] hover:text-[var(--cream)]"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Demo frame */}
            <div className="relative flex-1 bg-[var(--bg-deep)]">
              {!loaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-[var(--text-3)]">
                  <Loader2 className="animate-spin" size={22} />
                  <p className="font-mono text-xs">Loading live demo…</p>
                </div>
              )}
              <iframe
                key={project.slug}
                src={demoUrl}
                title={`${project.title} demo`}
                onLoad={() => setLoaded(true)}
                className="h-full w-full"
                loading="lazy"
              />
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] px-4 py-2.5 text-[var(--text-3)] sm:px-5">
              <p className="truncate font-mono text-[11px]">
                {project.stack.slice(0, 4).join(" · ")}
              </p>
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--cream-dim)] hover:text-[var(--cream)]"
              >
                Open full demo <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
