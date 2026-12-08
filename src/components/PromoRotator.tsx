"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Flame } from "lucide-react";
import { promoLines } from "@/data/site";

const INTERVAL = 4000;

/** Eye-catching hero badge that cycles through the current promotions. */
export default function PromoRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % promoLines.length), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused]);

  const p = promoLines[i];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="promo-border mb-5 max-w-xl rounded-2xl p-[2px] shadow-lg shadow-brand/30"
    >
      <Link href={p.href} className="group relative flex items-center gap-3 overflow-hidden rounded-[14px] bg-navy-950/90 py-2.5 pl-2.5 pr-4 backdrop-blur" aria-live="polite">
        <span className="flex shrink-0 items-center gap-1 rounded-lg bg-tailift px-2.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
          <Flame size={14} className="animate-pulse" /> Hot Deal
        </span>
        <span className="relative min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={i}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="block text-sm font-semibold leading-snug text-white sm:text-[15px]"
            >
              <span className="mr-1.5 font-extrabold uppercase text-brand-light">{p.tag}:</span>
              {p.text}
            </motion.span>
          </AnimatePresence>
        </span>
        <ArrowRight size={18} className="shrink-0 text-brand-light transition group-hover:translate-x-1" />
        <motion.span
          key={`bar-${i}-${paused}`}
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-sky-400 to-brand-light"
          initial={{ width: "0%" }}
          animate={{ width: paused ? "0%" : "100%" }}
          transition={{ duration: paused ? 0 : INTERVAL / 1000, ease: "linear" }}
        />
      </Link>
    </motion.div>
  );
}
