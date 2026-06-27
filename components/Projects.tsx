"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import ProjectModal from "./ProjectModal";

function ProjectCard({
  project,
  onOpen,
  featured,
}: {
  project: Project;
  onOpen: () => void;
  featured?: boolean;
}) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);

  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onOpen}
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-300 hover:border-[var(--border-hover)] md:p-8 ${
        featured ? "lg:col-span-2" : ""
      }`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Open ${project.title} live demo`}
    >
      {/* Hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at 50% 0%, var(--cream-glow), transparent 60%)",
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--cream-dim)]">
            {project.category}
          </span>
          <h3
            className={`mt-3 font-display font-semibold tracking-[-0.01em] text-[var(--text-1)] ${
              featured ? "text-3xl md:text-4xl" : "text-2xl"
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-[var(--text-2)]">
            {project.subtitle}
          </p>
        </div>
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--text-2)] transition-all duration-300 group-hover:border-[var(--cream)] group-hover:bg-[var(--cream)] group-hover:text-[#0a0a0a]"
          aria-hidden
        >
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </span>
      </div>

      <p
        className={`relative z-10 mt-5 text-[var(--text-2)] ${
          featured ? "max-w-2xl md:text-lg" : "text-sm"
        }`}
      >
        {featured ? project.blurb : project.tagline}
      </p>

      {/* Stats */}
      <div className="relative z-10 mt-6 flex flex-wrap gap-x-8 gap-y-3">
        {project.stats.map((s) => (
          <div key={s.label}>
            <div className="font-display text-xl font-semibold text-[var(--cream)]">
              {s.value}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wide text-[var(--text-3)]">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-auto flex items-center justify-between gap-4 pt-7">
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, featured ? 5 : 3).map((t) => (
            <span
              key={t}
              className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 font-mono text-[11px] text-[var(--text-2)]"
            >
              {t}
            </span>
          ))}
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-xs transition-colors ${
            hover ? "text-[var(--cream)]" : "text-[var(--text-3)]"
          }`}
        >
          <Play size={12} className="fill-current" /> Live demo
        </span>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="container-x scroll-mt-24 py-24 md:py-36">
      <SectionHeading
        index="02"
        kicker="Selected work"
        title="Things I've built"
      />

      <p className="mb-12 max-w-2xl text-[var(--text-2)] md:text-lg">
        Eight engineered projects spanning computer vision, distributed systems,
        IoT, ML applications, and full-stack — each with a live, interactive demo.
        Click any card to launch it.
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-2">
        {PROJECTS.map((p) => (
          <ProjectCard
            key={p.slug}
            project={p}
            featured={p.featured}
            onOpen={() => setActive(p)}
          />
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
