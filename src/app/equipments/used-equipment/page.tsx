import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { photos } from "@/data/site";
import { preOwned } from "@/data/preowned";

export const metadata: Metadata = { title: "Used Equipment", robots: { index: false, follow: false } }; // hidden for now

export default function UsedEquipmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Equipments"
        title="Used equipment"
        text="Certified pre-owned forklifts with competitive pricing, fast delivery and easy financing."
        image={photos.emptyWarehouse}
        crumbs={[{ label: "Equipments", href: "/equipments" }, { label: "Used Equipment" }]}
      />

      {/* Certified pre-owned */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Certified Pre-Owned" title="Used forklifts near Los Angeles & Orange County" text="Delivery is available. Competitive pricing, fast delivery and easy financing — call (714) 892-8311 for details." />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
            {preOwned.map((p) => (
              <li key={p.name} className="flex min-w-0 flex-col rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
                <h3 className="break-words text-xl font-extrabold uppercase leading-tight text-navy-900">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{p.power} · {p.capacity}</p>
                {p.notes && <p className="mt-2 break-words text-sm text-slate-500">{p.notes}</p>}
                <p className="mt-auto pt-3 font-display text-2xl font-extrabold text-brand-dark">{p.price}</p>
              </li>
            ))}
          </ul>

          <div className="hidden overflow-hidden rounded-2xl border border-navy-900/10 shadow-sm lg:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-900 text-xs uppercase tracking-wider text-white">
                <tr>
                  <th className="px-5 py-4">Equipment</th>
                  <th className="px-5 py-4">Power</th>
                  <th className="px-5 py-4">Capacity</th>
                  <th className="px-5 py-4">Details</th>
                  <th className="px-5 py-4 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-900/5">
                {preOwned.map((p) => (
                  <tr key={p.name} className="transition hover:bg-brand/10">
                    <td className="px-5 py-3 font-bold text-navy-900">{p.name}</td>
                    <td className="px-5 py-3">{p.power}</td>
                    <td className="px-5 py-3">{p.capacity}</td>
                    <td className="px-5 py-3 text-slate-600">{p.notes ?? "—"}</td>
                    <td className="whitespace-nowrap px-5 py-3 text-right font-bold text-navy-900">{p.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTABand title="Looking for something specific?" text="We add new inventory daily — call or request a quote and we will find it." />
    </>
  );
}
