"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { unsplash } from "@/data/site";

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  image: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, text, image, crumbs = [], children }: Props) {
  return (
    <section className="relative flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden bg-navy-900 text-white lg:min-h-[calc(100svh-6.75rem)]">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${unsplash(image, 1800)})` }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/40" />
      <div className="absolute bottom-0 left-0 right-0 h-2 hazard-stripes" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-10 sm:py-16">
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex flex-wrap items-center gap-1 text-sm text-white/70"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-brand-light">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight size={14} />
              {c.href ? <Link href={c.href} className="hover:text-brand-light">{c.label}</Link> : <span className="text-brand-light">{c.label}</span>}
            </span>
          ))}
        </motion.nav>
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-brand-light"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl text-[clamp(2.5rem,12vw,3rem)] font-extrabold uppercase leading-[0.95] sm:text-7xl"
        >
          {title}
        </motion.h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 max-w-2xl text-lg text-white/80"
          >
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="mt-8 flex flex-wrap gap-3">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
