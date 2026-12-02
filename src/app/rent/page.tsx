import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { company, laServiceAreas, photos, rentalImages, rentalInventory, unsplash } from "@/data/site";

export const metadata: Metadata = { title: "Forklift & Equipment Rentals" };

const rotation = [photos.warehouse, photos.boxes, photos.emptyWarehouse, photos.construction, photos.logistics];

export default function RentPage() {
  return (
    <>
      <PageHero
        eyebrow="Rent"
        title="Forklift & equipment rentals"
        text="Why rent forklifts at Beach City Lift? Flexible terms, competitive pricing and fast delivery — with no long-term commitment."
        image={photos.boxes}
        crumbs={[{ label: "Rent" }]}
      >
        <a href={company.rentalSite} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-brand px-7 py-4 font-extrabold uppercase tracking-wider text-white hover:bg-brand-dark">Rent online <ArrowUpRight size={18} /></a>
      </PageHero>

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <Reveal direction="right">
            <SectionHeading eyebrow="Rentals" title="Rent smarter, not harder" />
            <p className="-mt-6 text-lg text-slate-600">Renting suits short-term or project use, avoiding upfront, maintenance and storage costs. Choose daily, weekly or monthly rental terms — with reduced rates for long-term rentals.</p>
          </Reveal>
          <Reveal direction="left">
            <ul className="grid gap-3 sm:grid-cols-2">
              {["Daily, weekly and monthly rates", "Reduced long-term rates", "Material handling accessories for rent", "Financing available", "Service support during every rental", "Fast local delivery"].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl bg-sand p-4 font-semibold text-white"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand"><Check size={16} /></span>{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Rental Inventory" title="Equipment available to rent" text="Select any item to continue to our rental site." center />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rentalInventory.map((name, i) => (
              <Reveal key={name} delay={(i % 3) * 0.1}>
                <a href={company.rentalSite} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                  <div className="h-44 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={unsplash(rentalImages[name] ?? rotation[i % rotation.length], 700, 400)} alt={name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <h3 className="text-2xl font-extrabold uppercase leading-tight text-navy-900">{name}</h3>
                    <ArrowUpRight className="shrink-0 text-brand-dark transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Los Angeles" title="Forklift sales & rentals in Los Angeles" text="Full-service forklift solutions — new, used and heavy-duty equipment, reliable parts with fast pickup or shipping, and quick, dependable service. We will reach out to you within 1 business day." />
          <div className="flex flex-wrap gap-3">
            {laServiceAreas.map((a) => <span key={a} className="rounded-full bg-navy-900 px-5 py-2 text-sm font-bold text-brand-light">{a}</span>)}
          </div>
        </div>
      </section>
      <CTABand title="Ready to rent?" text="Call or request a quote for daily, weekly or monthly rates." />
    </>
  );
}
