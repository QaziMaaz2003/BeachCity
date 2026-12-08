import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { photos } from "@/data/site";

export const metadata: Metadata = { title: "Reconditioned Equipment" };

export default function ReconditionedPage() {
  return (
    <PageHero
      eyebrow="Equipments"
      title="Reconditioned"
      image={photos.workshop}
      crumbs={[{ label: "Equipments", href: "/equipments" }, { label: "Reconditioned" }]}
    />
  );
}
