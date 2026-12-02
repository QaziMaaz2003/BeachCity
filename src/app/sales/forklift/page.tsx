import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CategoryExplorer from "@/components/CategoryExplorer";
import CTABand from "@/components/CTABand";
import { forkliftCategories } from "@/data/forklifts";
import { photos } from "@/data/site";

export const metadata: Metadata = { title: "Forklifts for Sale" };

export default function ForkliftPage() {
  const total = forkliftCategories.reduce((n, c) => n + c.items.length, 0);
  return (
    <>
      <PageHero
        eyebrow="Sales / Forklift"
        title="Tailift forklifts"
        text="The full Tailift USA product lineup — internal combustion, electric, reach trucks, order pickers, pallet jacks and more."
        image={photos.warehouse}
        crumbs={[{ label: "Sales", href: "/sales" }, { label: "Forklift" }]}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Products" title={`${forkliftCategories.length} categories · ${total} product lines`} text="Choose a category on the left to see its products." />
          <CategoryExplorer categories={forkliftCategories} fallback={photos.warehouse} />
        </div>
      </section>
      <CTABand title="Find the right forklift" text="Schedule a demo or test drive — we will help match a truck to your application." />
    </>
  );
}
