"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { seriesInfo, tractors } from "@/data/tractors";
import RemoteImg from "./RemoteImg";
import { photos } from "@/data/site";

export default function TractorGrid() {
  const [filter, setFilter] = useState<number | "all">("all");
  const list = filter === "all" ? tractors : tractors.filter((t) => t.series === filter);
  const groups = seriesInfo.filter((s) => list.some((t) => t.series === s.series));

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-bold uppercase tracking-widest text-slate-500">Filter by series:</span>
        {(["all", ...seriesInfo.map((s) => s.series)] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide transition ${
              filter === s ? "bg-navy-900 text-brand-light" : "bg-sand text-navy-900 hover:bg-brand hover:text-white"
            }`}
          >
            {s === "all" ? `All (${tractors.length})` : `Series ${s}`}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={String(filter)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="space-y-14">
          {groups.map((g) => (
            <section key={g.series} aria-labelledby={`series-${g.series}`}>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-navy-900 pb-3">
                <h3 id={`series-${g.series}`} className="text-3xl font-extrabold uppercase text-navy-900">
                  Series {g.series} <span className="ml-2 text-lg font-semibold text-brand-dark">{g.type} Tractors</span>
                </h3>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.filter((t) => t.series === g.series).map((t, i) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                    className="group relative overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                  >
                    {t.isNew && <span className="absolute left-4 top-4 z-10 rounded bg-tailift px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">New</span>}
                    <Link href={`/sales/tractors/${t.slug}`} className="block" aria-label={`View ${t.name} details`}>
                    <div className="flex h-60 items-center justify-center bg-gradient-to-b from-sand to-white p-6">
                      <RemoteImg src={t.image} alt={`TYM ${t.name} tractor`} contain fallback={photos.field} className="h-full w-full transition duration-500 group-hover:scale-110" />
                    </div>
                    <div className="border-t border-navy-900/5 p-5">
                      <h4 className="font-display text-3xl font-extrabold text-navy-900">{t.name}</h4>
                      <p className="mt-1 font-semibold text-brand-dark">{t.hp} hp | {t.kw} kW</p>
                      <p className="mt-1 text-sm text-slate-500">Series {t.series}, {t.type} Tractors</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-brand-dark">View details <ArrowRight size={14} /></span>
                    </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
