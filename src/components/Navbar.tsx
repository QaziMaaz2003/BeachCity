"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ChevronRight, Clock, Mail, Menu, Phone, X } from "lucide-react";
import { company, navItems } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    setDropdown(null);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const openDrop = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdown(label);
  };
  const closeDrop = () => {
    closeTimer.current = setTimeout(() => setDropdown(null), 150);
  };

  const linkCls = (active: boolean) =>
    `navlink whitespace-nowrap px-2 py-2 text-sm font-semibold ${active ? "text-brand-dark" : "text-slate-700"} hover:text-brand-dark`;

  return (
    <header className="sticky top-0 z-50">
      {/* Top info bar */}
      <div className="hidden bg-navy-950 text-xs text-white/80 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Clock size={13} className="text-brand-light" />Mon - Fri 7:00 am - 3:30 pm PDT</span>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-brand-light"><Mail size={13} className="text-brand-light" />{company.email}</a>
          </div>
          <div className="flex items-center gap-4">
            <span>11330 Markon Drive, Garden Grove, CA 92841</span>
            <a href={company.phoneHref} className="flex items-center gap-2 font-bold text-brand-light"><Phone size={13} />{company.phone}</a>
          </div>
        </div>
      </div>

      <div className={`border-b-4 border-brand/90 bg-white transition-shadow duration-300 ${scrolled ? "shadow-xl" : "shadow-sm"}`}>
        <div className={`mx-auto flex max-w-[90rem] items-center justify-between px-5 transition-all duration-300 ${scrolled ? "py-2" : "py-3.5"}`}>
          <Link href="/" className="group flex items-center gap-3 xl:shrink-0" aria-label="Beach City Lift home">
            <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-brand font-display text-xl font-extrabold text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              BC
              <span className="absolute -bottom-1.5 -right-1.5 grid h-4 w-4 place-items-center rounded bg-sky-400 text-[9px] font-extrabold text-white ring-2 ring-white">L</span>
            </span>
            <span className="font-display leading-none">
              <span className="block text-xl font-extrabold uppercase tracking-wide text-navy-900">Beach City Lift</span>
              <span className="block text-[10px] xl:whitespace-nowrap font-semibold uppercase tracking-[0.28em] text-sky-500">Forklift Sales · Service · Rentals</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="relative" onMouseEnter={() => openDrop(item.label)} onMouseLeave={closeDrop}>
                  <Link href={item.href} aria-haspopup="menu" aria-expanded={dropdown === item.label} className={`${linkCls(isActive(item.href))} flex items-center gap-1`}>
                    {item.label}
                    <ChevronDown size={14} className={`transition-transform ${dropdown === item.label ? "rotate-180" : ""}`} />
                  </Link>
                  <AnimatePresence>
                    {dropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-xl border-t-4 border-brand bg-white shadow-2xl ring-1 ring-black/5"
                        role="menu"
                      >
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} role="menuitem" className="block px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-brand hover:pl-7 hover:text-white">
                            {c.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link key={item.label} href={item.href} className={linkCls(isActive(item.href))}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="animate-pulse-ring hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-brand-dark sm:inline-flex xl:hidden 2xl:inline-flex"
            >
              Request Quote <ChevronRight size={16} />
            </Link>
            <button className="grid h-11 w-11 place-items-center rounded-lg border border-slate-300 text-navy-900 xl:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white shadow-xl xl:hidden"
          >
            <nav className="mx-auto max-h-[calc(100svh-4.75rem)] max-w-7xl lg:max-h-[calc(100svh-6.75rem)] space-y-1 overflow-y-auto px-5 pb-6" aria-label="Mobile">
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <div className="flex items-center justify-between border-b border-slate-200">
                      <Link href={item.href} className="flex-1 py-3 font-semibold text-navy-900">{item.label}</Link>
                      <button onClick={() => setMobileSub((s) => (s === item.label ? null : item.label))} aria-label={`Toggle ${item.label} submenu`} aria-expanded={mobileSub === item.label} className="p-3 text-brand-dark">
                        <ChevronDown className={`transition-transform ${mobileSub === item.label ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {mobileSub === item.label && (
                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pl-4">
                          {item.children.map((c) => (
                            <Link key={c.href} href={c.href} className="block border-b border-slate-100 py-3 text-sm font-medium text-slate-600">{c.label}</Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link key={item.label} href={item.href} className={`block border-b border-slate-200 py-3 font-semibold ${isActive(item.href) ? "text-brand-dark" : "text-navy-900"}`}>
                    {item.label}
                  </Link>
                ),
              )}
              <Link href="/contact" className="mt-4 block rounded-lg bg-brand py-3 text-center font-bold text-white">Request Quote</Link>
              <a href={company.phoneHref} className="block py-3 text-center font-bold text-brand-dark">Call Now: {company.phone}</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
