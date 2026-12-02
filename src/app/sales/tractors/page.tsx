import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import TractorGrid from "@/components/TractorGrid";
import CTABand from "@/components/CTABand";
import { tymIntro, tractors } from "@/data/tractors";
import { photos } from "@/data/site";

export const metadata: Metadata = { title: "Tractors for Sale" };

export default function TractorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sales / Tractors"
        title="TYM tractors"
        text={tymIntro.text}
        image={photos.field}
        crumbs={[{ label: "Sales", href: "/sales" }, { label: "Tractors" }]}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading eyebrow="Tractors" title={tymIntro.heading} text={`${tractors.length} models across six series, from sub-compact to utility. ${tymIntro.company}`} />
          <TractorGrid />
        </div>
      </section>
      <CTABand title="Find your tractor" text="Talk to our team about availability, pricing and financing." />
    </>
  );
}
