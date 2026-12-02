import type { Metadata } from "next";
import { Download, ExternalLink, FileText } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { financeDocs, oshaChecklist, photos, resources } from "@/data/site";

export const metadata: Metadata = { title: "Financial Documents" };

export default function FinancialDocumentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Financial Documents"
        title="Financing & documents"
        text="Credit applications, customer terms and conditions, and resources for your warehousing needs."
        image={photos.contract}
        crumbs={[{ label: "Financial Documents" }]}
      />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Financing" title="Credit applications" text="Download, complete and return the application that fits your account." />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {financeDocs.map((d, i) => (
              <Reveal key={d.title} delay={(i % 2) * 0.1}>
                <a href={d.href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 sm:gap-5 sm:p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-xl">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-16 sm:w-16 bg-navy-900 text-brand-light transition group-hover:bg-brand group-hover:text-white"><FileText size={30} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-display text-xl font-extrabold uppercase leading-tight text-navy-900 sm:text-2xl">{d.title}</span>
                    <span className="block break-all text-xs text-slate-500">{d.file}</span>
                  </span>
                  <Download className="shrink-0 text-brand-dark transition group-hover:translate-y-1" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Resources" title="Resources for various warehousing needs" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 0.1}>
                <div className="h-full rounded-2xl bg-white p-7 shadow-sm transition hover:shadow-xl">
                  <h3 className="flex items-center justify-between gap-2 text-2xl font-extrabold uppercase text-navy-900">
                    {r.title}
                    <a href={r.href} target="_blank" rel="noreferrer" aria-label={`${r.title} website`} className="text-brand-dark hover:text-navy-900"><ExternalLink size={18} /></a>
                  </h3>
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                    {r.items.map((it) => <li key={it} className="flex gap-2"><span className="text-brand-dark">▸</span>{it}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <a href={oshaChecklist} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-lg bg-navy-900 px-7 py-4 font-extrabold uppercase tracking-wider text-white transition hover:bg-navy-700">
              <Download size={18} className="text-brand-light" /> OSHA Forklift Inspection Checklist
            </a>
          </Reveal>
        </div>
      </section>
      <CTABand title="Questions about financing?" text="Our team can walk you through your options." />
    </>
  );
}
