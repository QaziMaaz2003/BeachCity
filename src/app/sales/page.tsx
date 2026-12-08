import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { photos, promotions, unsplash } from "@/data/site";
import { forkliftCategories } from "@/data/forklifts";
import { aerialCategories } from "@/data/aerial";
import { tractors } from "@/data/tractors";

export const metadata: Metadata = { title: "Equipment Sales" };

const lines = [
  { title: "Forklift", href: "/sales/forklift", image: photos.warehouse, text: "Tailift internal combustion, electric, reach trucks, order pickers, pallet jacks and more.", count: `${forkliftCategories.length} categories` },
  { title: "Aerial Lift", href: "/sales/aerial-lift", image: photos.construction, text: "JLG boom lifts, scissor lifts, telehandlers, vertical lifts and stock pickers.", count: `${aerialCategories.length} categories` },
  { title: "Tractors", href: "/sales/tractors", image: photos.field, text: "TYM sub-compact, compact, compact utility and utility tractors.", count: `${tractors.length} models` },
];

export default function SalesPage() {
  return (
    <>
      <PageHero eyebrow="Sales" title="New & pre-owned equipment" text="New Tailift equipment, used equipment, financing, and new inventory added daily." image={photos.logistics} crumbs={[{ label: "Sales" }]} />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Browse by equipment" title="Forklifts, aerial lifts & tractors" center />
          <div className="grid gap-8 md:grid-cols-3">
            {lines.map((l, i) => (
              <Reveal key={l.title} delay={i * 0.15}>
                <Link href={l.href} className="group block overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="h-56 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={unsplash(l.image, 800, 500)} alt={l.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-dark">{l.count}</p>
                    <h3 className="mt-1 text-4xl font-extrabold uppercase text-navy-900">{l.title}</h3>
                    <p className="mt-2 text-slate-600">{l.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 font-bold uppercase text-navy-900 transition group-hover:gap-3 group-hover:text-brand-dark">Explore <ArrowRight size={16} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="bg-navy-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Promotions" title="Forklift specials" light />
          <div className="grid gap-6 lg:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                <h3 className="mb-4 text-2xl font-extrabold uppercase text-brand-light">Lease Offers</h3>
                <div className="flex flex-wrap gap-2">
                  {promotions.lease.map((m) => <span key={m} className="rounded-full bg-brand px-4 py-1.5 text-sm font-bold text-white">{m}</span>)}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                <h3 className="mb-4 text-2xl font-extrabold uppercase text-brand-light">Special Offers</h3>
                <ul className="space-y-4">
                  {promotions.special.map((s) => (
                    <li key={s.name}><p className="font-bold">{s.name}</p><p className="text-sm text-white/70">{s.details}</p></li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                <h3 className="mb-4 text-2xl font-extrabold uppercase text-brand-light">Refurbished Items</h3>
                <ul className="space-y-3">
                  {promotions.refurbished.map((s) => (
                    <li key={s.name}><p className="font-bold">{s.name}</p><p className="text-sm text-white/70">{s.details}</p></li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand title="Looking for something specific?" text="We add new inventory daily — call or request a quote and we will find it." />
    </>
  );
}
