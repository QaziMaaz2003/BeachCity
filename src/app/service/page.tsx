import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { oshaChecklist, photos, serviceOfferings, unsplash } from "@/data/site";

export const metadata: Metadata = { title: "Equipment Service & Parts" };

export default function ServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Parts & Service"
        title="Keep your fleet running"
        text="Preventative maintenance, on-demand repairs, transport and OSHA forklift certification — in our shop and in the field."
        image={photos.technician}
        crumbs={[{ label: "Service" }]}
      >
        <Link href="/contact" className="rounded-lg bg-brand px-7 py-4 font-extrabold uppercase tracking-wider text-white hover:bg-brand-dark">Contact Us</Link>
      </PageHero>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="What we do" title="Parts & service" center />
          <div className="grid gap-8 md:grid-cols-2">
            {serviceOfferings.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 0.12}>
                <article id={s.title.startsWith("OSHA") ? "osha" : undefined} className="group grid h-full overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl sm:grid-cols-[2fr_3fr]">
                  <div className="h-48 overflow-hidden sm:h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={unsplash(s.image, 600, 600)} alt={s.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-7">
                    <Wrench className="mb-3 text-brand-dark" />
                    <h3 className="text-3xl font-extrabold uppercase leading-tight text-navy-900">{s.title}</h3>
                    <p className="mt-3 text-slate-600">{s.text}</p>
                    <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-bold uppercase text-brand-dark transition group-hover:gap-3">Contact us <ArrowRight size={16} /></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2">
          <Reveal direction="right">
            <div className="relative rounded-2xl bg-brand p-10 text-white">
              <p className="font-display text-8xl font-extrabold leading-none">10%</p>
              <p className="font-display text-4xl font-extrabold uppercase">off PM coupon</p>
              <p className="mt-3 font-semibold">Preventative maintenance savings — contact us to redeem.</p>
            </div>
          </Reveal>
          <Reveal direction="left">
            <h2 className="text-4xl font-extrabold uppercase sm:text-5xl">Preventative maintenance that pays for itself</h2>
            <ul className="mt-6 space-y-3 text-lg text-white/85">
              <li>• Periodic oil changes</li>
              <li>• Forklift inspections</li>
              <li>• Reduced prices for 1-year service agreements</li>
              <li>• Fast emergency response and on-site repairs</li>
              <li>• Service support for all rental equipment for the duration of use</li>
            </ul>
            <a href={oshaChecklist} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 font-bold uppercase text-brand-light hover:underline">OSHA forklift inspection checklist <ArrowRight size={16} /></a>
          </Reveal>
        </div>
      </section>
      <CTABand title="Equipment down? Call us." text="Mobile service and emergency response — Monday to Friday, 7:00 am - 3:30 pm PDT." />
    </>
  );
}
