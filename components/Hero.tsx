"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CONTACT, STATS } from "@/lib/data";
import Magnetic from "./Magnetic";

const HEADLINE = ["Data", "into", "Decisions."];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Cursor spotlight
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, var(--cream-glow), transparent 60%)`;

  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yWatermark = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const yFigure = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24"
    >
      {/* Spotlight */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background: spotlight }}
        />
      )}

      {/* Grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.6]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent 80%)",
        }}
      />

      {/* Giant watermark initials */}
      <motion.span
        aria-hidden
        style={{ y: yWatermark, opacity }}
        className="pointer-events-none absolute -right-4 top-1/2 z-0 -translate-y-1/2 select-none font-display text-[34vw] font-bold leading-none text-white/[0.025] md:text-[26vw]"
      >
        RNS
      </motion.span>

      {/* ── Animated illustrated avatar (desktop) ── */}
      <motion.div
        style={{ y: yFigure, opacity }}
        className="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-[80svh] lg:block xl:right-[max(0px,calc((100vw-var(--maxw))/2))]"
      >
        {/* warm halo behind the head for separation from matte black */}
        <div
          aria-hidden
          className="absolute left-1/2 top-[30%] -z-10 h-[62%] w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
          style={{
            background:
              "radial-gradient(closest-side, rgba(234,227,207,0.20), rgba(234,227,207,0.06) 55%, transparent 78%)",
          }}
        />
        {/* faint floor shadow to ground the figure */}
        <div
          aria-hidden
          className="absolute bottom-[2%] left-1/2 -z-10 h-10 w-2/3 -translate-x-1/2 rounded-[100%] bg-black/60 blur-xl"
        />
        <motion.div
          className="h-full"
          initial={
            reduce
              ? { opacity: 0 }
              : { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, scale: 1.03 }
          }
          animate={
            reduce
              ? { opacity: 1 }
              : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
          }
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <motion.img
            src="/portrait/avatar.png"
            alt={`${CONTACT.name}, ${CONTACT.role}`}
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }
            className="h-full w-auto select-none object-contain"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 80%, transparent 99%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 80%, transparent 99%)",
            }}
          />
        </motion.div>
      </motion.div>

      <div className="container-x relative z-10">
        <div className="lg:max-w-[62%]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--ok)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--ok)]" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-2)]">
              {CONTACT.status}
            </span>
          </motion.div>

          <p className="mb-4 max-w-xl font-mono text-sm text-[var(--text-2)]">
            {CONTACT.name} — {CONTACT.role}
          </p>

          <h1 className="font-display text-[15vw] font-bold leading-[0.92] tracking-[-0.03em] text-[var(--text-1)] sm:text-[11vw] lg:text-[8rem]">
            {HEADLINE.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.15 + i * 0.1,
                    ease: EASE,
                  }}
                >
                  {i === HEADLINE.length - 1 ? (
                    <span className="text-[var(--cream)]">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 max-w-xl text-lg text-[var(--text-2)] text-balance md:text-xl"
          >
            I build the full lifecycle — from messy real-world data through ML and
            deep-learning models to deployed, usable products. Based in the{" "}
            {CONTACT.location}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.72 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--cream)] px-7 py-3.5 text-sm font-medium text-[#0a0a0a] transition-transform"
              >
                View selected work
                <ArrowDown
                  size={16}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-7 py-3.5 text-sm font-medium text-[var(--text-1)] transition-colors hover:border-[var(--cream)]"
              >
                Get in touch
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      {/* Stat band */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="container-x relative z-10 mt-16 hidden md:mt-24 md:block"
      >
        <div className="hairline mb-6" />
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-3xl font-semibold text-[var(--text-1)] lg:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-sm text-[var(--text-2)]">{s.label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
