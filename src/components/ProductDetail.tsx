import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Phone } from "lucide-react";
import ImageGallery from "./ImageGallery";
import SpecTable from "./SpecTable";
import Reveal from "./Reveal";
import RemoteImg from "./RemoteImg";
import CTABand from "./CTABand";
import { company } from "@/data/site";

export type SpecGroup = { group: string; columns?: string[]; rows: string[][] };

export type DetailData = {
  title: string;
  eyebrow: string;
  crumbs: { label: string; href?: string }[];
  backHref: string;
  backLabel: string;
  tags?: string[];
  badges?: string[];
  intro?: string;
  features?: string[];
  featureImages?: string[];
  images: string[];
  specs?: SpecGroup[];
  highlights?: { label: string; value: string }[];
  fallback?: string;
  related?: { title: string; subtitle?: string; image: string; href: string }[];
  relatedTitle?: string;
  noSpecsNote?: string;
};

export default function ProductDetail({ d }: { d: DetailData }) {
  const hasSpecs = !!d.specs?.some((s) => s.rows.length);
  return (
    <>
      <div className="border-b border-navy-900/10 bg-sand">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-5 py-4 text-sm text-slate-600">
          <Link href="/" className="hover:text-brand-dark">Home</Link>
          {d.crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight size={14} />
              {c.href ? <Link href={c.href} className="hover:text-brand-dark">{c.label}</Link> : <span className="font-semibold text-navy-900">{c.label}</span>}
            </span>
          ))}
        </nav>
      </div>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <Reveal direction="right"><ImageGallery images={d.images} alt={d.title} fallback={d.fallback} /></Reveal>

          <Reveal direction="left" className="flex flex-col">
            <Link href={d.backHref} className="mb-5 inline-flex items-center gap-2 self-start text-sm font-bold uppercase tracking-wide text-brand-dark hover:gap-3">
              <ArrowLeft size={16} /> {d.backLabel}
            </Link>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">{d.eyebrow}</p>
            <h1 className="mt-2 text-5xl font-extrabold uppercase leading-[0.95] text-navy-900 sm:text-6xl">{d.title}</h1>
            {!!d.badges?.length && (
              <div className="mt-4 flex flex-wrap gap-2">
                {d.badges.map((b) => <span key={b} className="rounded bg-brand px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">{b}</span>)}
              </div>
            )}
            {!!d.tags?.length && (
              <div className="mt-5 flex flex-wrap gap-2">
                {d.tags.map((t) => <span key={t} className="rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand-dark">{t}</span>)}
              </div>
            )}
            {d.intro && <p className="mt-6 text-lg leading-relaxed text-slate-600">{d.intro}</p>}
            {!!d.highlights?.length && (
              <dl className="mt-6 grid grid-cols-2 gap-4">
                {d.highlights.map((h) => (
                  <div key={h.label} className="rounded-xl bg-sand p-4">
                    <dt className="text-xs font-bold uppercase tracking-widest text-slate-500">{h.label}</dt>
                    <dd className="mt-1 font-display text-3xl font-extrabold text-navy-900">{h.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="group inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-dark">
                Request a Quote <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
              <a href={company.phoneHref} className="inline-flex items-center gap-2 rounded-xl border-2 border-navy-900 px-7 py-4 font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white">
                <Phone size={18} /> {company.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {!!d.features?.length && (
        <section className="bg-sand py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal><h2 className="mb-8 text-4xl font-extrabold uppercase text-navy-900">Key features</h2></Reveal>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.features.map((f, i) => (
                <Reveal key={f + i} delay={(i % 3) * 0.08}>
                  <li className="flex h-full items-start gap-3 rounded-xl bg-white p-5 shadow-sm">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Check size={14} /></span>
                    <span className="font-medium text-navy-900">{f}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            {!!d.featureImages?.length && (
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {d.featureImages.map((src, i) => (
                  <Reveal key={src + i} delay={(i % 3) * 0.08}>
                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                      <RemoteImg src={src} alt={`${d.title} feature ${i + 1}`} contain fallback={d.fallback} className="aspect-[3/2] w-full" />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal><h2 className="mb-8 text-4xl font-extrabold uppercase text-navy-900">Specifications</h2></Reveal>
          {hasSpecs ? (
            <div className="space-y-10">
              {d.specs!.filter((s) => s.rows.length).map((s) => (
                <Reveal key={s.group}>
                  <h3 className="mb-3 text-2xl font-extrabold uppercase text-brand-dark">{s.group}</h3>
                  <SpecTable spec={s} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="rounded-2xl border border-dashed border-brand/40 bg-brand/5 p-8">
                <p className="text-lg text-slate-700">{d.noSpecsNote ?? "Detailed specifications for this model are available from our team."}</p>
                <Link href="/contact" className="mt-4 inline-flex items-center gap-2 font-bold uppercase text-brand-dark hover:gap-3">Ask for the spec sheet <ArrowRight size={16} /></Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {!!d.related?.length && (
        <section className="bg-sand py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal><h2 className="mb-8 text-4xl font-extrabold uppercase text-navy-900">{d.relatedTitle ?? "More in this category"}</h2></Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {d.related.map((r, i) => (
                <Reveal key={r.href} delay={i * 0.07}>
                  <Link href={r.href} className="group block h-full overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                    <div className="flex h-40 items-center justify-center bg-gradient-to-b from-sand to-white p-3">
                      <RemoteImg src={r.image} alt={r.title} contain fallback={d.fallback} className="h-full w-full transition duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-xl font-extrabold leading-tight text-navy-900">{r.title}</h3>
                      {r.subtitle && <p className="mt-1 text-xs text-slate-500">{r.subtitle}</p>}
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand title="Interested in this equipment?" text="Ask about pricing, availability, rentals and financing." />
    </>
  );
}
