"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function EasterEgg() {
  const [open, setOpen] = useState(false);

  // Console signature — for the curious who open devtools.
  useEffect(() => {
    const style =
      "color:#eae3cf;font-family:monospace;font-size:12px;font-weight:600";
    // eslint-disable-next-line no-console
    console.log("%c⚔  System initialized. Welcome, hunter.", style);
    // eslint-disable-next-line no-console
    console.log(
      "%c   Hint: ↑ ↑ ↓ ↓ ← → ← → B A",
      "color:#9a958a;font-family:monospace;font-size:11px"
    );
  }, []);

  useEffect(() => {
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === SEQUENCE[idx]) {
        idx += 1;
        if (idx === SEQUENCE.length) {
          idx = 0;
          setOpen(true);
        }
      } else {
        idx = key === SEQUENCE[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 3600);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[200] grid place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 50%, rgba(234,227,207,0.10), transparent 70%)",
            }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.4, opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative rounded-2xl border border-[var(--cream)] bg-[rgba(10,10,10,0.9)] px-8 py-6 text-center shadow-2xl backdrop-blur-xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--cream-dim)]">
              System · Notification
            </p>
            <p className="mt-3 font-display text-2xl font-bold text-[var(--cream)]">
              &ldquo;Arise.&rdquo;
            </p>
            <p className="mt-2 text-sm text-[var(--text-2)]">
              Easter egg unlocked. Now let&rsquo;s get back to the data. ⚔
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
