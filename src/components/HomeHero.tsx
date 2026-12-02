"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { company, photos, unsplash } from "@/data/site";

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden bg-navy-900 text-white lg:min-h-[calc(100svh-6.75rem)]">
      <motion.div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${unsplash(photos.warehouse, 2000)})` }}
        initial={{ scale: 1.2 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: 14, ease: "easeOut", repeat: Infinity, repeatType: "reverse" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/95 to-navy-800/70" />
      <div className="absolute -right-32 top-10 -z-10 h-96 w-96 animate-float rounded-full bg-brand/30 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:py-10">
        <div>
          <motion.p
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:px-5 sm:text-sm font-semibold text-white/90"
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-light" />
            Orange County&apos;s Trusted Forklift Source Since {company.since}
          </motion.p>
          <h1 className="text-[clamp(2.5rem,min(13vw,9svh),3.75rem)] font-extrabold leading-[0.95] sm:text-[clamp(3.5rem,min(10vw,11svh),6rem)] lg:text-[clamp(3.25rem,min(6.3vw,12svh),6rem)]">
            <motion.span className="block" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
              Powering Your
            </motion.span>
            <motion.span className="shimmer-text block" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.38 }}>
              Operation Forward
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }} className="mt-5 max-w-xl text-base text-white/80 sm:text-lg xl:text-xl">
            New and used forklifts, flexible rentals, expert repairs, and full OSHA safety certification training — all from one experienced team.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }} className="mt-7 flex flex-wrap gap-3 sm:gap-4">
            <Link href="/contact" className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold sm:px-7 sm:py-4 text-brand-dark shadow-lg transition hover:-translate-y-0.5 hover:bg-sand">
              Request a Quote <ArrowRight className="transition group-hover:translate-x-1" size={18} />
            </Link>
            <Link href="/sales" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-bold backdrop-blur sm:px-7 sm:py-4 transition hover:bg-white/20">
              <Play size={16} /> Explore Equipment
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="relative hidden lg:block"
        >
          <div className="overflow-hidden rounded-3xl border-4 border-white/25 shadow-2xl shadow-black/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={unsplash(photos.worker, 900, 1000)} alt="Forklift operator wearing a hard hat" className="h-[min(36rem,calc(100svh-13rem))] min-h-72 w-full object-cover" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="animate-float absolute -bottom-6 -left-8 flex items-center gap-3 rounded-2xl border border-white/20 bg-navy-800/90 px-5 py-4 shadow-xl backdrop-blur"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-900/70 font-display text-xl font-extrabold text-emerald-300">40+</span>
            <span className="leading-tight"><strong className="block">Years of</strong><span className="text-sm text-brand-light">Excellence</span></span>
          </motion.div>
        </motion.div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-2 hazard-stripes" />
    </section>
  );
}
