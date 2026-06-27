"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, FileDown, ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/data";
import Magnetic from "./Magnetic";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const LINKS = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: Mail },
  { label: "LinkedIn", value: "in/rupak-narayana-sohan", href: CONTACT.linkedin, icon: LinkedinIcon },
  { label: "GitHub", value: "View repositories", href: CONTACT.github, icon: GithubIcon },
  { label: "Résumé", value: "Download PDF", href: CONTACT.resume, icon: FileDown },
];

export default function Contact() {
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      className="container-x scroll-mt-24 py-28 md:py-40"
    >
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-3)]">
        <span className="text-[var(--cream)]">06</span>
        <span className="h-px w-8 bg-[var(--border)]" />
        <span>Contact</span>
      </div>

      <div className="mt-8 overflow-hidden">
        <motion.h2
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: "30%" }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[14vw] font-bold leading-[0.95] tracking-[-0.03em] text-[var(--text-1)] sm:text-7xl md:text-8xl lg:text-9xl"
        >
          Let&rsquo;s build
          <br />
          something<span className="text-[var(--cream)]">.</span>
        </motion.h2>
      </div>

      <p className="mt-8 max-w-xl text-lg text-[var(--text-2)]">
        I&rsquo;m {CONTACT.status.toLowerCase()} and always open to interesting
        problems in data, ML, and AI. The fastest way to reach me is email.
      </p>

      <div className="mt-10">
        <Magnetic strength={0.25}>
          <a
            href={`mailto:${CONTACT.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--cream)] px-8 py-4 text-base font-medium text-[#0a0a0a]"
          >
            {CONTACT.email}
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Magnetic>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 bg-[var(--surface)] p-6 transition-colors hover:bg-[var(--surface-2)]"
          >
            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-3)]">
                <l.icon size={14} className="text-[var(--cream)]" />
                {l.label}
              </div>
              <p className="truncate text-sm text-[var(--text-1)]">{l.value}</p>
            </div>
            <ArrowUpRight
              size={16}
              className="shrink-0 text-[var(--text-3)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cream)]"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
