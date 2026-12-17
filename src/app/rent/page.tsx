import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { company, locations, photos, rentalItems } from "@/data/site";

export const metadata: Metadata = { title: "Forklift & Equipment Rentals" };

export default function RentPage() {
  return (
    <>
      <PageHero
        eyebrow="Rentals"
        title="Forklift & Equipment Rentals"
        text="Flexible terms, competitive pricing and fast delivery — with no long-term commitment."
        image={photos.boxes}
        crumbs={[{ label: "Rentals" }]}
      >
        <a href={company.rentalSite} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-brand px-7 py-4 font-extrabold uppercase tracking-wider text-white hover:bg-brand-dark">Rent online <ArrowUpRight size={18} /></a>
      </PageHero>

      {/* Rental equipment grid */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Rental Equipment" title="Featured rental equipment" text="Select any item to continue to our rental site." center />
          <ul className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-5">
            {rentalItems.map((item, i) => (
              <li key={item.name} className="min-w-0">
                <Reveal delay={(i % 5) * 0.08}>
                  <a href={company.rentalSite} target="_blank" rel="noreferrer" className="group block h-full overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                    <div className="grid aspect-[4/5] place-items-center overflow-hidden bg-gradient-to-b from-sand to-white p-3 sm:p-5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={`${item.name} for rent at Beach City Lift`} loading="lazy" className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-110" />
                    </div>
                    <div className="flex items-start justify-between gap-2 border-t border-navy-900/10 p-3 sm:p-4">
                      <h3 className="break-words text-sm font-extrabold sm:text-lg uppercase leading-tight text-navy-900">{item.name}</h3>
                      <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-brand-dark transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </div>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why rent */}
      <section className="bg-navy-900 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-brand-light">Rentals</p>
            <h2 className="text-4xl font-extrabold uppercase sm:text-5xl">Why rent forklifts at Beach City Lift?</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              Renting is the cost-effective choice when you need equipment for a specific project or short-term use. It avoids the upfront cost, maintenance and storage of ownership. Beach City Lift offers flexible rental terms, competitive pricing and fast delivery, so the right forklift is ready for you — without a long-term commitment.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Business hours + locations */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Reveal direction="right">
            <div className="h-full rounded-2xl bg-sand p-7">
              <h2 className="text-3xl font-extrabold uppercase text-navy-900">Business Hours</h2>
              <ul className="mt-5 space-y-3">
                {company.hours.map((h) => (
                  <li key={h.day} className="flex items-start gap-3 text-slate-700">
                    <Clock size={18} className="mt-1 shrink-0 text-brand-dark" />
                    <span><strong className="text-navy-900">{h.day}:</strong> {h.time}</span>
                  </li>
                ))}
              </ul>
              <a href={company.phoneHref} className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-extrabold uppercase tracking-wider text-white transition hover:bg-brand-dark">
                <Phone size={18} /> Call Now
              </a>
            </div>
          </Reveal>

          <Reveal direction="left">
            <h2 className="text-3xl font-extrabold uppercase text-navy-900">Business Locations</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {locations.map((l) => (
                <li key={l.name} className="min-w-0 rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
                  <h3 className="text-xl font-extrabold uppercase text-navy-900">{l.name}</h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-slate-600"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-dark" />{l.address}</p>
                  <a href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-brand-dark"><Phone size={16} className="shrink-0 text-brand-dark" />{l.phone}</a>
                  <a href={`mailto:${l.email}`} className="mt-1.5 flex items-center gap-2 break-all text-sm text-slate-600 hover:text-brand-dark"><Mail size={16} className="shrink-0 text-brand-dark" />{l.email}</a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
