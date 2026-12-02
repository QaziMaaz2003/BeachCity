"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import RemoteImg from "./RemoteImg";

export default function ImageGallery({ images, alt, fallback }: { images: string[]; alt: string; fallback?: string }) {
  const [active, setActive] = useState(0);
  const list = images.length ? images : [""];
  return (
    <div>
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-navy-900/10 bg-gradient-to-b from-sand to-white p-6 shadow-lg">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="h-full w-full">
            <RemoteImg src={list[active]} alt={`${alt} — image ${active + 1}`} contain fallback={fallback} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
      </div>
      {list.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {list.map((src, i) => (
            <li key={src + i}>
              <button
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border-2 bg-white p-1.5 transition ${i === active ? "border-brand shadow-md" : "border-navy-900/10 hover:border-brand-light"}`}
              >
                <RemoteImg src={src} alt="" contain fallback={fallback} className="h-full w-full" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
