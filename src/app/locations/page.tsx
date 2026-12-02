import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { company, locations, photos, unsplash } from "@/data/site";

export const metadata: Metadata = { title: "Locations" };

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Location"
        title="Four offices. One team."
        text="Headquartered in Garden Grove, CA — with offices in Phoenix and Safford, AZ and Las Vegas, NV."
        image={photos.officeBuilding}
        crumbs={[{ label: "Location" }]}
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Expanding Our Reach" title="Business locations" text="Beach City Lift, Inc. is the primary dealer for California (Los Angeles and Orange County). Arizona's Best Equipment Inc. serves Arizona and Nevada." />
          <div className="grid gap-8 md:grid-cols-2">
            {locations.map((l, i) => (
              <Reveal key={l.name} delay={(i % 2) * 0.12}>
                <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                  <div className="relative h-52 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={unsplash(l.image, 900, 500)} alt={l.city} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                    <h3 className="absolute bottom-4 left-6 text-4xl font-extrabold uppercase text-white">{l.name}</h3>
                  </div>
                  <div className="space-y-3 p-7 text-slate-700">
                    <p className="flex gap-3"><MapPin className="shrink-0 text-brand-dark" size={20} />{l.address}</p>
                    <p className="flex gap-3"><Phone className="shrink-0 text-brand-dark" size={20} /><a href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} className="font-bold text-navy-900 hover:text-brand-dark">{l.phone}</a></p>
                    <p className="flex gap-3"><Mail className="shrink-0 text-brand-dark" size={20} /><a href={`mailto:${l.email}`} className="hover:text-brand-dark">{l.email}</a></p>
                    <p className="text-sm text-slate-500">{l.note}</p>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}`} target="_blank" rel="noreferrer" className="inline-block pt-1 text-sm font-bold uppercase tracking-wide text-navy-900 underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-dark">Get directions</a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white">
        <Reveal className="mx-auto max-w-3xl px-5 text-center">
          <Clock className="mx-auto mb-4 text-brand-light" size={40} />
          <h2 className="text-4xl font-extrabold uppercase">Business hours</h2>
          <ul className="mt-6 space-y-2 text-lg">
            {company.hours.map((h) => (
              <li key={h.day} className="flex justify-between border-b border-white/10 pb-2"><span className="font-bold">{h.day}</span><span className={h.time === "CLOSED" ? "text-white/50" : "text-brand-light"}>{h.time}</span></li>
            ))}
          </ul>
        </Reveal>
      </section>
      <CTABand />
    </>
  );
}
