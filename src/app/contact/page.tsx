import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import Accordion from "@/components/Accordion";
import { company, faqs, locations, photos } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's get you lifting" text="Request a quote or call any of our offices — we will reach out to you within 1 business day." image={photos.phone} crumbs={[{ label: "Contact" }]} />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
          <Reveal direction="right" className="space-y-6">
            <div className="rounded-2xl bg-navy-900 p-8 text-white">
              <h2 className="text-3xl font-extrabold uppercase text-brand-light">Main office</h2>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-3"><MapPin className="shrink-0 text-brand-light" />11330 Markon Drive, Garden Grove, CA 92841</li>
                <li className="flex gap-3"><Phone className="shrink-0 text-brand-light" /><a href={company.phoneHref} className="font-bold hover:text-brand-light">{company.phone}</a></li>
                <li className="flex gap-3"><Mail className="shrink-0 text-brand-light" /><a href={`mailto:${company.email}`} className="hover:text-brand-light">{company.email}</a></li>
                {company.hours.map((h) => (
                  <li key={h.day} className="flex gap-3"><Clock className="shrink-0 text-brand-light" /><span><strong>{h.day}:</strong> {h.time}</span></li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {locations.slice(1).map((l) => (
                <div key={l.name} className="rounded-2xl border border-navy-900/10 bg-sand p-6">
                  <h3 className="text-2xl font-extrabold uppercase text-navy-900">{l.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{l.address}</p>
                  <p className="mt-2 text-sm"><a href={`tel:${l.phone.replace(/[^\d+]/g, "")}`} className="font-bold text-navy-900 hover:text-brand-dark">{l.phone}</a> · <a href={`mailto:${l.email}`} className="hover:text-brand-dark">{l.email}</a></p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal direction="left"><ContactForm /></Reveal>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" center />
          <Reveal><Accordion items={faqs} /></Reveal>
        </div>
      </section>
    </>
  );
}
