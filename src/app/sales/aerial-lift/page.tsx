import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CategoryExplorer from "@/components/CategoryExplorer";
import CTABand from "@/components/CTABand";
import { aerialCategories } from "@/data/aerial";
import { photos } from "@/data/site";

export const metadata: Metadata = { title: "Aerial Lifts for Sale" };

export default function AerialLiftPage() {
  const total = aerialCategories.reduce((n, c) => n + c.items.length, 0);
  return (
    <>
      <PageHero
        eyebrow="Sales / Aerial Lift"
        title="JLG aerial equipment"
        text="Boom lifts, scissor lifts, telehandlers, low level access, vertical lifts and stock pickers."
        image={photos.construction}
        crumbs={[{ label: "Sales", href: "/sales" }, { label: "Aerial Lift" }]}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Equipment" title={`${aerialCategories.length} categories · ${total} equipment types`} text="Choose a category on the left to see the equipment it includes." />
          <CategoryExplorer categories={aerialCategories} fallback={photos.construction} />
        </div>
      </section>
      <CTABand title="Need to reach new heights?" text="Ask about sales, rentals and financing on JLG aerial equipment." />
    </>
  );
}
