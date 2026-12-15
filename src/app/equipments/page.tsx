import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { photos, unsplash } from "@/data/site";
import { preOwned } from "@/data/preowned";

export const metadata: Metadata = { title: "Equipments", robots: { index: false, follow: false } }; // hidden for now

const sections = [
  {
    title: "Used Equipment",
    href: "/equipments/used-equipment",
    image: photos.emptyWarehouse,
    text: "Certified pre-owned forklifts near Los Angeles & Orange County, with delivery available.",
    count: `${preOwned.length} units`,
  },
  {
    title: "Reconditioned",
    href: "/equipments/reconditioned",
    image: photos.workshop,
    text: "Reconditioned equipment from Beach City Lift.",
    count: "Coming soon",
  },
];

export default function EquipmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Equipments"
        title="Used & reconditioned equipment"
        text="Quality equipment at a lower cost, with fast delivery and easy financing."
        image={photos.logistics}
        crumbs={[{ label: "Equipments" }]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Browse equipment" title="Find the right machine" center />
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {sections.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.15}>
                <Link href={s.href} className="group block overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="h-56 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={unsplash(s.image, 800, 500)} alt={s.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-dark">{s.count}</p>
                    <h3 className="mt-1 text-4xl font-extrabold uppercase text-navy-900">{s.title}</h3>
                    <p className="mt-2 text-slate-600">{s.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 font-bold uppercase text-navy-900 transition group-hover:gap-3 group-hover:text-brand-dark">View <ArrowRight size={16} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Looking for something specific?" text="We add new inventory daily — call or request a quote and we will find it." />
    </>
  );
}
