import Link from "next/link";
import { Phone } from "lucide-react";
import Reveal from "./Reveal";
import { company } from "@/data/site";

export default function CTABand({ title = "Need a quote or have questions?", text = "Talk to our team — we will reach out within 1 business day." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-brand">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand to-sky-500 opacity-90" />
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
      <Reveal className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-14 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-4xl font-extrabold uppercase text-white sm:text-5xl">{title}</h2>
          <p className="mt-2 text-lg font-medium text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="rounded-lg bg-white px-7 py-4 font-extrabold uppercase tracking-wider text-brand-dark transition hover:-translate-y-0.5 hover:bg-sand">Request Quote</Link>
          <a href={company.phoneHref} className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-7 py-4 font-extrabold uppercase tracking-wider text-white transition hover:bg-white hover:text-brand-dark">
            <Phone size={18} /> {company.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
