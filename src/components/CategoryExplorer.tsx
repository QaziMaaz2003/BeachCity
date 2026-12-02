"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { ExplorerCategory } from "@/data/forklifts";
import RemoteImg from "./RemoteImg";
import { photos } from "@/data/site";

type Props = {
  categories: ExplorerCategory[];
  accent?: "blue";
  fallback?: string;
};

/**
 * Two-pane product explorer: a category list on the left, and the products of the
 * selected category on the right (mirrors the product mega-menu of the source sites).
 */
export default function CategoryExplorer({ categories, fallback = photos.warehouse }: Props) {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const cat = categories[active];
  const activeCls = "bg-brand text-white";
  const barCls = "bg-brand";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
      {/* Category list: dropdown on phones/tablets, sidebar on desktop */}
      <div className="min-w-0 lg:border-r lg:border-navy-900/20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
          {categories.length} categories
        </p>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="category-list"
          className={`flex w-full items-center justify-between gap-3 rounded-xl px-5 py-4 text-left font-display text-lg font-bold leading-tight lg:hidden ${activeCls}`}
        >
          <span>
            {cat.name}
            <span className="ml-2 text-xs font-semibold opacity-70">({cat.items.length})</span>
          </span>
          <ChevronDown className={`shrink-0 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
        </button>
        <ul
          id="category-list"
          className={`${menuOpen ? "mt-2 flex" : "hidden"} flex-col overflow-hidden rounded-xl border border-navy-900/10 bg-white shadow-lg lg:mt-0 lg:flex lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none`}
          role="tablist"
          aria-label="Product categories"
        >
          {categories.map((c, i) => (
            <li key={c.name}>
              <button
                role="tab"
                aria-selected={i === active}
                onClick={() => {
                  setActive(i);
                  setMenuOpen(false);
                }}
                className={`w-full border-b border-navy-900/5 px-5 py-3.5 text-left font-display text-lg font-bold leading-tight transition-colors lg:border-0 lg:py-4 lg:text-xl ${
                  i === active ? activeCls : "text-navy-900 hover:bg-navy-900/5"
                }`}
              >
                {c.name}
                <span className="ml-2 text-xs font-semibold opacity-70">({c.items.length})</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Products */}
      <div className="min-w-0">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <motion.h3 key={cat.name} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-2xl font-extrabold uppercase text-navy-900 sm:text-3xl">
              {cat.name}
            </motion.h3>
            <div className={`mt-2 h-1 w-20 ${barCls}`} />
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >
            {cat.items.map((p, idx) => {
              return (
                <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.07 }}>
                  <Link
                    href={p.href ?? "#"}
                    className="group block h-full overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-2xl"
                  >
                    <div className="relative flex h-52 items-center justify-center bg-gradient-to-b from-sand to-white p-4">
                      <RemoteImg src={p.image} alt={p.title} contain fallback={fallback} className="h-full w-full transition duration-500 group-hover:scale-110" />
                    </div>
                    <div className="border-t border-navy-900/5 p-5">
                      <h4 className="flex items-start justify-between gap-2 font-display text-2xl font-extrabold leading-tight text-navy-900">
                        {p.title}
                        <ArrowRight size={18} className="mt-1 shrink-0 text-brand-dark opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                      </h4>
                      {p.subtitle && <p className="mt-2 text-sm text-slate-600">{p.subtitle}</p>}
                      <span className="mt-3 inline-block text-xs font-bold uppercase tracking-widest text-brand-dark">View details</span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
