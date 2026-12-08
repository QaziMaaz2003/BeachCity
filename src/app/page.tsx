import Link from "next/link";
import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import PromoTicker from "@/components/PromoTicker";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CountUp from "@/components/CountUp";
import Accordion from "@/components/Accordion";
import CTABand from "@/components/CTABand";
import { brands, company, faqs, featuredDeals, photos, services, stats, unsplash } from "@/data/site";

export default function Home() {
  return (
    <>
      <PromoTicker />
      <HomeHero />

      {/* Stats */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <div className="font-display text-6xl font-extrabold text-brand-light">
                <CountUp to={s.value} suffix={s.suffix} plain={s.plain} />
              </div>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-white/70">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured deals */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Featured Deals" title="Hot offers this month" text="Lease specials, refurbished units and special offers on new equipment." />
          <div className="grid gap-6 md:grid-cols-3">
            {featuredDeals.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.12}>
                <div className="group relative h-full overflow-hidden rounded-2xl bg-white p-8 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <span className="absolute right-0 top-0 rounded-bl-2xl bg-brand px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white">{d.tag}</span>
                  <h3 className="mt-6 pr-10 text-2xl font-extrabold uppercase leading-tight text-navy-900">{d.name}</h3>
                  <p className="mt-6 font-display text-5xl font-extrabold text-navy-900">{d.price}<span className="text-lg font-semibold text-slate-500">{d.unit}</span></p>
                  <Link href="/contact" className="mt-6 inline-flex items-center gap-2 font-bold uppercase text-brand-dark transition group-hover:gap-3">Ask about this deal <ArrowRight size={16} /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
          <Reveal direction="right" className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={unsplash(photos.team, 1000, 750)} alt="The Beach City Lift team" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl" />
            <div className="absolute -bottom-6 right-3 rounded-2xl bg-brand p-4 shadow-xl sm:p-6 lg:-right-8">
              <p className="font-display text-6xl font-extrabold leading-none text-navy-900">{company.since}</p>
              <p className="text-sm font-bold uppercase tracking-wider text-navy-900">Established</p>
            </div>
          </Reveal>
          <Reveal direction="left">
            <SectionHeading eyebrow="About Us" title="Your one-stop shop for material handling" />
            <div className="-mt-6 space-y-4 text-lg text-slate-600">
              <p>Beach City Lift, Inc. has served Orange County and surrounding areas since {company.since}, providing new and used forklifts and equipment, rentals, repairs, and OSHA forklift training.</p>
              <p>With good prices, fast local delivery, and friendly staff, we are a one-stop shop for new and used sales, rentals and servicing. Our pledge: quality service and trained technicians — in the shop and in the field.</p>
            </div>
            <Link href="/locations" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-7 py-3.5 font-extrabold uppercase tracking-wider text-white transition hover:bg-navy-700">
              Our Locations <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Safety certification */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${unsplash(photos.worker, 1600)})` }} />
        <Reveal className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 md:flex-row">
          <span className="grid h-24 w-24 shrink-0 place-items-center rounded-full bg-brand text-white"><BadgeCheck size={52} /></span>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl font-extrabold uppercase sm:text-5xl">Forklift Safety Certification</h2>
            <p className="mt-3 max-w-2xl text-lg text-white/80">Cal/OSHA-compliant forklift certification in about 2.5 hours — certified the same day, offered in English and Spanish. No driver&apos;s license required.</p>
          </div>
          <Link href="/service#osha" className="rounded-lg bg-brand px-8 py-4 font-extrabold uppercase tracking-wider text-white transition hover:bg-brand-dark">Get Started</Link>
        </Reveal>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Our Services" title="Serving Orange County & Los Angeles" text="New sales, rentals and maintenance — everything your fleet needs under one roof." center />
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.15}>
                <Link href={s.href} className="group relative block h-[30rem] overflow-hidden rounded-2xl shadow-lg">
                  <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${unsplash(s.image, 900, 1100)})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <h3 className="text-4xl font-extrabold uppercase text-brand-light">{s.title}</h3>
                    <p className="mt-2 text-white/85">{s.text}</p>
                    <ul className="mt-4 space-y-1.5 text-sm text-white/80">
                      {s.points.map((p) => <li key={p} className="flex items-center gap-2"><Check size={15} className="text-brand-light" />{p}</li>)}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brands marquee */}
      <section className="overflow-hidden bg-sand py-16">
        <div className="mx-auto max-w-7xl px-5"><SectionHeading eyebrow="Authorized Dealers Of" title="Brands we stand behind" center /></div>
        <div className="flex w-max animate-marquee gap-6">
          {[...brands, ...brands, ...brands, ...brands].map((b, i) => (
            <div key={`${b.name}-${i}`} className="grid h-28 w-64 shrink-0 place-items-center rounded-xl border border-navy-900/10 bg-white font-display text-4xl font-extrabold uppercase tracking-wide text-navy-900 shadow-sm">
              {b.name}
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl gap-4 px-5 md:grid-cols-3">
          {brands.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.07}>
              <div className="h-full rounded-xl bg-white p-6 shadow-sm">
                <h3 className="text-2xl font-extrabold uppercase text-navy-900">{b.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{b.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Videos */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <Reveal direction="right">
            <SectionHeading eyebrow="Watch Now" title="Our latest YouTube videos" text="See our equipment in action — walk-arounds of JLG AJ450 HC3 articulating boom lifts, Toyota 8FGCU25, Mitsubishi FB16PNT and Tailift CQDH18C electric reach trucks." />
            <div className="-mt-4 flex flex-wrap gap-3">
              <a href={company.social.youtube} target="_blank" rel="noreferrer" className="rounded-lg bg-tailift px-7 py-3.5 font-extrabold uppercase tracking-wider text-white transition hover:brightness-110">YouTube</a>
              <a href={company.social.instagram} target="_blank" rel="noreferrer" className="rounded-lg border-2 border-navy-900 px-7 py-3.5 font-extrabold uppercase tracking-wider text-navy-900 transition hover:bg-navy-900 hover:text-brand-light">Instagram</a>
              <a href={company.social.tiktok} target="_blank" rel="noreferrer" className="rounded-lg border-2 border-navy-900 px-7 py-3.5 font-extrabold uppercase tracking-wider text-navy-900 transition hover:bg-navy-900 hover:text-brand-light">TikTok</a>
            </div>
          </Reveal>
          <Reveal direction="left" className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={unsplash(photos.logistics, 1000, 650)} alt="Equipment yard" className="aspect-[16/10] w-full rounded-2xl object-cover shadow-2xl" />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading eyebrow="FAQ" title="Got questions? We got answers!" center />
          <Reveal><Accordion items={faqs} /></Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
